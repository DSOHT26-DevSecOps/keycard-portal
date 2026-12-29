const path = require('path');

const projectRoot = path.join(__dirname, '../../..');

// The .env file is in the project root, next to .env.example
require('dotenv').config({
  path: path.join(projectRoot, '.env'),
  quiet: true,
});

module.exports = {
  port: Number(process.env.PORT) || 3000,
  // A relative DB_PATH is counted from the project root
  dbPath: path.resolve(projectRoot, process.env.DB_PATH || './database/access_portal.db'),
  seedPassword: process.env.SEED_PASSWORD,
};
