const express = require('express');
// const mongoose = require('mongoose'); // Not directly used, imported via connectDB
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/auth');
const sessionRoutes = require('./src/routes/sessions');
const chatRoutes = require('./src/routes/chat');

const app = express();

// app.use(cors({ origin: '*', exposedHeaders: ['Authorization'] }));
app.use(cors());
app.use(express.json());

// Serve static audio files from public/audio directory
app.use('/audio', express.static(path.join(__dirname, 'public/audio')));
console.log('📁 Audio files directory:', path.join(__dirname, 'public/audio'));

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Meditation API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/chat', chatRoutes);

const PORT = process.env.PORT || 7000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      // eslint-disable-next-line no-console
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    // eslint-disable-next-line no-console
    console.error('DB connection failed', err);
    process.exit(1);
  });

