// Deliberately vulnerable Express app to exercise SonarQube Advanced Security (taint analysis, SCA).
const express = require('express');
const { exec } = require('child_process');
const crypto = require('crypto');
const mysql = require('mysql');
const _ = require('lodash');

const app = express();
const db = mysql.createConnection({ host: 'localhost', user: 'root', password: 'root' });

// Command injection: user input flows into a shell command.
app.get('/ls', (req, res) => {
  exec('ls ' + req.query.dir, (err, out) => res.send(out));
});

// SQL injection: user input concatenated into a query.
app.get('/user', (req, res) => {
  db.query("SELECT * FROM users WHERE name = '" + req.query.name + "'", (err, rows) => res.json(rows));
});

// Code injection: user input evaluated.
app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.expr)));
});

// Reflected XSS: user input written straight into the response.
app.get('/hello', (req, res) => {
  res.send('<h1>Hello ' + req.query.name + '</h1>');
});

// Template injection through a vulnerable lodash version.
app.get('/render', (req, res) => {
  res.send(_.template(req.query.tpl)({ user: 'demo' }));
});

// Weak hash for passwords.
function hashPassword(pw) {
  return crypto.createHash('md5').update(pw).digest('hex');
}

app.listen(3000);
module.exports = { app, hashPassword };
