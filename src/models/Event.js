const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    // Event classification
    eventName: { type: String, required: true, index: true },
    source: { type: String, required: true, enum: ['metaverse', 'partners'], index: true },

    // Actor
    userId: { type: String, default: null, index: true },
    partnerId: { type: String, default: null, index: true },

    // Target
    targetType: { type: String, default: null },   // 'showroom', 'media', 'offer', 'session'
    targetId: { type: String, default: null },

    // Flexible payload for event-specific data
    metadata: { type: Object, default: {} },

    // Timestamp (client-provided or server-generated)
    occurredAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

eventSchema.index({ eventName: 1, occurredAt: -1 });
eventSchema.index({ source: 1, occurredAt: -1 });

module.exports = mongoose.model('Event', eventSchema);
