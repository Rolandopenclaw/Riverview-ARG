const https = require('https');
const http = require('http');

function fetchSitemap() {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:3000/sitemap.xml', (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function analyzeSitemap(xml) {
  const countyUrls = xml.match(/<url>[\s\S]*?<loc>https:\/\/riverviewassetsrecoverygroup\.com\/states\/[^\/]*\/counties\/[^<]*<\/loc>[\s\S]*?<\/url>/g) || [];

  const states = {};
  countyUrls.forEach(url => {
    const match = url.match(/\/states\/([a-z]+)\/counties\//);
    if (match) {
      const stateCode = match[1];
      states[stateCode] = (states[stateCode] || 0) + 1;
    }
  });

  console.log('Counties per state in sitemap:');
  Object.entries(states).sort().forEach(([state, count]) => {
    console.log(`  ${state.toUpperCase()}: ${count}`);
  });
  console.log(`\nTotal counties: ${countyUrls.length}`);

  // Expected counts based on feature requirements
  const expected = {
    al: 67,
    ca: 58,
    co: 64,
    fl: 67,
    ga: 159,
    la: 64,
    ms: 82,
    nc: 100,
    sc: 46,
    tn: 95,
    tx: 254,
    va: 133
  };

  console.log('\nExpected vs Actual:');
  Object.entries(expected).sort().forEach(([state, expectedCount]) => {
    const actualCount = states[state] || 0;
    const status = actualCount === expectedCount ? '✓' : '✗';
    console.log(`  ${status} ${state.toUpperCase()}: ${actualCount}/${expectedCount}`);
  });
}

fetchSitemap()
  .then(analyzeSitemap)
  .catch(console.error);
