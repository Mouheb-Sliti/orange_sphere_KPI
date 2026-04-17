const eventService = require('../services/event.service');

async function ingestEvent(req, res, next) {
  try {
    const result = await eventService.ingestEvent(req.body);
    res.status(201).json(result);
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    next(err);
  }
}

async function ingestBatch(req, res, next) {
  try {
    const result = await eventService.ingestBatch(req.body.events);
    res.status(201).json(result);
  } catch (err) {
    if (err.statusCode) {
      return res.status(err.statusCode).json({ error: err.message });
    }
    next(err);
  }
}

module.exports = { ingestEvent, ingestBatch };
