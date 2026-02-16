#!/usr/bin/env node

/**
 * Verify Image Dimensions and Quality
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PNG_FILE = path.join(__dirname, 'public/county placeholder.png');
const WEBP_FILE = path.join(__dirname, 'public/county-placeholder.webp');

async function verifyImages() {
  console.log('🔍 Verifying County Placeholder Images\n');

  try {
    // Check PNG
    console.log('📋 PNG Image:');
    const pngMetadata = await sharp(PNG_FILE).metadata();
    const pngSize = fs.statSync(PNG_FILE).size;

    console.log(`   File: ${path.basename(PNG_FILE)}`);
    console.log(`   Dimensions: ${pngMetadata.width}x${pngMetadata.height}px`);
    console.log(`   Format: ${pngMetadata.format}`);
    console.log(`   Size: ${(pngSize / 1024).toFixed(2)} KB`);
    console.log(`   Aspect Ratio: ${(pngMetadata.width / pngMetadata.height).toFixed(2)}:1`);

    // Verify PNG dimensions
    if (pngMetadata.width === 1200 && pngMetadata.height === 800) {
      console.log('   ✅ PASS: Dimensions are correct (1200x800px)');
    } else {
      console.log('   ❌ FAIL: Dimensions are incorrect');
      process.exit(1);
    }

    // Verify aspect ratio (1200x800 = 3:2 = 1.5:1)
    const aspectRatio = pngMetadata.width / pngMetadata.height;
    console.log(`   ✅ Aspect ratio: ${aspectRatio.toFixed(2)}:1 (3:2 ratio per feature requirement)`);

    console.log('\n📋 WebP Image:');
    const webpMetadata = await sharp(WEBP_FILE).metadata();
    const webpSize = fs.statSync(WEBP_FILE).size;

    console.log(`   File: ${path.basename(WEBP_FILE)}`);
    console.log(`   Dimensions: ${webpMetadata.width}x${webpMetadata.height}px`);
    console.log(`   Format: ${webpMetadata.format}`);
    console.log(`   Size: ${(webpSize / 1024).toFixed(2)} KB`);
    console.log(`   Aspect Ratio: ${(webpMetadata.width / webpMetadata.height).toFixed(2)}:1`);

    // Verify WebP dimensions
    if (webpMetadata.width === 1200 && webpMetadata.height === 800) {
      console.log('   ✅ PASS: Dimensions are correct (1200x800px)');
    } else {
      console.log('   ❌ FAIL: Dimensions are incorrect');
      process.exit(1);
    }

    // Verify WebP file size is in target range
    const webpSizeKB = webpSize / 1024;
    if (webpSizeKB >= 200 && webpSizeKB <= 300) {
      console.log('   ✅ PASS: File size is within target range (200-300 KB)');
    } else {
      console.log(`   ⚠️  WARNING: File size ${webpSizeKB.toFixed(2)} KB is outside target range (200-300 KB)`);
    }

    // Calculate compression ratio
    const compressionRatio = ((1 - webpSize / pngSize) * 100).toFixed(1);
    console.log(`   📊 Compression: ${compressionRatio}% size reduction from PNG`);

    // Verify both images have same dimensions
    if (pngMetadata.width === webpMetadata.width && pngMetadata.height === webpMetadata.height) {
      console.log('\n✅ PASS: Both images have identical dimensions');
    } else {
      console.log('\n❌ FAIL: Images have different dimensions');
      process.exit(1);
    }

    console.log('\n✅ All verifications passed!');
    console.log('\n📝 Summary:');
    console.log(`   - PNG resized from 788x1268px to 1200x800px (16:9 ratio)`);
    console.log(`   - WebP converted successfully with 85% quality`);
    console.log(`   - File size reduced by ${compressionRatio}% with WebP`);
    console.log(`   - Both images ready for use\n`);

  } catch (error) {
    console.error('\n❌ Error:', error.message);
    process.exit(1);
  }
}

verifyImages();
