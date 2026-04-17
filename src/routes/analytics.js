const express = require('express');
const analyticsController = require('../controllers/analytics.controller');

const router = express.Router();

// GET /analytics/counters — query counters (filter by source, name, targetId)
router.get('/counters', analyticsController.getCounters);

// GET /analytics/summary — event counts grouped by eventName + source (supports from/to/source filters)
router.get('/summary', analyticsController.getSummary);

// GET /analytics/top-rooms — top partner rooms by visit count
router.get('/top-rooms', analyticsController.getTopPartnerRooms);

module.exports = router;
