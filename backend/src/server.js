const app = require('./app');
const { port } = require('./config/env');

app.listen(port, (error) => {
  if (error) {
    console.error('Could not start server:', error.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${port}`);
});
