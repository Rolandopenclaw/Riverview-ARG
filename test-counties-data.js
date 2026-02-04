/**
 * Quick test for counties data module
 */
import { getAllCounties, getCountiesByState, getCountyById } from './src/lib/counties-data.ts';

console.log('=== Counties Data Test ===\n');

const allCounties = getAllCounties();
console.log('✓ Total counties:', allCounties.length);
console.log('  Expected: 50 counties');

const floridaCounties = getCountiesByState('FL');
console.log('\n✓ Florida counties:', floridaCounties.length);
console.log('  Expected: 10 counties');

const miamiDade = getCountyById('fl-miami-dade');
console.log('\n✓ Sample county found:', miamiDade.name);
console.log('  Population:', miamiDade.population);
console.log('  Cities:', miamiDade.majorCities.slice(0, 3).join(', '));
console.log('  Courthouse:', miamiDade.courthouse.address);

console.log('\n=== Test Complete ===');
