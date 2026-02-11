const fs = require('fs');

const content = fs.readFileSync('src/lib/counties-data.ts', 'utf8');
const lines = content.split('\n');

const result = [];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  const trimmed = line.trim();

  // Add comma after office field if it doesn't have one and next line is phone
  if (/^\s+office:\s*["'].*["']$/.test(line) &&
      !line.endsWith(',') &&
      i + 1 < lines.length &&
      lines[i + 1].trim().startsWith('phone:')) {
    result.push(line + ',');
    continue;
  }

  result.push(line);
}

fs.writeFileSync('src/lib/counties-data.ts', result.join('\n'), 'utf8');

console.log('✅ Fixed missing commas');
