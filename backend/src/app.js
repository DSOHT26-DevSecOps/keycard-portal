const express = require('express');
const healthRoutes = require('./routes/healthRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(express.json());

app.use('/api/health', healthRoutes);

// These must be last
app.use(notFound);
app.use(errorHandler);

module.exports = app;
