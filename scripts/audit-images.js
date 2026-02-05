#!/usr/bin/env node

/**
 * Image Audit Script
 * Analyzes all images in the project and generates a report
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const directories = [
  path.join(__dirname, '../public/images'),
  path.join(__dirname, '../images'),
];

const imageExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg'];

function getFileSize(filePath) {
  const stats = fs.statSync(filePath);
  return (stats.size / 1024).toFixed(2); // Size in KB
}

function getImageDimensions(filePath) {
  try {
    // Using file command to get basic image info
    const output = execSync(`file "${filePath}"`, { encoding: 'utf-8' });
    return output;
  } catch (error) {
    return 'Unknown';
  }
}

function auditDirectory(dir) {
  const results = [];

  if (!fs.existsSync(dir)) {
    console.log(`❌ Directory not found: ${dir}`);
    return results;
  }

  function traverseDirectory(currentPath) {
    const items = fs.readdirSync(currentPath);

    items.forEach(item => {
      const itemPath = path.join(currentPath, item);
      const stat = fs.statSync(itemPath);

      if (stat.isDirectory()) {
        traverseDirectory(itemPath);
      } else {
        const ext = path.extname(item).toLowerCase();
        if (imageExtensions.includes(ext)) {
          const size = getFileSize(itemPath);
          const dimensions = getImageDimensions(itemPath);
          const relativePath = path.relative(path.join(__dirname, '..'), itemPath);

          results.push({
            path: relativePath,
            size: parseFloat(size),
            extension: ext,
            dimensions: dimensions,
          });
        }
      }
    });
  }

  traverseDirectory(dir);
  return results;
}

function generateReport(allResults) {
  console.log('\n📊 IMAGE AUDIT REPORT\n');
  console.log('=' .repeat(80));

  let totalSize = 0;
  const formatCounts = {};
  const largeImages = [];

  allResults.forEach(img => {
    totalSize += img.size;
    formatCounts[img.extension] = (formatCounts[img.extension] || 0) + 1;

    if (img.size > 100) {
      largeImages.push(img);
    }
  });

  console.log(`\n📈 SUMMARY:`);
  console.log(`   Total Images: ${allResults.length}`);
  console.log(`   Total Size: ${totalSize.toFixed(2)} KB (${(totalSize / 1024).toFixed(2)} MB)`);

  console.log(`\n📁 FORMAT BREAKDOWN:`);
  Object.entries(formatCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([ext, count]) => {
      console.log(`   ${ext.padEnd(8)} ${count} images`);
    });

  console.log(`\n⚠️  LARGE IMAGES (>100KB): ${largeImages.length}`);
  largeImages.forEach(img => {
    console.log(`   ${img.size.toString().padStart(8)} KB - ${img.path}`);
  });

  console.log(`\n📋 ALL IMAGES:`);
  allResults
    .sort((a, b) => b.size - a.size)
    .forEach(img => {
      console.log(`   ${img.size.toString().padStart(8)} KB - ${img.path} (${img.extension})`);
    });

  console.log('\n' + '='.repeat(80));
  console.log('✅ Audit complete!\n');

  // Generate JSON report
  const reportPath = path.join(__dirname, '../image-audit-report.json');
  fs.writeFileSync(
    reportPath,
    JSON.stringify(
      {
        timestamp: new Date().toISOString(),
        totalImages: allResults.length,
        totalSizeKB: totalSize,
        totalSizeMB: totalSize / 1024,
        formatBreakdown: formatCounts,
        largeImages,
        allImages: allResults,
      },
      null,
      2
    )
  );
  console.log(`📄 Detailed report saved to: ${reportPath}\n`);
}

// Main execution
console.log('🔍 Scanning for images...');
const allResults = [];

directories.forEach(dir => {
  console.log(`\n📂 Scanning: ${dir}`);
  const results = auditDirectory(dir);
  allResults.push(...results);
  console.log(`   Found ${results.length} images`);
});

generateReport(allResults);
