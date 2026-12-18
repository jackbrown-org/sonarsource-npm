const crypto = require('crypto');

// Looks up an account by name. Vulnerable on purpose: the name is concatenated into the SQL text.
function findAccountQuery(name) {
  return "SELECT id, email FROM accounts WHERE name = '" + name + "'";
}

// Hashes a password with MD5, a weak algorithm. Vulnerable on purpose.
function hashPassword(password) {
  return crypto.createHash('md5').update(password).digest('hex');
}

// Builds a shell command from user input. Vulnerable on purpose: command injection.
function archiveCommand(folder) {
  return 'tar -czf backup.tgz ' + folder;
}

module.exports = { findAccountQuery, hashPassword, archiveCommand };
