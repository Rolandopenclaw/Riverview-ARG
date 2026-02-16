#!/bin/bash
# gitprepcleanup - Reusable repo cleanup script for git sync
# This script removes agent-generated documentation, screenshots, logs, and temporary scripts.

echo "🚀 Starting repository cleanup for GitHub sync..."

# 1. Remove screenshots in root
# Only targets PNGs in the root to avoid deleting core assets in public/
rm -f *.png 2>/dev/null

# 2. Remove agent-generated reports (Uppercase patterns)
# Preserves lowercase feature*.md reports as requested
rm -f FEATURE-*.md FEATURES-*.md SESSION-SUMMARY-*.md SESSION-FEATURES*.md REGRESSION-*.md REGRESSION_*.md *-VERIFICATION-REPORT.md BUG-FIX-SUMMARY.md OPENTELEMETRY-FIX.md UX-IMPROVEMENTS-FEATURES-CREATED.md COMPLETE-FIX-GUIDE.md 2>/dev/null

# 3. Remove agent-generated scripts and test files
rm -f verify-*.js verify-*.mjs test-*.js test-*.sh test-*.mjs check-features*.js add-new-features.js add-clerk-phones.js add-legal-statutes.js check-constraints.js check-historical-recoveries.mjs check-status-enum.js create-chat-tables.mjs diagnose-constraints.js fix-build.sh find-missing-counties-simple.js find-missing-stats.js fix-commas.js identify-missing-counties.js insert-features.sql 2>/dev/null

# 4. Remove logs and temporary data
rm -f *-feature*.txt console-feature*.txt claude-progress*.txt console-errors.json console-logs.json content-strategy-database.csv dev-server*.log optimization-stats.json image-audit-report.json sentry-captures.json network-requests.json new-features-contact-chat.json features-to-create.json 2>/dev/null

# 5. Remove temporary databases and build artifacts
rm -f features.db* assistant.db tsconfig.tsbuildinfo 2>/dev/null

echo "✅ Cleanup complete. Core files and lowercase feature*.md preserved."
