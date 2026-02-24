const { Calculator } = require('../src/calculator');

const calc = new Calculator();
let passed = 0;
let failed = 0;

function test(name, actual, expected) {
  if (actual === expected) {
    console.log(`✓ ${name}`);
    passed++;
  } else {
    console.log(`✗ ${name}: expected ${expected}, got ${actual}`);
    failed++;
  }
}

// Basic tests
test('add(2, 3) = 5', calc.add(2, 3), 5);
test('subtract(5, 2) = 3', calc.subtract(5, 2), 3);
test('multiply(3, 4) = 12', calc.multiply(3, 4), 12);
test('divide(10, 2) = 5', calc.divide(10, 2), 5);

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
