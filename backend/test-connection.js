// Quick MongoDB connection test
require('dotenv').config();
const mongoose = require('mongoose');

const testConnection = async () => {
  try {
    console.log('Testing MongoDB connection...');
    console.log('MONGO_URI:', process.env.MONGO_URI ? process.env.MONGO_URI.replace(/:[^:@]+@/, ':****@') : 'NOT SET');
    
    if (!process.env.MONGO_URI) {
      console.error('❌ MONGO_URI is not set in .env file');
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000
    });
    
    console.log('✅ MongoDB connected successfully!');
    console.log(`   Host: ${conn.connection.host}`);
    console.log(`   Database: ${conn.connection.name}`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    
    if (error.message.includes('authentication failed')) {
      console.log('\n💡 Authentication Error - Try these fixes:');
      console.log('   1. Check username/password in MongoDB Atlas → Database Access');
      console.log('   2. URL-encode special characters in password (@ = %40, # = %23, etc.)');
      console.log('   3. Reset the database user password in Atlas');
      console.log('   4. Verify IP is whitelisted in Atlas → Network Access');
    } else if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
      console.log('\n💡 Network Error - Check:');
      console.log('   1. Internet connection');
      console.log('   2. MongoDB Atlas cluster is running');
      console.log('   3. Connection string is correct');
    }
    
    process.exit(1);
  }
};

testConnection();

