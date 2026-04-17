const Counter = require('../models/Counter');
const Event = require('../models/Event');

async function getCounters({ source, name, targetId } = {}) {
  const filter = {};
  if (source) filter.source = source;
  if (name) filter.name = name;
  if (targetId) filter.targetId = targetId;

  const counters = await Counter.find(filter).sort({ name: 1, source: 1 }).lean();
  return { counters };
}

async function getSummary({ source, from, to } = {}) {
  const match = {};
  if (source) match.source = source;
  if (from || to) {
    match.occurredAt = {};
    if (from) match.occurredAt.$gte = new Date(from);
    if (to) match.occurredAt.$lte = new Date(to);
  }

  const pipeline = [
    { $match: match },
    {
      $group: {
        _id: { eventName: '$eventName', source: '$source' },
        count: { $sum: 1 },
        lastOccurred: { $max: '$occurredAt' },
      },
    },
    { $sort: { '_id.source': 1, '_id.eventName': 1 } },
  ];

  const results = await Event.aggregate(pipeline);

  const summary = results.map((r) => ({
    eventName: r._id.eventName,
    source: r._id.source,
    count: r.count,
    lastOccurred: r.lastOccurred,
  }));

  return { summary };
}

async function getTopPartnerRooms({ limit = 10 } = {}) {
  const pipeline = [
    { $match: { name: { $in: ['room_visit', 'partner_room_visit'] } } },
    { $sort: { count: -1 } },
    { $limit: limit },
  ];

  const results = await Counter.aggregate(pipeline);
  return { topRooms: results };
}

module.exports = { getCounters, getSummary, getTopPartnerRooms };
