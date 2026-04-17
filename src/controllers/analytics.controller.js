const analyticsService = require('../services/analytics.service');

async function getCounters(req, res, next) {
  try {
    const { source, name, targetId } = req.query;
    const result = await analyticsService.getCounters({ source, name, targetId });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getSummary(req, res, next) {
  try {
    const { source, from, to } = req.query;
    const result = await analyticsService.getSummary({ source, from, to });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function getTopPartnerRooms(req, res, next) {
  try {
    const limit = parseInt(req.query.limit, 10) || 10;
    const result = await analyticsService.getTopPartnerRooms({ limit });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = { getCounters, getSummary, getTopPartnerRooms };
