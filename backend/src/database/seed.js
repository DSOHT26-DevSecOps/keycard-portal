const bcrypt = require('bcryptjs');
const { openDatabase, createTables } = require('./connection');
const { seedPassword } = require('../config/env');

if (!seedPassword) {
  console.error('Set SEED_PASSWORD in .env first');
  process.exit(1);
}

const db = openDatabase();
createTables(db);

const { count } = db.prepare('SELECT COUNT(*) AS count FROM users').get();

if (count > 0) {
  console.log('The database already has users, nothing was added');
} else {
  // Synthetic test data only, never real people
  const passwordHash = bcrypt.hashSync(seedPassword, 12);
  const addUser = db.prepare(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
  );
  const addRequest = db.prepare(
    'INSERT INTO access_requests (user_id, system_name, reason, duration_hours) VALUES (?, ?, ?, ?)'
  );

  const addTestData = db.transaction(() => {
    const developer = addUser.run('Test Developer', 'developer@example.com', passwordHash, 'developer');
    addUser.run('Test Admin', 'admin@example.com', passwordHash, 'admin');
    addRequest.run(developer.lastInsertRowid, 'test-server', 'Troubleshooting', 4);
    addRequest.run(developer.lastInsertRowid, 'test-database', 'Read logs', 2);
  });

  addTestData();
  console.log('Added 2 users and 2 access requests');
}

console.table(db.prepare('SELECT id, name, email, role FROM users').all());
console.table(
  db.prepare(`
    SELECT access_requests.id, users.name, system_name, duration_hours, status
    FROM access_requests
    JOIN users ON users.id = access_requests.user_id
  `).all()
);

db.close();
