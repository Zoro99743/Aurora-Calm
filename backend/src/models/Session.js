const mongoose = require('mongoose');

const SessionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    durationMinutes: { type: Number, default: 10 },
    audioUrl: { type: String, required: true },
    theme: { type: String, enum: ['nature', 'light', 'dark'], default: 'nature' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Session', SessionSchema);

