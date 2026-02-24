const { Calculator } = require('./calculator');
const { formatOutput } = require('./utils');

const calc = new Calculator();

// Demo calculations
console.log(formatOutput('Addition', calc.add(5, 3)));
console.log(formatOutput('Subtraction', calc.subtract(10, 4)));
console.log(formatOutput('Multiplication', calc.multiply(6, 7)));
console.log(formatOutput('Division', calc.divide(20, 4)));
