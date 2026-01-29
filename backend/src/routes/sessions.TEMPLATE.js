// TEMPLATE: Update this file with your own audio files
// 
// Your audio files should be in: backend/public/audio/
// Your IP address is: 10.35.177.22
// 
// Audio URL format: http://10.35.177.22:8000/audio/YOUR_FILENAME.mp3

const express = require('express');
const Session = require('../models/Session');
const auth = require('../middleware/auth');

const router = express.Router();

// ============================================
// CUSTOMIZE YOUR SESSIONS HERE
// ============================================

const defaultSessions = [
    {
        title: 'Morning Meditation',
        description: 'Start your day with calm and focus',
        durationMinutes: 10,
        // REPLACE 'your-morning-audio.mp3' with your actual filename
        audioUrl: 'http://10.35.177.22:8000/audio/your-morning-audio.mp3',
        theme: 'nature'
    },
    {
        title: 'Midday Break',
        description: 'Quick refresh during your day',
        durationMinutes: 5,
        // REPLACE 'your-midday-audio.mp3' with your actual filename
        audioUrl: 'http://10.35.177.22:8000/audio/your-midday-audio.mp3',
        theme: 'calm'
    },
    {
        title: 'Evening Relaxation',
        description: 'Unwind after a long day',
        durationMinutes: 15,
        // REPLACE 'your-evening-audio.mp3' with your actual filename
        audioUrl: 'http://10.35.177.22:8000/audio/your-evening-audio.mp3',
        theme: 'calm'
    },
    {
        title: 'Deep Sleep',
        description: 'Prepare for restful sleep',
        durationMinutes: 20,
        // REPLACE 'your-sleep-audio.mp3' with your actual filename
        audioUrl: 'http://10.35.177.22:8000/audio/your-sleep-audio.mp3',
        theme: 'sleep'
    }
];

// ============================================
// OR USE THESE FREE ONLINE URLS (No files needed!)
// ============================================

// Uncomment these to use free online audio instead:

/*
const defaultSessions = [
  {
    title: 'Morning Grounding',
    description: 'Wake gently with breath awareness and nature ambience.',
    durationMinutes: 10,
    audioUrl: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8172b9b31f.mp3',
    theme: 'nature'
  },
  {
    title: 'Focus Boost',
    description: 'Light binaural beats to anchor attention during work.',
    durationMinutes: 15,
    audioUrl: 'https://cdn.pixabay.com/audio/2021/08/04/audio_7f5137c4a9.mp3',
    theme: 'dark'
  },
  {
    title: 'Evening Unwind',
    description: 'Gentle pads and ocean waves for calm sleep prep.',
    durationMinutes: 12,
    audioUrl: 'https://cdn.pixabay.com/audio/2022/08/21/audio_1a8d3f0ad7.mp3',
    theme: 'light'
  }
];
*/

// ============================================
// DON'T CHANGE BELOW THIS LINE
// ============================================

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
