const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const Chat = require('../models/Chat');
const auth = require('../middleware/auth');

const router = express.Router();

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

const systemPrompt =
  'You are a gentle meditation coach. Keep replies concise, calming, and actionable. Offer breath cues and short visualizations. Avoid medical advice.';

// Temporarily remove auth for testing - add back later
router.post('/', async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ message: 'Message required' });

  try {
    // For now, skip database history and just respond directly
    let reply = 'Take a slow inhale through the nose, pause, exhale softly. Picture light expanding with each breath.';

    if (genAI) {
      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const chat = model.startChat({
          history: [
            {
              role: 'user',
              parts: [{ text: systemPrompt }]
            },
            {
              role: 'model',
              parts: [{ text: 'I understand. I\'m here to guide you gently through meditation practices.' }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 120,
            temperature: 0.7
          }
        });

        const result = await chat.sendMessage(message);
        const response = await result.response;
        reply = response.text() || reply;
      } catch (geminiError) {
        console.error('Gemini API error:', geminiError.message);
        // Use fallback response if Gemini fails
        reply = `I'm here to help you meditate. ${reply}`;
      }
    }

    res.json({ reply });
  } catch (err) {
    console.error('Chat route error:', err);
    res.status(500).json({ message: 'Chat failed', error: err.message });
  }
});

module.exports = router;

