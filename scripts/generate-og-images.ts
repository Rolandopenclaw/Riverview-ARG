/**
 * Feature #10: Generate Open Graph Images
 *
 * This script creates OG images for social media sharing.
 * Since we can't use ImageMagick directly, we'll create SVG files
 * and provide instructions for converting them to JPG.
 */

const fs = require('fs');
const path = require('path');

// Define brand colors
const BRAND = {
  navy: '#001A33',
  yellow: '#F8FF00',
  white: '#FFFFFF',
  gray: '#6B7280'
};

/**
 * Generate SVG content for main OG image
 */
function generateMainOGImage() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="1200" height="630" fill="${BRAND.navy}"/>

  <!-- Yellow accent shape -->
  <path d="M 0 500 L 1200 630 L 1200 400 Z" fill="${BRAND.yellow}" opacity="0.1"/>

  <!-- Content container -->
  <g transform="translate(100, 200)">
    <!-- Title -->
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="64" font-weight="bold" fill="${BRAND.white}">
      Recover Your Surplus Funds
    </text>

    <!-- Subtitle -->
    <text x="0" y="70" font-family="Arial, sans-serif" font-size="42" fill="${BRAND.yellow}">
      After Tax Auction or Foreclosure
    </text>

    <!-- Description -->
    <text x="0" y="140" font-family="Arial, sans-serif" font-size="28" fill="${BRAND.gray}">
      Professional surplus funds recovery services in Florida
    </text>

    <!-- CTA -->
    <rect x="0" y="180" width="300" height="60" rx="8" fill="${BRAND.yellow}"/>
    <text x="150" y="220" font-family="Arial, sans-serif" font-size="24" font-weight="bold"
          fill="${BRAND.navy}" text-anchor="middle">
      Check Your Eligibility
    </text>
  </g>

  <!-- Website URL -->
  <text x="100" y="580" font-family="Arial, sans-serif" font-size="20" fill="${BRAND.gray}">
    riverviewassetsrecoverygroup.com
  </text>
</svg>`;

  return svg;
}

/**
 * Generate SVG content for blog OG image
 */
function generateBlogOGImage() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <!-- Background -->
  <rect width="1200" height="630" fill="${BRAND.navy}"/>

  <!-- Yellow accent shape -->
  <circle cx="1000" cy="315" r="200" fill="${BRAND.yellow}" opacity="0.1"/>

  <!-- Content container -->
  <g transform="translate(100, 250)">
    <!-- Title -->
    <text x="0" y="0" font-family="Arial, sans-serif" font-size="72" font-weight="bold" fill="${BRAND.white}">
      Riverview Assets Recovery
    </text>

    <!-- Subtitle -->
    <text x="0" y="70" font-family="Arial, sans-serif" font-size="48" fill="${BRAND.yellow}">
      News & Updates
    </text>

    <!-- Description -->
    <text x="0" y="140" font-family="Arial, sans-serif" font-size="28" fill="${BRAND.gray}">
      Latest insights on surplus funds recovery
    </text>
  </g>

  <!-- Website URL -->
  <text x="100" y="580" font-family="Arial, sans-serif" font-size="20" fill="${BRAND.gray}">
    riverviewassetsrecoverygroup.com
  </text>
</svg>`;

  return svg;
}

/**
 * Main execution
 */
function main() {
  const publicDir = path.join(__dirname, '..', 'public', 'images');

  // Ensure directory exists
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Generate main OG image
  const mainOGSvg = generateMainOGImage();
  const mainOGPath = path.join(publicDir, 'og-image.svg');
  fs.writeFileSync(mainOGPath, mainOGSvg);
  console.log(`✅ Created: ${mainOGPath}`);

  // Generate blog OG image
  const blogOGSvg = generateBlogOGImage();
  const blogOGPath = path.join(publicDir, 'blog-og-image.svg');
  fs.writeFileSync(blogOGPath, blogOGSvg);
  console.log(`✅ Created: ${blogOGPath}`);

  console.log('\n📝 Next Steps:');
  console.log('1. Open the SVG files in a browser or design tool');
  console.log('2. Export/save them as JPG format (1200x630px)');
  console.log('3. Save as og-image.jpg and blog-og-image.jpg');
  console.log('\n📐 Required format:');
  console.log('- Dimensions: 1200x630 pixels');
  console.log('- Format: JPG');
  console.log('- Quality: High (80-90%)');
  console.log('- File size: &lt; 300KB recommended');
}

main();
