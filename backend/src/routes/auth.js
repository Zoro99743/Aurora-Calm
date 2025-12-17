const express = require('express');
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

const signToken = (user) =>
  jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'changeme', {
    expiresIn: '7d'
  });

router.post(
  '/signup',
  [
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('name').isLength({ min: 2 })
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password, name, theme = 'nature' } = req.body;
    try {
      const existing = await User.findOne({ email });
      if (existing) return res.status(409).json({ message: 'Email already registered' });
      const user = new User({ email, password, name, theme });
      await user.save();
      const token = signToken(user);
      res.json({ token, user: { id: user._id, email, name, theme } });
    } catch (err) {
      res.status(500).json({ message: 'Signup failed', error: err.message });
    }
  }
);

router.post(
  '/login',
  [body('email').isEmail(), body('password').exists()],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email, password } = req.body;
    try {
      const user = await User.findOne({ email });
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      const match = await user.comparePassword(password);
      if (!match) return res.status(401).json({ message: 'Invalid credentials' });
      const token = signToken(user);
      res.json({
        token,
        user: { id: user._id, email: user.email, name: user.name, theme: user.theme }
      });
    } catch (err) {
      res.status(500).json({ message: 'Login failed', error: err.message });
    }
  }
);

router.patch('/theme', auth, [body('theme').isIn(['nature', 'light', 'dark'])], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  try {
    req.user.theme = req.body.theme;
    await req.user.save();
    res.json({ theme: req.user.theme });
  } catch (err) {
    res.status(500).json({ message: 'Could not update theme', error: err.message });
  }
});

router.get('/me', auth, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      email: req.user.email,
      name: req.user.name,
      theme: req.user.theme
    }
  });
});

module.exports = router;

