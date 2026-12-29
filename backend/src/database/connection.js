const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');
const { dbPath } = require('../config/env');

function openDatabase(file = dbPath) {
  if (file !== ':memory:') {
    fs.mkdirSync(path.dirname(file), { recursive: true });
  }

  const db = new Database(file);
  // Make sure SQLite checks the relations between tables
  db.pragma('foreign_keys = ON');
  return db;
}

function createTables(db) {
  const schema = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  db.exec(schema);
}

module.exports = { openDatabase, createTables };
