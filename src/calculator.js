// Small demo module with a few deliberate code-quality issues for Sonar to find.

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

function subtract(a, b) {
  return a - b;
}

function divide(a, b) {
  var unused = 42; // code smell: unused variable, and `var`
  try {
    if (b === 0) {
      throw new Error('division by zero');
    }
    return a / b;
  } catch (e) {
    // code smell: empty catch block
  }
  return 0;
}

// Security hotspot / vulnerability demo: query built by string concatenation.
function buildUserQuery(userName) {
  return "SELECT * FROM users WHERE name = '" + userName + "'";
}

// Intentionally left untested to show a coverage gap.
function classify(n) {
  if (n < 0) {
    if (n < -100) {
      return 'very negative';
    }
    return 'negative';
  } else if (n === 0) {
    return 'zero';
  } else {
    if (n > 100) {
      return 'very positive';
    }
    return 'positive';
  }
}

module.exports = { add, subtract, multiply, divide, buildUserQuery, classify };
