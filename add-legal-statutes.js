const fs = require('fs');

// State-specific legal statutes
const stateLegalStatutes = {
  FL: [
    {
      citation: "FL Stat § 197.502",
      description: "Tax deed sales - county must hold surplus funds for former owner or claimant",
      category: "tax_deed"
    },
    {
      citation: "FL Stat § 45.031",
      description: "Foreclosure surplus funds must be held by clerk and distributed to proper parties",
      category: "foreclosure"
    },
    {
      citation: "FL Stat § 717.101",
      description: "Unclaimed property law - disposition of unclaimed surplus funds",
      category: "general"
    },
    {
      citation: "FL Rules of Civil Procedure 1.540",
      description: "Time limits for claiming surplus funds are strictly enforced",
      category: "general"
    }
  ],
  TX: [
    {
      citation: "TX Prop Code § 24.003",
      description: "Tax foreclosure surplus funds belong to former owner at time of foreclosure",
      category: "tax_deed"
    },
    {
      citation: "TX Prop Code § 24.007",
      description: "Procedure for distribution of surplus funds from tax foreclosure sales",
      category: "foreclosure"
    },
    {
      citation: "TX Gov Code § 311.012",
      description: "Construction of statutes - surplus fund claim procedures",
      category: "general"
    }
  ],
  GA: [
    {
      citation: "OCGA § 48-4-95",
      description: "Tax deed surplus - county must pay excess to former owner or lienholder",
      category: "tax_deed"
    },
    {
      citation: "OCGA § 9-13-60",
      description: "Foreclosure surplus distribution after satisfaction of debt",
      category: "foreclosure"
    },
    {
      citation: "OCGA § 44-12-190",
      description: "Unclaimed property - disposition of unclaimed surplus funds",
      category: "general"
    }
  ],
  AL: [
    {
      citation: "ALA CODE § 40-10-130",
      description: "Tax sale surplus - distribution to former owner",
      category: "tax_deed"
    },
    {
      citation: "ALA CODE § 6-5-170",
      description: "Foreclosure sale surplus funds after debt satisfaction",
      category: "foreclosure"
    },
    {
      citation: "ALA CODE § 35-12-70",
      description: "Unclaimed property procedures",
      category: "general"
    }
  ],
  NC: [
    {
      citation: "NC Gen Stat § 105-375",
      description: "Tax foreclosure surplus - distribution to interested parties",
      category: "tax_deed"
    },
    {
      citation: "NC Gen Stat § 45-21.30",
      description: "Power of sale foreclosure - surplus fund distribution",
      category: "foreclosure"
    },
    {
      citation: "NC Gen Stat § 116B-90",
      description: "Unclaimed property - escheat to state",
      category: "general"
    }
  ],
  TN: [
    {
      citation: "TCA § 67-5-2502",
      description: "Tax sale surplus - refund to owner or parties with interest",
      category: "tax_deed"
    },
    {
      citation: "TCA § 35-5-118",
      description: "Foreclosure surplus - deficiency judgments and surplus distribution",
      category: "foreclosure"
    },
    {
      citation: "TCA § 66-29-102",
      description: "Unclaimed property law",
      category: "general"
    }
  ],
  CA: [
    {
      citation: "CA Rev & Tax Code § 3700",
      description: "Tax sale surplus - redemption rights and excess funds",
      category: "tax_deed"
    },
    {
      citation: "CA Code Civ Procedure § 729.010",
      description: "Judgment enforcement and surplus from foreclosure sale",
      category: "foreclosure"
    },
    {
      citation: "CA Gov Code § 1530",
      description: "Unclaimed property disposition",
      category: "general"
    }
  ],
  CO: [
    {
      citation: "CRS § 39-11-138",
      description: "Tax sale surplus - excess proceeds distribution",
      category: "tax_deed"
    },
    {
      citation: "CRS § 38-38-110",
      description: "Foreclosure sale surplus distribution",
      category: "foreclosure"
    },
    {
      citation: "CRS § 38-32-150",
      description: "Unclaimed property from foreclosure sales",
      category: "general"
    }
  ],
  LA: [
    {
      citation: "LA Stat Ann § 47:2250",
      description: "Tax sale surplus - redhibition and recovery (Civil Code)",
      category: "tax_deed"
    },
    {
      citation: "LA CC Art 2712",
      description: "Parish foreclosure - surplus after debt satisfaction",
      category: "foreclosure"
    },
    {
      citation: "LA Stat Ann § 13:5101",
      description: "Unclaimed property - Louisiana Civil Code provisions",
      category: "general"
    }
  ],
  VA: [
    {
      citation: "VA Code § 58.1-3975",
      description: "Tax sale surplus - distribution to former owner",
      category: "tax_deed"
    },
    {
      citation: "VA Code § 8.01-472",
      description: "Foreclosure sale surplus fund procedures",
      category: "foreclosure"
    },
    {
      citation: "VA Code § 55.1-2507",
      description: "Unclaimed property from real estate transactions",
      category: "general"
    }
  ],
  SC: [
    {
      citation: "SC Code § 12-51-70",
      description: "Tax sale surplus - distribution provisions",
      category: "tax_deed"
    },
    {
      citation: "SC Code § 15-39-730",
      description: "Foreclosure sale - Master in Equity surplus distribution",
      category: "foreclosure"
    },
    {
      citation: "SC Code § 27-21-10",
      description: "Unclaimed property procedures",
      category: "general"
    }
  ],
  OH: [
    {
      citation: "OH Rev Code § 5721.23",
      description: "Tax foreclosure surplus - refund to interested parties",
      category: "tax_deed"
    },
    {
      citation: "OH Rev Code § 2329.27",
      description: "Foreclosure sale surplus distribution order",
      category: "foreclosure"
    },
    {
      citation: "OH Rev Code § 169.01",
      description: "Unclaimed property law",
      category: "general"
    }
  ]
};

function addLegalStatutes() {
  const content = fs.readFileSync('src/lib/counties-data.ts', 'utf8');
  const lines = content.split('\n');

  const result = [];
  let i = 0;
  let totalAdded = 0;

  while (i < lines.length) {
    const line = lines[i];
    result.push(line);

    // Look for stateCode field
    if (/^\s+stateCode:\s*["']([A-Z]{2})["']/.test(line)) {
      const match = line.match(/stateCode:\s*["']([A-Z]{2})["']/);
      const stateCode = match ? match[1] : null;

      if (stateCode && stateLegalStatutes[stateCode]) {
        // Look ahead to see if legalStatutes already exists
        i++;
        let hasLegalStatutes = false;
        let linesUntilGeography = [];

        while (i < lines.length && !lines[i].includes('geography:')) {
          if (lines[i].includes('legalStatutes:')) {
            hasLegalStatutes = true;
            break;
          }
          linesUntilGeography.push(lines[i]);
          i++;
        }

        if (!hasLegalStatutes) {
          // Add legalStatutes before geography
          const statutes = stateLegalStatutes[stateCode];
          const indent = '    ';
          const statutesJson = JSON.stringify(statutes, null, 2)
            .split('\n')
            .map(l => indent + l)
            .join('\n');

          result.push(...linesUntilGeography);
          result.push(`${indent}legalStatutes: ${statutesJson},`);
          totalAdded++;
          continue;
        } else {
          // Already has legalStatutes, add the lines we collected
          result.push(...linesUntilGeography);
          continue;
        }
      }
    }

    i++;
  }

  fs.writeFileSync('src/lib/counties-data.ts', result.join('\n'), 'utf8');

  console.log(`✅ Legal statutes added to ${totalAdded} counties`);
}

addLegalStatutes();
