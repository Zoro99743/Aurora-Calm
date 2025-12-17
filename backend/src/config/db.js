// backend/src/config/db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error('MONGO_URI is not defined in .env');
    }

    // Connection options for better reliability
    const options = {
      serverSelectionTimeoutMS: 10000, // 10 seconds
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      retryWrites: true,
      w: 'majority'
    };

    const conn = await mongoose.connect(uri, options);
    console.log(
      `✅ MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
    );
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected. Attempting to reconnect...');
    });

    return conn;
  } catch (error) {
    console.error('❌ DB connection failed:', error.message);
    
    // Provide helpful error messages
    if (error.message.includes('authentication failed')) {
      console.error('\n💡 Authentication Error Solutions:');
      console.error('   1. Verify username/password in MongoDB Atlas → Database Access');
      console.error('   2. Reset the database user password if needed');
      console.error('   3. URL-encode special characters in password (@ = %40, # = %23, etc.)');
      console.error('   4. Check IP whitelist in Atlas → Network Access');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
      console.error('\n💡 Network Error Solutions:');
      console.error('   1. Check internet connection');
      console.error('   2. Verify cluster is running in MongoDB Atlas');
      console.error('   3. Check connection string format');
    }
    
    throw error;
  }
};

module.exports = connectDB;
