/**
 * Script to test coordinate accuracy for counties across all 12 states
 * Selects sample counties from each state and validates coordinates
 */

const fs = require('fs');
const path = require('path');

// Read the counties data file
const countiesFilePath = path.join(__dirname, '../src/lib/counties-data.ts');
const content = fs.readFileSync(countiesFilePath, 'utf-8');

// Extract county data using a more comprehensive regex
const countyRegex = /{\s*id:\s*['"]([^'"]+)['"],\s*name:\s*['"]([^'"]+)['"],\s*state:\s*['"]([^'"]+)['"],[\s\S]*?geography:\s*\{[^}]*coordinates:\s*\{\s*lat:\s*(-?\d+\.?\d*),\s*lng:\s*(-?\d+\.?\d*)\s*\}[\s\S]*?courthouse:\s*\{[^}]*address:\s*['"]([^'"]+)['"]/g;

let match;
const allCounties = [];
const countiesByState = {};

while ((match = countyRegex.exec(content)) !== null) {
  const county = {
    id: match[1],
    name: match[2],
    state: match[3],
    lat: parseFloat(match[4]),
    lng: parseFloat(match[5]),
    courthouseAddress: match[6]
  };

  allCounties.push(county);

  if (!countiesByState[county.state]) {
    countiesByState[county.state] = [];
  }
  countiesByState[county.state].push(county);
}

// Sample 1-2 counties from each state (as required by feature)
const sampleCounties = [];
const states = Object.keys(countiesByState).sort();

states.forEach(state => {
  const stateCounties = countiesByState[state];
  // Take first 2 counties from each state (or 1 if only 1 exists)
  const sampleSize = Math.min(2, stateCounties.length);
  for (let i = 0; i < sampleSize; i++) {
    sampleCounties.push(stateCounties[i]);
  }
});

console.log('\n=== Feature #28: Coordinate Accuracy Testing ===\n');
console.log(`Testing ${sampleCounties.length} sample counties from ${states.length} states\n`);

// Display Google Maps URLs for manual verification
console.log('=== Google Maps URLs for Manual Verification ===\n');

sampleCounties.forEach((county, index) => {
  const mapsUrl = `https://www.google.com/maps?q=${county.lat},${county.lng}`;
  const embedUrl = `https://www.google.com/maps?q=${county.lat},${county.lng}&output=embed&z=15`;

  console.log(`${index + 1}. ${county.name}, ${county.state}`);
  console.log(`   Coordinates: ${county.lat}, ${county.lng}`);
  console.log(`   Courthouse: ${county.courthouseAddress}`);
  console.log(`   Maps URL: ${mapsUrl}`);
  console.log(`   Embed URL: ${embedUrl}`);
  console.log('');
});

// Generate HTML file for browser testing
let htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Coordinate Accuracy Test - County Locations</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
      background: #f5f5f5;
    }
    h1 {
      color: #001A33;
      text-align: center;
    }
    .state-section {
      background: white;
      margin: 20px 0;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    .state-title {
      color: #001A33;
      font-size: 1.3em;
      font-weight: bold;
      margin-bottom: 15px;
      border-bottom: 2px solid #F8FF00;
      padding-bottom: 10px;
    }
    .county-item {
      margin: 15px 0;
      padding: 15px;
      background: #f9f9f9;
      border-left: 4px solid #001A33;
    }
    .county-name {
      font-weight: bold;
      font-size: 1.1em;
      color: #001A33;
    }
    .coordinates {
      color: #666;
      font-size: 0.9em;
      margin: 5px 0;
    }
    .courthouse {
      color: #444;
      font-size: 0.9em;
      margin: 5px 0;
    }
    .map-link {
      display: inline-block;
      margin-top: 10px;
      padding: 8px 16px;
      background: #001A33;
      color: #F8FF00;
      text-decoration: none;
      border-radius: 4px;
      font-size: 0.9em;
    }
    .map-link:hover {
      background: #003366;
    }
    .accuracy-test {
      margin-top: 20px;
      padding: 15px;
      background: #fff3cd;
      border-left: 4px solid #ffc107;
    }
    .accuracy-test h3 {
      margin-top: 0;
      color: #856404;
    }
    .status {
      font-weight: bold;
      padding: 4px 8px;
      border-radius: 4px;
      display: inline-block;
      margin-left: 10px;
    }
    .status.pending {
      background: #fff3cd;
      color: #856404;
    }
    .status.verified {
      background: #d4edda;
      color: #155724;
    }
  </style>
</head>
<body>
  <h1>🗺️ Coordinate Accuracy Test - County Courthouse Locations</h1>
  <p style="text-align: center; color: #666;">
    Testing ${sampleCounties.length} sample counties from ${states.length} states
  </p>

  <div class="accuracy-test">
    <h3>📋 Verification Instructions</h3>
    <ol>
      <li>Click each "Open in Google Maps" link below</li>
      <li>Verify the map pin points to the actual courthouse location</li>
      <li>Check if the location matches the courthouse address</li>
      <li>Mark as "✅ Verified" or "❌ Incorrect"</li>
      <li>Calculate accuracy rate at the bottom</li>
    </ol>
  </div>

`;

// Group sample counties by state for the HTML output
const sampleByState = {};
sampleCounties.forEach(county => {
  if (!sampleByState[county.state]) {
    sampleByState[county.state] = [];
  }
  sampleByState[county.state].push(county);
});

Object.keys(sampleByState).sort().forEach(state => {
  htmlContent += `  <div class="state-section">
    <div class="state-title">${state}</div>
`;

  sampleByState[state].forEach(county => {
    const mapsUrl = `https://www.google.com/maps?q=${county.lat},${county.lng}`;
    htmlContent += `    <div class="county-item">
      <div class="county-name">
        ${county.name}
        <span class="status pending">⏳ Pending</span>
      </div>
      <div class="coordinates">📍 Coordinates: ${county.lat}, ${county.lng}</div>
      <div class="courthouse">🏛️ ${county.courthouseAddress}</div>
      <a href="${mapsUrl}" target="_blank" class="map-link">Open in Google Maps</a>
    </div>
`;
  });

  htmlContent += `  </div>
`;
});

htmlContent += `
  <div class="state-section" style="background: #e7f3ff; border: 2px solid #001A33;">
    <div class="state-title">📊 Accuracy Summary</div>
    <div id="summary">
      <p><strong>Total Sample:</strong> ${sampleCounties.length} counties</p>
      <p><strong>Verified Correct:</strong> <span id="verified">0</span></p>
      <p><strong>Incorrect:</strong> <span id="incorrect">0</span></p>
      <p><strong>Accuracy Rate:</strong> <span id="accuracy">0%</span></p>
      <p style="margin-top: 15px; font-size: 0.9em; color: #666;">
        Target: 99% or higher accuracy rate
      </p>
    </div>
  </div>

  <script>
    // Simple tracking script for manual verification
    let verified = 0;
    let incorrect = 0;

    document.querySelectorAll('.map-link').forEach((link, index) => {
      link.addEventListener('click', function() {
        const countyDiv = this.closest('.county-item');
        const statusSpan = countyDiv.querySelector('.status');

        // Ask user if location is correct
        setTimeout(() => {
          const isCorrect = confirm(\`Is the map location correct for \${countyDiv.querySelector('.county-name').textContent.split('(')[0].trim()}?\`);

          if (isCorrect) {
            verified++;
            statusSpan.textContent = '✅ Verified';
            statusSpan.className = 'status verified';
          } else {
            incorrect++;
            statusSpan.textContent = '❌ Incorrect';
            statusSpan.className = 'status incorrect';
            statusSpan.style.background = '#f8d7da';
            statusSpan.style.color = '#721c24';
          }

          // Update summary
          document.getElementById('verified').textContent = verified;
          document.getElementById('incorrect').textContent = incorrect;
          const accuracy = ((verified / ${sampleCounties.length}) * 100).toFixed(1);
          document.getElementById('accuracy').textContent = accuracy + '%';

          // Highlight based on accuracy
          const accuracyDiv = document.getElementById('accuracy');
          if (accuracy >= 99) {
            accuracyDiv.style.color = '#155724';
            accuracyDiv.style.fontWeight = 'bold';
          } else if (accuracy >= 95) {
            accuracyDiv.style.color = '#856404';
          } else {
            accuracyDiv.style.color = '#721c24';
            accuracyDiv.style.fontWeight = 'bold';
          }
        }, 2000);
      });
    });
  </script>
</body>
</html>
`;

// Write HTML file
const htmlPath = path.join(__dirname, '../test-coordinate-accuracy.html');
fs.writeFileSync(htmlPath, htmlContent);

console.log('✅ HTML test file created: test-coordinate-accuracy.html');
console.log('');
console.log('📊 Sample Summary:');
console.log(`   Total states: ${states.length}`);
console.log(`   Sample counties: ${sampleCounties.length}`);
console.log(`   Avg per state: ${(sampleCounties.length / states.length).toFixed(1)}`);
console.log('');
console.log('📁 Generated Files:');
console.log(`   - test-coordinate-accuracy.html (interactive browser test)`);
console.log('');

// Show breakdown by state
console.log('=== Sample Counties by State ===\n');
Object.keys(sampleByState).sort().forEach(state => {
  const counties = sampleByState[state];
  console.log(`${state}: ${counties.length} sample counties`);
  counties.forEach(county => {
    console.log(`  - ${county.name}: ${county.lat}, ${county.lng}`);
  });
  console.log('');
});
