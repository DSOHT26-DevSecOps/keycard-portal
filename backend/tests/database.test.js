const { test, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert');
const { openDatabase, createTables } = require('../src/database/connection');

let db;

// Every test gets its own empty database in memory
beforeEach(() => {
  db = openDatabase(':memory:');
  createTables(db);
});

afterEach(() => db.close());

function addUser() {
  return db
    .prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)')
    .run('Test', 'test@example.com', 'not-a-real-hash').lastInsertRowid;
}

function addRequest(userId, reviewedBy = null) {
  return db
    .prepare(
      'INSERT INTO access_requests (user_id, system_name, reason, duration_hours, reviewed_by) VALUES (?, ?, ?, ?, ?)'
    )
    .run(userId, 'test-server', 'Testing', 1, reviewedBy).lastInsertRowid;
}

test('a request can be added and read back', () => {
  const userId = addUser();
  const id = addRequest(userId);
  const row = db.prepare('SELECT * FROM access_requests WHERE id = ?').get(id);

  assert.strictEqual(row.user_id, userId);
  assert.strictEqual(row.status, 'Pending');
});

test('a request for a user that does not exist is stopped', () => {
  assert.throws(() => addRequest(999), /FOREIGN KEY/);
});

test('a reviewer that does not exist is stopped', () => {
  const userId = addUser();
  assert.throws(() => addRequest(userId, 999), /FOREIGN KEY/);
});
