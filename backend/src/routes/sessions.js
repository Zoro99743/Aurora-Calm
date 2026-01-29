const express = require('express');
const Session = require('../models/Session');
const auth = require('../middleware/auth');

const router = express.Router();

const defaultSessions = [
  {
    title: 'Morning Grounding',
    description: 'Wake gently with breath awareness and nature ambience.',
    durationMinutes: 10,
    audioUrl:
      'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3',
    theme: 'nature'
  },
  {
    title: 'Focus Boost',
    description: 'Light binaural beats to anchor attention during work.',
    durationMinutes: 15,
    audioUrl:
      'https://cdn.pixabay.com/audio/2021/08/04/audio_7f5137c4a9.mp3',
    theme: 'dark'
  },
  {
    title: 'Evening Unwind',
    description: 'Gentle pads and ocean waves for calm sleep prep.',
    durationMinutes: 12,
    audioUrl:
      'https://cdn.pixabay.com/audio/2022/08/21/audio_1a8d3f0ad7.mp3',
    theme: 'light'
  }
];

const ensureSeeded = async () => {
  const count = await Session.countDocuments();
  if (count === 0) {
    await Session.insertMany(defaultSessions);
  }
};

router.get('/', auth, async (req, res) => {
  try {
    await ensureSeeded();
    const sessions = await Session.find().sort({ createdAt: -1 });
    res.json({ sessions });
  } catch (err) {
    res.status(500).json({ message: 'Could not load sessions', error: err.message });
  }
});

module.exports = router;

