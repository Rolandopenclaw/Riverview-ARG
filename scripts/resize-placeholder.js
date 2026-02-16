const sharp = require('sharp');
const fs = require('fs');

async function resizePlaceholder() {
  const inputPath = 'public/county-placeholder.webp';
  const outputPath = 'public/county-placeholder.webp';

  try {
    // Get current dimensions
    const metadata = await sharp(inputPath).metadata();
    console.log(`Current dimensions: ${metadata.width}x${metadata.height}`);

    // Check if resize is needed
    if (metadata.width === 1200 && metadata.height === 800) {
      console.log('Image is already 1200x800px. No resize needed.');
      return;
    }

    // Resize to 1200x800 with high quality
    await sharp(inputPath)
      .resize(1200, 800, {
        fit: 'cover',
        position: 'center',
        kernel: 'lanczos3' // High-quality resampling
      })
      .toFile(outputPath + '.tmp');

    // Replace original file
    fs.unlinkSync(inputPath);
    fs.renameSync(outputPath + '.tmp', outputPath);

    // Verify new dimensions
    const newMetadata = await sharp(outputPath).metadata();
    console.log(`✓ Resized to: ${newMetadata.width}x${newMetadata.height}`);
    console.log(`✓ Aspect ratio: ${(newMetadata.width / newMetadata.height).toFixed(2)} (target: 1.78 for 16:9)`);

  } catch (error) {
    console.error('Error resizing image:', error.message);
    process.exit(1);
  }
}

resizePlaceholder();
