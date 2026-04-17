const express = require('express');
const eventController = require('../controllers/event.controller');

const router = express.Router();

// POST /events — ingest a single event
router.post('/', eventController.ingestEvent);

// POST /events/batch — ingest multiple events at once (max 100)
router.post('/batch', eventController.ingestBatch);

module.exports = router;
