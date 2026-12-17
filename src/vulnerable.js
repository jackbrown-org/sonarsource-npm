// Deliberately vulnerable code to exercise SonarQube Advanced Security (taint analysis, SCA reachability).
const { exec } = require('child_process');
const _ = require('lodash');

// Command injection: user input flows into a shell command.
function listDirectory(req, res) {
  exec('ls ' + req.query.dir, (err, out) => res.send(out));
}

// SQL injection: user input concatenated into a query.
function findUser(db, req) {
  return db.query("SELECT * FROM users WHERE name = '" + req.query.name + "'");
}

// Template injection through a vulnerable lodash version.
function render(req) {
  return _.template(req.query.tpl)({ user: 'demo' });
}

module.exports = { listDirectory, findUser, render };
