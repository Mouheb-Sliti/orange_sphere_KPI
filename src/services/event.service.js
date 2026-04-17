const Event = require('../models/Event');
const Counter = require('../models/Counter');
const { COUNTER_MAPPINGS, isValidEvent, getExpectedSource } = require('../events/definitions');

async function ingestEvent(payload) {
  const { eventName, source, userId, partnerId, targetType, targetId, metadata, occurredAt } = payload;

  if (!eventName || !source) {
    throw Object.assign(new Error('eventName and source are required'), { statusCode: 400 });
  }

  if (!isValidEvent(eventName)) {
    throw Object.assign(new Error(`Unknown event: ${eventName}`), { statusCode: 400 });
  }

  const expectedSource = getExpectedSource(eventName);
  if (expectedSource && expectedSource !== source) {
    throw Object.assign(
      new Error(`Event ${eventName} expects source '${expectedSource}', got '${source}'`),
      { statusCode: 400 }
    );
  }

  // Store raw event
  const event = await Event.create({
    eventName,
    source,
    userId: userId || null,
    partnerId: partnerId || null,
    targetType: targetType || null,
    targetId: targetId || null,
    metadata: metadata || {},
    occurredAt: occurredAt ? new Date(occurredAt) : new Date(),
  });

  // Auto-increment counters
  const mappings = COUNTER_MAPPINGS[eventName] || [];
  for (const mapping of mappings) {
    const counterTargetId = mapping.targetKey ? (payload[mapping.targetKey] || '_global') : '_global';
    await Counter.findOneAndUpdate(
      { name: mapping.name, source, targetId: counterTargetId },
      { $inc: { count: 1 }, $set: { lastIncrementedAt: new Date() } },
      { upsert: true }
    );
  }

  return { event };
}

async function ingestBatch(events) {
  if (!Array.isArray(events) || events.length === 0) {
    throw Object.assign(new Error('events must be a non-empty array'), { statusCode: 400 });
  }

  if (events.length > 100) {
    throw Object.assign(new Error('Batch size limit is 100 events'), { statusCode: 400 });
  }

  const results = [];
  for (const payload of events) {
    try {
      const result = await ingestEvent(payload);
      results.push({ success: true, eventId: result.event._id });
    } catch (err) {
      results.push({ success: false, error: err.message, eventName: payload.eventName });
    }
  }

  return {
    total: events.length,
    succeeded: results.filter((r) => r.success).length,
    failed: results.filter((r) => !r.success).length,
    results,
  };
}

module.exports = { ingestEvent, ingestBatch };
