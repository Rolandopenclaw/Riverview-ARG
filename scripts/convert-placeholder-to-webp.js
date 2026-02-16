#!/usr/bin/env node

/**
 * Convert County Placeholder to WebP
 * Converts public/county placeholder.png to WebP format with optimization
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE_FILE = path.join(__dirname, '../public/county placeholder.png');
const OUTPUT_FILE = path.join(__dirname, '../public/county-placeholder.webp');
const TARGET_SIZE_MIN = 200; // KB
const TARGET_SIZE_MAX = 300; // KB

async function convertToWebP() {
  try {
    console.log('🖼️  County Placeholder WebP Converter\n');

    // Check if source file exists
    if (!fs.existsSync(SOURCE_FILE)) {
      console.error(`❌ Source file not found: ${SOURCE_FILE}`);
      process.exit(1);
    }

    // Get current metadata
    const image = sharp(SOURCE_FILE);
    const metadata = await image.metadata();

    console.log('📋 Source Image Info:');
    console.log(`   Format: ${metadata.format}`);
    console.log(`   Dimensions: ${metadata.width}x${metadata.height}px`);
    console.log(`   File Size: ${(fs.statSync(SOURCE_FILE).size / 1024).toFixed(2)} KB\n`);

    // Convert to WebP with quality 85%
    console.log('🔄 Converting to WebP format (quality: 85%)...');

    await image
      .webp({
        quality: 85,
        effort: 6, // Higher effort for better compression
        smartSubsample: true,
        nearLossless: true
      })
      .toFile(OUTPUT_FILE);

    // Get new metadata
    const outputSize = fs.statSync(OUTPUT_FILE).size;
    const outputSizeKB = (outputSize / 1024).toFixed(2);
    const outputMetadata = await sharp(OUTPUT_FILE).metadata();

    console.log('✅ Conversion complete!\n');
    console.log('📋 WebP Image Info:');
    console.log(`   Format: ${outputMetadata.format}`);
    console.log(`   Dimensions: ${outputMetadata.width}x${outputMetadata.height}px`);
    console.log(`   File Size: ${outputSizeKB} KB`);

    // Verify dimensions
    if (outputMetadata.width !== 1200 || outputMetadata.height !== 800) {
      console.log('\n❌ Verification failed: Dimensions do not match 1200x800px');
      fs.unlinkSync(OUTPUT_FILE);
      process.exit(1);
    }

    // Verify file size is within target range
    if (outputSizeKB < TARGET_SIZE_MIN || outputSizeKB > TARGET_SIZE_MAX) {
      console.log(`\n⚠️  Warning: File size ${outputSizeKB} KB is outside target range (${TARGET_SIZE_MIN}-${TARGET_SIZE_MAX} KB)`);
      console.log('   This is acceptable if visual quality is good.\n');
    } else {
      console.log(`\n✅ File size within target range: ${TARGET_SIZE_MIN}-${TARGET_SIZE_MAX} KB`);
    }

    // Calculate compression ratio
    const originalSize = fs.statSync(SOURCE_FILE).size;
    const compressionRatio = ((1 - outputSize / originalSize) * 100).toFixed(1);
    console.log(`✅ Compression achieved: ${compressionRatio}% reduction\n`);

    console.log('💡 Next steps:');
    console.log('   1. Test the WebP image in a browser');
    console.log('   2. If quality is good, you can archive the original PNG');
    console.log(`   3. Update any code references from PNG to WebP\n`);

    console.log('✅ Conversion successful!');

  } catch (error) {
    console.error('\n❌ Error:', error.message);

    // Clean up output file if it exists
    if (fs.existsSync(OUTPUT_FILE)) {
      fs.unlinkSync(OUTPUT_FILE);
    }

    process.exit(1);
  }
}

// Run the conversion
convertToWebP();
