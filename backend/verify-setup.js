// Comprehensive setup verification script
require('dotenv').config();
const mongoose = require('mongoose');

async function verifySetup() {
  console.log('\n🔍 Verifying Meditation App Setup...\n');
  
  const checks = {
    envFile: false,
    mongoUri: false,
    jwtSecret: false,
    port: false,
    geminiKey: false,
    mongoConnection: false
  };

  // Check .env file exists
  try {
    require('fs').readFileSync('.env', 'utf8');
    checks.envFile = true;
    console.log('✅ .env file exists');
  } catch (e) {
    console.log('❌ .env file not found');
    console.log('   Run: node create-env.js');
    return;
  }

  // Check required environment variables
  if (process.env.MONGO_URI) {
    checks.mongoUri = true;
    const maskedUri = process.env.MONGO_URI.replace(/:[^:@]+@/, ':****@');
    console.log(`✅ MONGO_URI is set: ${maskedUri}`);
  } else {
    console.log('❌ MONGO_URI not set in .env');
  }

  if (process.env.JWT_SECRET) {
    checks.jwtSecret = true;
    console.log('✅ JWT_SECRET is set');
  } else {
    console.log('⚠️  JWT_SECRET not set (using default)');
  }

  if (process.env.PORT) {
    checks.port = true;
    console.log(`✅ PORT is set: ${process.env.PORT}`);
  } else {
    console.log('⚠️  PORT not set (using default: 4000)');
  }

  if (process.env.GEMINI_API_KEY) {
    checks.geminiKey = true;
    console.log('✅ GEMINI_API_KEY is set');
  } else {
    console.log('⚠️  GEMINI_API_KEY not set (chatbot will use fallback)');
  }

  // Test MongoDB connection
  if (checks.mongoUri) {
    console.log('\n🔌 Testing MongoDB connection...');
    try {
      const options = {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 10000
      };
      
      await mongoose.connect(process.env.MONGO_URI, options);
      const conn = mongoose.connection;
      console.log(`✅ MongoDB connected successfully!`);
      console.log(`   Host: ${conn.host}`);
      console.log(`   Database: ${conn.name}`);
      checks.mongoConnection = true;
      
      await mongoose.disconnect();
    } catch (error) {
      console.log('❌ MongoDB connection failed');
      console.log(`   Error: ${error.message}`);
      
      if (error.message.includes('authentication failed')) {
        console.log('\n💡 Fix authentication:');
        console.log('   1. Go to MongoDB Atlas → Database Access');
        console.log('   2. Reset password for your database user');
        console.log('   3. Update MONGO_URI in .env with new password');
        console.log('   4. URL-encode special characters if needed');
      } else if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
        console.log('\n💡 Fix network access:');
        console.log('   1. Go to MongoDB Atlas → Network Access');
        console.log('   2. Click "Add IP Address"');
        console.log('   3. Select "Allow Access from Anywhere" (for dev)');
      }
    }
  }

  // Summary
  console.log('\n📊 Setup Summary:');
  console.log(`   Environment file: ${checks.envFile ? '✅' : '❌'}`);
  console.log(`   MongoDB URI: ${checks.mongoUri ? '✅' : '❌'}`);
  console.log(`   JWT Secret: ${checks.jwtSecret ? '✅' : '⚠️'}`);
  console.log(`   Port: ${checks.port ? '✅' : '⚠️'}`);
  console.log(`   Gemini API Key: ${checks.geminiKey ? '✅' : '⚠️'}`);
  console.log(`   MongoDB Connection: ${checks.mongoConnection ? '✅' : '❌'}`);

  if (checks.mongoConnection && checks.mongoUri) {
    console.log('\n🎉 Setup complete! You can now run: npm run dev');
  } else {
    console.log('\n⚠️  Please fix the issues above before starting the server.');
    console.log('   See SETUP.md for detailed instructions.');
  }
  
  process.exit(checks.mongoConnection ? 0 : 1);
}

verifySetup().catch(console.error);

