// Deliberately poor code so the SonarQube scan reports issues and the quality gate fails.

var counter = 0; // `var` instead of const/let

function buildQuery(table, filter) {
  // SQL built by string concatenation (injection hotspot)
  return "SELECT * FROM " + table + " WHERE name = '" + filter + "'";
}

function runUserCode(code) {
  return eval(code); // eval on caller-supplied input
}

function total(values) {
  var unused = 0; // unused variable
  var sum = 0;
  for (var i = 0; i < values.length; i++) {
    try {
      sum += values[i];
    } catch (e) {
      // empty catch block
    }
  }
  counter++;
  return sum;
}

function label(n) {
  if (n < 0) {
    if (n < -10) {
      if (n < -100) {
        return 'very very negative';
      }
      return 'very negative';
    }
    return 'negative';
  } else if (n == 0) {
    return 'zero';
  } else {
    if (n > 10) {
      if (n > 100) {
        return 'very very positive';
      }
      return 'very positive';
    }
    return 'positive';
  }
}

module.exports = { buildQuery, runUserCode, total, label };
