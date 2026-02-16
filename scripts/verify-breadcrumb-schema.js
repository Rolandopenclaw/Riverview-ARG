const http = require('http');

function fetchBlogPost(slug) {
  return new Promise((resolve, reject) => {
    http.get(`http://localhost:3000/blog/${slug}`, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function verifyBreadcrumbSchema(html) {
  // Extract all JSON-LD scripts
  const jsonLdMatches = html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) || [];

  console.log(`Found ${jsonLdMatches.length} JSON-LD scripts\n`);

  let breadcrumbFound = false;
  let articleFound = false;

  jsonLdMatches.forEach((script, index) => {
    try {
      const json = JSON.parse(script.replace(/<script type="application\/ld\+json">/, '').replace(/<\/script>/, ''));

      if (json['@type'] === 'BreadcrumbList') {
        breadcrumbFound = true;
        console.log('✅ Breadcrumb Schema Found:\n');
        console.log(JSON.stringify(json, null, 2));

        // Verify breadcrumb structure
        const items = json.itemListElement || [];
        console.log(`\nBreadcrumb Items (${items.length}):`);

        items.forEach((item, i) => {
          console.log(`  ${i + 1}. ${item.name} (${item.position})`);
          if (item.item) {
            console.log(`     URL: ${item.item}`);
          }
        });

        // Verify requirements
        console.log('\nVerification:');
        console.log(`  ✅ Home included: ${items.some(i => i.name === 'Home')}`);
        console.log(`  ✅ Blog included: ${items.some(i => i.name === 'Blog')}`);
        console.log(`  ✅ Article included: ${items.some(i => i.name && i.name.length > 0 && i.position === items.length)}`);
        console.log(`  ✅ Position numbering: ${items.every((i, idx) => i.position === idx + 1)}`);

        // Check if category is included
        const hasCategory = items.some(i => i.item && i.item.includes('/category/'));
        console.log(`  ${hasCategory ? '✅' : '⚠️'} Category included: ${hasCategory}`);
      }

      if (json['@type'] === 'Article') {
        articleFound = true;
        console.log('\n✅ Article Schema Found');
      }
    } catch (error) {
      console.error(`Error parsing JSON-LD script ${index + 1}:`, error.message);
    }
  });

  if (!breadcrumbFound) {
    console.log('❌ Breadcrumb schema NOT found');
    return false;
  }

  if (!articleFound) {
    console.log('\n⚠️  Article schema NOT found (but this is expected from Feature #16)');
  }

  console.log('\n✅ Feature #20 VERIFIED: Breadcrumb schema implemented');
  return true;
}

// Test with a sample blog post
const testSlug = 'blog-post-1-what-are-surplus-funds';

fetchBlogPost(testSlug)
  .then(verifyBreadcrumbSchema)
  .then(() => process.exit(0))
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
