const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { EVENT_DEFINITIONS } = require('./events/definitions');

const eventsRouter = require('./routes/events');
const analyticsRouter = require('./routes/analytics');

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'kpi-monitor' });
});

// List supported event types
app.get('/events/definitions', (_req, res) => {
  res.json({ events: EVENT_DEFINITIONS });
});

// Routes
app.use('/events', eventsRouter);
app.use('/analytics', analyticsRouter);

// 404
app.use((_req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
