const fs = require('fs');

function addClerkPhones() {
  const content = fs.readFileSync('src/lib/counties-data.ts', 'utf8');
  const lines = content.split('\n');

  let result = [];
  let i = 0;
  let totalClerks = 0;
  let updatedClerks = 0;

  while (i < lines.length) {
    const line = lines[i];
    result.push(line);

    // Find clerk blocks
    if (line.match(/^\s+clerk:\s*\{/)) {
      totalClerks++;

      // Get indentation
      const match = line.match(/^(\s*)clerk:/);
      const baseIndent = match ? match[1] : '      ';
      const contentIndent = baseIndent + '  ';

      i++;
      let clerkLines = [];
      let hasPhone = false;

      // Process clerk block
      while (i < lines.length) {
        const clerkLine = lines[i];

        // Check for phone field
        if (clerkLine.match(/^\s+phone:\s*["']/)) {
          hasPhone = true;
        }

        // End of clerk block
        if (clerkLine.trim() === '},') {
          if (!hasPhone) {
            // Find courthouse phone
            let courthousePhone = '(555) 555-5555';
            for (let j = result.length - 1; j >= Math.max(0, result.length - 100); j--) {
              if (result[j].includes('courthouse:')) {
                for (let k = j + 1; k < Math.min(j + 30, result.length); k++) {
                  if (result[k].includes('phone:')) {
                    const phoneMatch = result[k].match(/phone:\s*["']([^"']+)["']/);
                    if (phoneMatch) {
                      courthousePhone = phoneMatch[1];
                      break;
                    }
                  }
                  if (result[k].includes('clerk:')) break;
                }
                break;
              }
            }

            // Add phone with comma at end
            clerkLines.push(`${contentIndent}phone: "${courthousePhone}",`);
            updatedClerks++;
          }

          clerkLines.push(clerkLine);
          result.push(...clerkLines);
          i++;
          break;
        }

        clerkLines.push(clerkLine);
        i++;
      }

      continue;
    }

    i++;
  }

  fs.writeFileSync('src/lib/counties-data.ts', result.join('\n'), 'utf8');

  console.log('✅ Clerk phone numbers added');
  console.log(`Total clerk blocks found: ${totalClerks}`);
  console.log(`Clerk blocks updated: ${updatedClerks}`);
}

addClerkPhones();
