const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');
const { loggerMiddleware } = require('./middleware/logger.middleware');
const { notFoundMiddleware, errorMiddleware } = require('./middleware/error.middleware');
const apiRoutes = require('./routes');

const app = express();

app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json());
app.use(loggerMiddleware);

app.use('/assets', express.static(path.join(__dirname, './assets')));

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'NEXTEL API server is running' });
});

app.get('/api', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'NEXTEL API',
      status: 'online',
    },
  });
});

app.use('/api', apiRoutes);

app.use(notFoundMiddleware);
app.use(errorMiddleware);
// here
module.exports = app;
