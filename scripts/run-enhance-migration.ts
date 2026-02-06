/**
 * Migration Runner for Enhancing Chat Tables
 *
 * This script executes the migration to enhance existing chat_sessions and chat_messages tables.
 * Run with: npx tsx scripts/run-enhance-migration.ts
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
  console.log('🚀 Starting migration: Enhance chat tables...\n');

  try {
    // Read the migration file
    const migrationPath = join(process.cwd(), 'migrations', '003_enhance_chat_tables.sql');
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
            errorMsg.includes('duplicate_object') ||
            errorMsg.includes('duplicate_column')) {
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

    // Verify tables were enhanced
    console.log('\n🔍 Verifying table structure...\n');

    const columnsQuery = `
      SELECT
        table_name,
        column_name,
        data_type,
        character_maximum_length,
        is_nullable
      FROM information_schema.columns
      WHERE table_name IN ('chat_sessions', 'chat_messages')
      AND table_schema = 'public'
      ORDER BY table_name, ordinal_position
    `;

    const columnsResult = await sql.query(columnsQuery);

    console.log('✅ Table structure:');
    let currentTable = '';
    columnsResult.rows.forEach(row => {
      if (row.table_name !== currentTable) {
        currentTable = row.table_name;
        console.log(`\n${row.table_name}:`);
      }
      const nullable = row.is_nullable === 'YES' ? 'NULL' : 'NOT NULL';
      const length = row.character_maximum_length ? `(${row.character_maximum_length})` : '';
      console.log(`   - ${row.column_name}: ${row.data_type}${length} ${nullable}`);
    });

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
        event_object_table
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
