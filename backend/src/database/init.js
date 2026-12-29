const { openDatabase, createTables } = require('./connection');

const db = openDatabase();
createTables(db);
db.close();

console.log('Database is ready');
