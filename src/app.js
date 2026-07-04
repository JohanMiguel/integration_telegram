const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/health.routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', healthRoutes);

app.use(errorHandler);

module.exports = app;
