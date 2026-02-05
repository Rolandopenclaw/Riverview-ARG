#!/usr/bin/env node

/**
 * Image Optimization Script
 * Converts images to WebP/AVIF formats and generates responsive sizes
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE_DIRECTORIES = [
  path.join(__dirname, '../public/images'),
  path.join(__dirname, '../images'),
];

const OUTPUT_DIR = path.join(__dirname, '../public/images-optimized');

// Configuration
const CONFIG = {
  // Generate WebP (best compatibility)
  webp: {
    enabled: true,
    quality: 85,
    effort: 6, // 0-6, higher = slower but better compression
  },

  // Generate AVIF (best compression, newer format)
  avif: {
    enabled: true,
    quality: 80,
    effort: 4, // 0-9, higher = slower but better compression
  },

  // Responsive sizes for different screen widths
  responsiveSizes: [
    640,   // Mobile
    768,   // Tablet
    1024,  // Small desktop
    1280,  // Desktop
    1536,  // Large desktop
    1920,  // Full HD
  ],

  // Original image compression (for PNG/JPEG sources)
  compressOriginal: {
    jpeg: { quality: 85, progressive: true },
    png: { compressionLevel: 9, adaptiveFiltering: true },
  },

  // Skip these file patterns
  skipPatterns: ['favicon', 'icon', 'node_modules', '.git'],
};

// Stats tracking
const stats = {
  originalSize: 0,
  optimizedSize: 0,
  filesProcessed: 0,
  errors: [],
};

/**
 * Ensure output directory exists
 */
function ensureOutputDir() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`📁 Created output directory: ${OUTPUT_DIR}`);
  }
}

/**
 * Check if file should be skipped
 */
function shouldSkip(filePath) {
  return CONFIG.skipPatterns.some(pattern =>
    filePath.toLowerCase().includes(pattern)
  );
}

/**
 * Process a single image
 */
async function processImage(inputPath, relativePath) {
  try {
    const image = sharp(inputPath);
    const metadata = await image.metadata();

    // Skip SVG files
    if (metadata.format === 'svg') {
      console.log(`⏭️  Skipping SVG: ${relativePath}`);
      return;
    }

    console.log(`\n🖼️  Processing: ${relativePath}`);
    console.log(`   Format: ${metadata.format}`);
    console.log(`   Size: ${metadata.width}x${metadata.height}`);
    console.log(`   Original: ${(metadata.size / 1024).toFixed(2)} KB`);

    stats.originalSize += metadata.size;
    stats.filesProcessed++;

    // Create output subdirectory structure
    const outputSubDir = path.join(OUTPUT_DIR, path.dirname(relativePath));
    if (!fs.existsSync(outputSubDir)) {
      fs.mkdirSync(outputSubDir, { recursive: true });
    }

    const baseName = path.basename(relativePath, path.extname(relativePath));

    // 1. Compress original format
    if (metadata.format === 'jpeg' || metadata.format === 'jpg') {
      const originalOutput = path.join(outputSubDir, `${baseName}.jpg`);
      await image
        .jpeg(CONFIG.compressOriginal.jpeg)
        .toFile(originalOutput);
      const compressedSize = fs.statSync(originalOutput).size;
      stats.optimizedSize += compressedSize;
      console.log(`   ✅ Compressed JPEG: ${(compressedSize / 1024).toFixed(2)} KB (-${((1 - compressedSize / metadata.size) * 100).toFixed(1)}%)`);
    } else if (metadata.format === 'png') {
      const originalOutput = path.join(outputSubDir, `${baseName}.png`);
      await image
        .png(CONFIG.compressOriginal.png)
        .toFile(originalOutput);
      const compressedSize = fs.statSync(originalOutput).size;
      stats.optimizedSize += compressedSize;
      console.log(`   ✅ Compressed PNG: ${(compressedSize / 1024).toFixed(2)} KB (-${((1 - compressedSize / metadata.size) * 100).toFixed(1)}%)`);
    }

    // 2. Generate WebP versions (responsive)
    if (CONFIG.webp.enabled) {
      const webpDir = path.join(outputSubDir, 'webp');
      if (!fs.existsSync(webpDir)) {
        fs.mkdirSync(webpDir, { recursive: true });
      }

      // Generate responsive WebP sizes
      for (const size of CONFIG.responsiveSizes) {
        // Skip if image is smaller than this size
        if (metadata.width < size) continue;

        const webpPath = path.join(webpDir, `${baseName}-${size}.webp`);
        await image
          .resize(size, null, {
            withoutEnlargement: true,
            fit: 'inside'
          })
          .webp({
            quality: CONFIG.webp.quality,
            effort: CONFIG.webp.effort
          })
          .toFile(webpPath);

        const webpSize = fs.statSync(webpPath).size;
        stats.optimizedSize += webpSize;

        if (size === 1280) {
          console.log(`   📐 WebP (${size}px): ${(webpSize / 1024).toFixed(2)} KB`);
        }
      }

      // Also generate full-size WebP
      const fullWebpPath = path.join(webpDir, `${baseName}.webp`);
      await image
        .webp({
          quality: CONFIG.webp.quality,
          effort: CONFIG.webp.effort
        })
        .toFile(fullWebpPath);
      const fullWebpSize = fs.statSync(fullWebpPath).size;
      stats.optimizedSize += fullWebpSize;
      console.log(`   🌐 Full WebP: ${(fullWebpSize / 1024).toFixed(2)} KB (-${((1 - fullWebpSize / metadata.size) * 100).toFixed(1)}%)`);
    }

    // 3. Generate AVIF versions (responsive)
    if (CONFIG.avif.enabled) {
      const avifDir = path.join(outputSubDir, 'avif');
      if (!fs.existsSync(avifDir)) {
        fs.mkdirSync(avifDir, { recursive: true });
      }

      // Generate responsive AVIF sizes
      for (const size of CONFIG.responsiveSizes) {
        if (metadata.width < size) continue;

        const avifPath = path.join(avifDir, `${baseName}-${size}.avif`);
        await image
          .resize(size, null, {
            withoutEnlargement: true,
            fit: 'inside'
          })
          .avif({
            quality: CONFIG.avif.quality,
            effort: CONFIG.avif.effort
          })
          .toFile(avifPath);

        const avifSize = fs.statSync(avifPath).size;
        stats.optimizedSize += avifSize;

        if (size === 1280) {
          console.log(`   📐 AVIF (${size}px): ${(avifSize / 1024).toFixed(2)} KB`);
        }
      }

      // Also generate full-size AVIF
      const fullAvifPath = path.join(avifDir, `${baseName}.avif`);
      await image
        .avif({
          quality: CONFIG.avif.quality,
          effort: CONFIG.avif.effort
        })
        .toFile(fullAvifPath);
      const fullAvifSize = fs.statSync(fullAvifPath).size;
      stats.optimizedSize += fullAvifSize;
      console.log(`   ⚡ Full AVIF: ${(fullAvifSize / 1024).toFixed(2)} KB (-${((1 - fullAvifSize / metadata.size) * 100).toFixed(1)}%)`);
    }

  } catch (error) {
    console.error(`❌ Error processing ${relativePath}:`, error.message);
    stats.errors.push({ file: relativePath, error: error.message });
  }
}

/**
 * Scan and process all images
 */
async function processAllImages() {
  console.log('🚀 Starting image optimization...\n');

  ensureOutputDir();

  for (const dir of SOURCE_DIRECTORIES) {
    if (!fs.existsSync(dir)) {
      console.log(`⚠️  Directory not found: ${dir}`);
      continue;
    }

    console.log(`\n📂 Scanning: ${dir}`);

    async function traverseDirectory(currentPath, relativePath = '') {
      const items = fs.readdirSync(currentPath);

      for (const item of items) {
        const itemPath = path.join(currentPath, item);
        const itemRelativePath = path.join(relativePath, item);
        const stat = fs.statSync(itemPath);

        if (stat.isDirectory()) {
          await traverseDirectory(itemPath, itemRelativePath);
        } else {
          const ext = path.extname(item).toLowerCase();
          const supportedExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.tiff', '.avif'];

          if (supportedExtensions.includes(ext) && !shouldSkip(item)) {
            await processImage(itemPath, itemRelativePath);
          }
        }
      }
    }

    await traverseDirectory(dir);
  }
}

/**
 * Print final statistics
 */
function printStats() {
  console.log('\n' + '='.repeat(80));
  console.log('📊 OPTIMIZATION COMPLETE!\n');
  console.log(`   Files Processed: ${stats.filesProcessed}`);
  console.log(`   Original Size: ${(stats.originalSize / 1024).toFixed(2)} MB`);
  console.log(`   Optimized Size: ${(stats.optimizedSize / 1024).toFixed(2)} MB`);

  if (stats.originalSize > 0) {
    const savings = ((1 - stats.optimizedSize / stats.originalSize) * 100);
    console.log(`   Total Savings: ${savings.toFixed(1)}%`);
    console.log(`   Space Saved: ${((stats.originalSize - stats.optimizedSize) / 1024).toFixed(2)} MB`);
  }

  if (stats.errors.length > 0) {
    console.log(`\n⚠️  Errors: ${stats.errors.length}`);
    stats.errors.forEach(err => {
      console.log(`   ❌ ${err.file}: ${err.error}`);
    });
  }

  console.log(`\n📁 Optimized images saved to: ${OUTPUT_DIR}`);
  console.log('='.repeat(80) + '\n');
}

// Main execution
(async () => {
  await processAllImages();
  printStats();

  // Save stats to JSON
  const statsPath = path.join(__dirname, '../optimization-stats.json');
  fs.writeFileSync(statsPath, JSON.stringify({
    timestamp: new Date().toISOString(),
    ...stats,
    originalSizeMB: stats.originalSize / 1024 / 1024,
    optimizedSizeMB: stats.optimizedSize / 1024 / 1024,
    savingsPercent: ((1 - stats.optimizedSize / stats.originalSize) * 100).toFixed(1),
  }, null, 2));
  console.log(`📄 Stats saved to: ${statsPath}\n`);
})();
