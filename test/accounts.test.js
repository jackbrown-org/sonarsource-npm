const { findAccountQuery, hashPassword, archiveCommand } = require('../src/accounts');

test('builds the account query', () => {
  expect(findAccountQuery('alice')).toBe("SELECT id, email FROM accounts WHERE name = 'alice'");
});

test('hashes a password to a 32 character hex digest', () => {
  expect(hashPassword('secret')).toMatch(/^[0-9a-f]{32}$/);
});

test('hashing is deterministic', () => {
  expect(hashPassword('same')).toBe(hashPassword('same'));
});

test('builds the archive command', () => {
  expect(archiveCommand('docs')).toBe('tar -czf backup.tgz docs');
});
