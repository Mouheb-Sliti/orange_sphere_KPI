const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema(
  {
    // Composite key: what we're counting
    name: { type: String, required: true },         // e.g. 'room_visit', 'video_watch', 'session_start'
    source: { type: String, required: true, enum: ['metaverse', 'partners'] },
    targetId: { type: String, default: '_global' }, // partner ID, showroom ID, or '_global'

    // Rolling counters
    count: { type: Number, default: 0 },
    lastIncrementedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

counterSchema.index({ name: 1, source: 1, targetId: 1 }, { unique: true });

module.exports = mongoose.model('Counter', counterSchema);
