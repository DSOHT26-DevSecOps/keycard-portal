const path = require('path');

// The .env file is in the project root, next to .env.example
require('dotenv').config({
  path: path.join(__dirname, '../../../.env'),
  quiet: true,
});

module.exports = {
  port: Number(process.env.PORT) || 3000,
};
