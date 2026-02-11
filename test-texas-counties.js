// Test script to verify all 14 Texas county pages
const texasCounties = [
  'bexar',
  'brazoria',
  'collin',
  'dallas',
  'denton',
  'el-paso',
  'fort-bend',
  'galveston',
  'harris',
  'hidalgo',
  'nueces',
  'tarrant',
  'travis',
  'williamson'
];

console.log('Testing all 14 Texas county pages...\n');
texasCounties.forEach((county, index) => {
  console.log(`${index + 1}. /counties/${county}`);
});
console.log(`\nTotal: ${texasCounties.length} counties to test`);
