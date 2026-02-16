#!/usr/bin/env node

/**
 * Resize County Placeholder Image
 * Resizes public/county placeholder.png from 788x1268px to 1200x800px
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const SOURCE_FILE = path.join(__dirname, '../public/county placeholder.png');
const TARGET_FILE = path.join(__dirname, '../public/county placeholder.png'); // Overwrite original
const BACKUP_FILE = path.join(__dirname, '../public/county placeholder.backup.png');

const TARGET_WIDTH = 1200;
const TARGET_HEIGHT = 800; // Per feature requirement #19

async function resizeImage() {
  try {
    console.log('🖼️  County Placeholder Image Resizer\n');

    // Check if source file exists
    if (!fs.existsSync(SOURCE_FILE)) {
      console.error(`❌ Source file not found: ${SOURCE_FILE}`);
      process.exit(1);
    }

    // Get current metadata
    const image = sharp(SOURCE_FILE);
    const metadata = await image.metadata();

    console.log('📋 Current Image Info:');
    console.log(`   Format: ${metadata.format}`);
    console.log(`   Dimensions: ${metadata.width}x${metadata.height}px`);
    console.log(`   Size: ${(metadata.size / 1024).toFixed(2)} KB`);
    console.log(`   Aspect Ratio: ${(metadata.width / metadata.height).toFixed(2)}:1\n`);

    // Create backup
    console.log('💾 Creating backup...');
    fs.copyFileSync(SOURCE_FILE, BACKUP_FILE);
    console.log(`   Backup saved to: ${BACKUP_FILE}\n`);

    // Resize image
    console.log(`🔄 Resizing to ${TARGET_WIDTH}x${TARGET_HEIGHT}px...`);

    await image
      .resize(TARGET_WIDTH, TARGET_HEIGHT, {
        fit: 'fill', // Use fill to match exact dimensions
        kernel: sharp.kernel.lanczos3 // High-quality resampling
      })
      .png({
        compressionLevel: 9,
        adaptiveFiltering: true,
        quality: 100 // Maintain high quality
      })
      .toFile(TARGET_FILE + '.tmp');

    // Replace original
    if (fs.existsSync(TARGET_FILE)) {
      fs.unlinkSync(TARGET_FILE);
    }
    fs.renameSync(TARGET_FILE + '.tmp', TARGET_FILE);

    // Get new metadata
    const newMetadata = await sharp(TARGET_FILE).metadata();

    console.log('✅ Resize complete!\n');
    console.log('📋 New Image Info:');
    console.log(`   Dimensions: ${newMetadata.width}x${newMetadata.height}px`);
    console.log(`   Size: ${(newMetadata.size / 1024).toFixed(2)} KB`);
    console.log(`   Aspect Ratio: ${(newMetadata.width / newMetadata.height).toFixed(2)}:1`);

    // Verify dimensions
    if (newMetadata.width === TARGET_WIDTH && newMetadata.height === TARGET_HEIGHT) {
      console.log(`\n✅ Verification passed: Image is exactly ${TARGET_WIDTH}x${TARGET_HEIGHT}px`);
      console.log(`✅ Aspect ratio: ${(newMetadata.width / newMetadata.height).toFixed(2)}:1 (3:2 ratio)`);
      console.log('   Note: CourthouseImage component uses 16:9 container with object-fit: cover');
    } else {
      console.log('\n❌ Verification failed: Dimensions do not match target');
      console.log('   Restoring from backup...');
      fs.copyFile(BACKUP_FILE, SOURCE_FILE);
      fs.unlinkSync(BACKUP_FILE);
      process.exit(1);
    }

    console.log('\n💡 Tip: Run "npm run images:optimize" to create WebP and AVIF versions');
    console.log('📁 Backup saved at: county placeholder.backup.png\n');

  } catch (error) {
    console.error('\n❌ Error:', error.message);

    // Clean up temp file if it exists
    if (fs.existsSync(TARGET_FILE + '.tmp')) {
      fs.unlinkSync(TARGET_FILE + '.tmp');
    }

    // Restore from backup if it exists
    if (fs.existsSync(BACKUP_FILE)) {
      console.log('📂 Restoring from backup...');
      fs.copyFile(BACKUP_FILE, SOURCE_FILE);
    }

    process.exit(1);
  }
}

// Run the resize
resizeImage();
