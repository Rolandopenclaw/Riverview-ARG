/**
 * Migration Runner for Chat Tables
 *
 * This script executes the migration to create chat_sessions and chat_messages tables.
 * Run with: npx tsx scripts/run-chat-migration.ts
 */

import { config } from 'dotenv';
import { sql } from '@vercel/postgres';
import { readFileSync } from 'fs';
import { join } from 'path';

// Load environment variables from .env.local
config({ path: '.env.local' });

/**
 * Split SQL into individual statements, handling $$$$ quotes properly
 */
function splitSQLStatements(sql: string): string[] {
  const statements: string[] = [];
  let current = '';
  let inDollarQuote = false;
  let dollarQuoteTag = '';
  let parenDepth = 0;
  let i = 0;

  while (i < sql.length) {
    const char = sql[i];
    const nextChar = sql[i + 1] || '';

    // Check for dollar quote start
    if (!inDollarQuote && char === '$' && nextChar === '$') {
      // Find the end of the dollar quote tag
      let tag = '';
      let j = i + 2;
      while (j < sql.length && sql[j] !== '$') {
        tag += sql[j];
        j++;
      }

      if (sql[j] === '$' && sql[j + 1] === '$') {
        inDollarQuote = true;
        dollarQuoteTag = tag;
        current += '$$' + tag + '$$';
        i = j + 2;
        continue;
      }
    }

    // Check for dollar quote end
    if (inDollarQuote && char === '$' && nextChar === '$') {
      let tag = '';
      let j = i + 2;
      while (j < sql.length && sql[j] !== '$') {
        tag += sql[j];
        j++;
      }

      if (tag === dollarQuoteTag && sql[j] === '$' && sql[j + 1] === '$') {
        inDollarQuote = false;
        dollarQuoteTag = '';
        current += '$$' + tag + '$$';
        i = j + 2;
        continue;
      }
    }

    // Track parentheses for CREATE FUNCTION/DO blocks
    if (!inDollarQuote) {
      if (char === '(') parenDepth++;
      if (char === ')') parenDepth--;
    }

    // Check for statement terminator (semicolon outside of dollar quotes and balanced parens)
    if (char === ';' && !inDollarQuote && parenDepth === 0) {
      const statement = current.trim();
      if (statement && !statement.startsWith('--')) {
        statements.push(statement);
      }
      current = '';
      i++;
      continue;
    }

    current += char;
    i++;
  }

  // Add remaining content
  if (current.trim()) {
    const statement = current.trim();
    if (statement && !statement.startsWith('--')) {
      statements.push(statement);
    }
  }

  return statements;
}

async function runMigration() {
  console.log('🚀 Starting migration: Chat tables creation...\n');

  try {
    // Read the migration file
    const migrationPath = join(process.cwd(), 'migrations', '002_create_chat_tables.sql');
    const migrationSQL = readFileSync(migrationPath, 'utf-8');

    console.log('📄 Migration file loaded:', migrationPath);
    console.log('📝 SQL length:', migrationSQL.length, 'characters\n');

    // Split the migration into individual statements
    const statements = splitSQLStatements(migrationSQL);

    console.log('📊 Found', statements.length, 'SQL statements to execute\n');

    // Execute each statement
    let successCount = 0;
    let errorCount = 0;

    for (let i = 0; i < statements.length; i++) {
      const statement = statements[i];

      // Skip empty statements and pure comments
      if (!statement || statement.startsWith('--')) {
        continue;
      }

      try {
        await sql.query(statement);
        successCount++;
        console.log(`✅ Statement ${i + 1}/${statements.length} executed successfully`);
      } catch (error: any) {
        // Some errors are expected (e.g., "already exists")
        const errorMsg = error.message || '';

        if (errorMsg.includes('already exists') ||
            errorMsg.includes('duplicate_object')) {
          console.log(`⚠️  Statement ${i + 1}/${statements.length} - Object already exists (safe to ignore)`);
          successCount++;
        } else {
          errorCount++;
          console.error(`❌ Statement ${i + 1}/${statements.length} FAILED:`, errorMsg);
          console.error('Statement:', statement.substring(0, 150) + '...');
        }
      }
    }

    console.log('\n' + '='.repeat(70));
    console.log('📊 MIGRATION SUMMARY');
    console.log('='.repeat(70));
    console.log(`✅ Successful: ${successCount}/${statements.length}`);
    console.log(`❌ Errors: ${errorCount}/${statements.length}`);
    console.log('='.repeat(70));

    if (errorCount > 0) {
      console.log('\n⚠️  Migration completed with errors. Please review the errors above.');
      process.exit(1);
    }

    // Verify tables were created
    console.log('\n🔍 Verifying tables were created...\n');

    const tablesQuery = `
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name IN ('chat_sessions', 'chat_messages')
      ORDER BY table_name
    `;

    const tablesResult = await sql.query(tablesQuery);

    if (tablesResult.rows.length === 2) {
      console.log('✅ Both tables created successfully:');
      tablesResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`);
      });
    } else {
      console.log('⚠️  Expected 2 tables, found:', tablesResult.rows.length);
      tablesResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}`);
      });
    }

    // Verify indexes
    console.log('\n🔍 Verifying indexes...\n');

    const indexesQuery = `
      SELECT
        tablename,
        indexname,
        indexdef
      FROM pg_indexes
      WHERE tablename IN ('chat_sessions', 'chat_messages')
      AND schemaname = 'public'
      ORDER BY tablename, indexname
    `;

    const indexesResult = await sql.query(indexesQuery);

    console.log(`✅ Found ${indexesResult.rows.length} indexes:`);
    indexesResult.rows.forEach(row => {
      console.log(`   - ${row.tablename}: ${row.indexname}`);
    });

    // Verify triggers
    console.log('\n🔍 Verifying triggers...\n');

    const triggersQuery = `
      SELECT
        trigger_name,
        event_object_table,
        action_statement
      FROM information_schema.triggers
      WHERE event_object_table IN ('chat_sessions', 'chat_messages')
      AND trigger_schema = 'public'
      ORDER BY event_object_table, trigger_name
    `;

    const triggersResult = await sql.query(triggersQuery);

    console.log(`✅ Found ${triggersResult.rows.length} triggers:`);
    triggersResult.rows.forEach(row => {
      console.log(`   - ${row.event_object_table}: ${row.trigger_name}`);
    });

    // Verify foreign key
    console.log('\n🔍 Verifying foreign key constraint...\n');

    const fkQuery = `
      SELECT
        tc.table_name,
        kcu.column_name,
        ccu.table_name AS foreign_table_name,
        ccu.column_name AS foreign_column_name
      FROM information_schema.table_constraints AS tc
      JOIN information_schema.key_column_usage AS kcu
        ON tc.constraint_name = kcu.constraint_name
      JOIN information_schema.constraint_column_usage AS ccu
        ON ccu.constraint_name = tc.constraint_name
      WHERE tc.constraint_type = 'FOREIGN KEY'
      AND tc.table_name = 'chat_messages'
    `;

    const fkResult = await sql.query(fkQuery);

    if (fkResult.rows.length > 0) {
      console.log('✅ Foreign key constraint verified:');
      fkResult.rows.forEach(row => {
        console.log(`   - ${row.table_name}.${row.column_name} -> ${row.foreign_table_name}.${row.foreign_column_name}`);
      });
    }

    console.log('\n' + '='.repeat(70));
    console.log('🎉 MIGRATION COMPLETED SUCCESSFULLY!');
    console.log('='.repeat(70));
    console.log('\nNext steps:');
    console.log('1. Run test suite: npx tsx scripts/test-chat-tables.ts');
    console.log('2. Use the tables in your API routes');
    console.log('3. Implement chat widget with n8n integration\n');

    process.exit(0);

  } catch (error: any) {
    console.error('\n❌ Migration failed:', error.message);
    console.error(error);
    process.exit(1);
  }
}

// Run the migration
runMigration();
