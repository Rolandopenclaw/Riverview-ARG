/**
 * Feature #10: Convert SVG OG Images to JPG
 *
 * This script converts SVG files to JPG format using Sharp library.
 */

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Define brand colors
const BRAND = {
  navy: '#001A33',
  yellow: '#F8FF00',
  white: '#FFFFFF',
  gray: '#6B7280'
};

/**
 * Generate SVG buffer for main OG image
 */
function generateMainOGImageSVG() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;display=swap');
      .title { font-family: 'Inter', Arial, sans-serif; font-size: 64px; font-weight: 700; fill: ${BRAND.white}; }
      .subtitle { font-family: 'Inter', Arial, sans-serif; font-size: 42px; font-weight: 600; fill: ${BRAND.yellow}; }
      .description { font-family: 'Inter', Arial, sans-serif; font-size: 28px; font-weight: 400; fill: ${BRAND.gray}; }
      .cta-text { font-family: 'Inter', Arial, sans-serif; font-size: 24px; font-weight: 700; fill: ${BRAND.navy}; }
      .url { font-family: 'Inter', Arial, sans-serif; font-size: 20px; font-weight: 400; fill: ${BRAND.gray}; }
    </style>
  </defs>
  <!-- Background -->
  <rect width="1200" height="630" fill="${BRAND.navy}"/>
  <!-- Yellow accent shape -->
  <path d="M 0 500 L 1200 630 L 1200 400 Z" fill="${BRAND.yellow}" opacity="0.1"/>
  <!-- Content container -->
  <g transform="translate(100, 200)">
    <text x="0" y="0" class="title">Recover Your Surplus Funds</text>
    <text x="0" y="70" class="subtitle">After Tax Auction or Foreclosure</text>
    <text x="0" y="140" class="description">Professional surplus funds recovery services in Florida</text>
    <rect x="0" y="180" width="300" height="60" rx="8" fill="${BRAND.yellow}"/>
    <text x="150" y="220" class="cta-text" text-anchor="middle">Check Your Eligibility</text>
  </g>
  <text x="100" y="580" class="url">riverviewassetsrecoverygroup.com</text>
</svg>`;
  return Buffer.from(svg);
}

/**
 * Generate SVG buffer for blog OG image
 */
function generateBlogOGImageSVG() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&amp;display=swap');
      .title { font-family: 'Inter', Arial, sans-serif; font-size: 72px; font-weight: 700; fill: ${BRAND.white}; }
      .subtitle { font-family: 'Inter', Arial, sans-serif; font-size: 48px; font-weight: 600; fill: ${BRAND.yellow}; }
      .description { font-family: 'Inter', Arial, sans-serif; font-size: 28px; font-weight: 400; fill: ${BRAND.gray}; }
      .url { font-family: 'Inter', Arial, sans-serif; font-size: 20px; font-weight: 400; fill: ${BRAND.gray}; }
    </style>
  </defs>
  <!-- Background -->
  <rect width="1200" height="630" fill="${BRAND.navy}"/>
  <!-- Yellow accent shape -->
  <circle cx="1000" cy="315" r="200" fill="${BRAND.yellow}" opacity="0.1"/>
  <!-- Content container -->
  <g transform="translate(100, 250)">
    <text x="0" y="0" class="title">Riverview Assets Recovery</text>
    <text x="0" y="70" class="subtitle">News &amp; Updates</text>
    <text x="0" y="140" class="description">Latest insights on surplus funds recovery</text>
  </g>
  <text x="100" y="580" class="url">riverviewassetsrecoverygroup.com</text>
</svg>`;
  return Buffer.from(svg);
}

/**
 * Main execution
 */
async function main() {
  const publicDir = path.join(__dirname, '..', 'public', 'images');

  try {
    // Ensure directory exists
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    console.log('🎨 Generating Open Graph images...\n');

    // Generate and convert main OG image
    console.log('📸 Creating main OG image (og-image.jpg)...');
    const mainOGSvg = generateMainOGImageSVG();
    await sharp(mainOGSvg, { density: 72 })
      .jpeg({ quality: 90 })
      .toFile(path.join(publicDir, 'og-image.jpg'));
    console.log('✅ Created: og-image.jpg (1200x630px)');

    // Generate and convert blog OG image
    console.log('📸 Creating blog OG image (blog-og-image.jpg)...');
    const blogOGSvg = generateBlogOGImageSVG();
    await sharp(blogOGSvg, { density: 72 })
      .jpeg({ quality: 90 })
      .toFile(path.join(publicDir, 'blog-og-image.jpg'));
    console.log('✅ Created: blog-og-image.jpg (1200x630px)');

    // Check file sizes
    const mainOGStats = fs.statSync(path.join(publicDir, 'og-image.jpg'));
    const blogOGStats = fs.statSync(path.join(publicDir, 'blog-og-image.jpg'));

    console.log('\n📊 File sizes:');
    console.log(`   og-image.jpg: ${(mainOGStats.size / 1024).toFixed(2)} KB`);
    console.log(`   blog-og-image.jpg: ${(blogOGStats.size / 1024).toFixed(2)} KB`);

    console.log('\n✨ Open Graph images created successfully!');
    console.log('\n📝 Next steps:');
    console.log('   ✓ Test on Facebook Sharing Debugger');
    console.log('   ✓ Test on Twitter Card Validator');
    console.log('   ✓ Verify display on LinkedIn and other platforms');

  } catch (error) {
    console.error('❌ Error generating OG images:', error);
    process.exit(1);
  }
}

main();
