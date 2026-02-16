#!/usr/bin/env node

/**
 * Feature #17: Heading Hierarchy Audit Script
 *
 * This script audits all page templates for proper heading hierarchy:
 * - Exactly one H1 per page
 * - Proper heading order (H1 → H2 → H3 → H4 → H5 → H6)
 * - No skipped heading levels
 * - Component-level headings don't create duplicate H1s
 */

const fs = require('fs');
const path = require('path');

const results = [];
let totalIssues = 0;

function auditFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');

  const headings = [];
  let lineNumber = 0;

  for (const line of lines) {
    lineNumber++;

    // Match <h1>-<h6> tags
    const headingMatch = line.match(/<h([1-6])/g);
    if (headingMatch) {
      for (const match of headingMatch) {
        const level = parseInt(match.match(/\d/)[0]);
        headings.push({
          level,
          line: lineNumber,
          content: line.trim().substring(0, 80)
        });
      }
    }
  }

  if (headings.length === 0) {
    results.push({
      file: filePath,
      status: 'WARNING',
      issue: 'No headings found',
      headings: []
    });
    totalIssues++;
    return;
  }

  const issues = [];

  // Check for exactly one H1
  const h1Count = headings.filter(h => h.level === 1).length;
  if (h1Count === 0) {
    issues.push('CRITICAL: No H1 heading found');
    totalIssues++;
  } else if (h1Count > 1) {
    issues.push(`CRITICAL: Multiple H1 headings found (${h1Count} total)`);
    totalIssues++;
  }

  // Check for proper heading order (no skipped levels)
  for (let i = 1; i < headings.length; i++) {
    const prev = headings[i - 1];
    const curr = headings[i];

    // Allow going back to higher levels (H3 → H2 is okay)
    // But don't allow skipping levels going down (H2 → H4 is not okay)
    if (curr.level > prev.level && curr.level > prev.level + 1) {
      issues.push(
        `Line ${curr.line}: Skipped heading level (H${prev.level} → H${curr.level})`
      );
      totalIssues++;
    }
  }

  results.push({
    file: filePath,
    status: issues.length > 0 ? 'ISSUES' : 'OK',
    issues,
    headings
  });
}

function scanDirectory(dir, excludeDirs = ['test-', 'demo', '_not-found']) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    // Skip excluded directories
    if (stat.isDirectory() && excludeDirs.some(excl => file.includes(excl))) {
      continue;
    }

    if (stat.isDirectory()) {
      scanDirectory(fullPath, excludeDirs);
    } else if (file === 'page.tsx') {
      auditFile(fullPath);
    }
  }
}

// Main execution
console.log('🔍 Auditing heading hierarchy...\n');

const pagesDir = path.join(__dirname, '../src/app');
scanDirectory(pagesDir);

// Print results
console.log('='.repeat(80));
console.log('HEADING HIERARCHY AUDIT RESULTS');
console.log('='.repeat(80));

const okFiles = results.filter(r => r.status === 'OK');
const warningFiles = results.filter(r => r.status === 'WARNING');
const issueFiles = results.filter(r => r.status === 'ISSUES');

console.log(`\n✅ OK: ${okFiles.length} files`);
console.log(`⚠️  WARNING: ${warningFiles.length} files`);
console.log(`❌ ISSUES: ${issueFiles.length} files`);
console.log(`\nTotal Issues: ${totalIssues}\n`);

// Print files with issues
if (issueFiles.length > 0) {
  console.log('='.repeat(80));
  console.log('FILES WITH ISSUES:\n');

  for (const result of issueFiles) {
    const relativePath = path.relative(process.cwd(), result.file);
    console.log(`❌ ${relativePath}`);

    for (const issue of result.issues) {
      console.log(`   ${issue}`);
    }

    console.log('   Headings found:');
    for (const heading of result.headings) {
      console.log(`   Line ${heading.line}: <h${heading.level}> ${heading.content}`);
    }
    console.log('');
  }
}

// Print files with warnings
if (warningFiles.length > 0) {
  console.log('='.repeat(80));
  console.log('FILES WITH WARNINGS:\n');

  for (const result of warningFiles) {
    const relativePath = path.relative(process.cwd(), result.file);
    console.log(`⚠️  ${relativePath}`);
    console.log(`   ${result.issue}\n`);
  }
}

// Summary
console.log('='.repeat(80));
console.log('SUMMARY\n');
console.log(`Total pages audited: ${results.length}`);
console.log(`Files with issues: ${issueFiles.length}`);
console.log(`Files with warnings: ${warningFiles.length}`);
console.log(`Files passing: ${okFiles.length}`);
console.log(`Total issues found: ${totalIssues}`);
console.log('='.repeat(80));

// Exit with error code if issues found
process.exit(totalIssues > 0 ? 1 : 0);
