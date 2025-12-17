// Helper script to setup MongoDB connection string
const readline = require('readline');
const fs = require('fs');
const path = require('path');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function urlEncode(str) {
  return encodeURIComponent(str);
}

async function main() {
  console.log('\n🔧 MongoDB Atlas Connection Setup\n');
  console.log('You can find this info in MongoDB Atlas:');
  console.log('  - Clusters → Connect → Connect your application\n');
  
  const username = await question('Enter your MongoDB username: ');
  const password = await question('Enter your MongoDB password: ');
  const cluster = await question('Enter your cluster URL (e.g., cluster0.xxxxx.mongodb.net): ');
  const dbName = await question('Enter database name (default: meditation_app): ') || 'meditation_app';
  
  // URL encode the password
  const encodedPassword = urlEncode(password);
  
  // Build connection string
  const mongoUri = `mongodb+srv://${username}:${encodedPassword}@${cluster}/${dbName}?retryWrites=true&w=majority`;
  
  console.log('\n📋 Generated Connection String:');
  console.log(mongoUri.replace(/:[^:@]+@/, ':****@'));
  
  const confirm = await question('\n✅ Save this to .env file? (y/n): ');
  
  if (confirm.toLowerCase() === 'y') {
    const envPath = path.join(__dirname, '.env');
    let envContent = '';
    
    // Read existing .env if it exists
    if (fs.existsSync(envPath)) {
      envContent = fs.readFileSync(envPath, 'utf8');
    }
    
    // Update or add MONGO_URI
    if (envContent.includes('MONGO_URI=')) {
      envContent = envContent.replace(/MONGO_URI=.*/g, `MONGO_URI=${mongoUri}`);
    } else {
      envContent += `\nMONGO_URI=${mongoUri}\n`;
    }
    
    // Ensure other required vars exist
    if (!envContent.includes('JWT_SECRET=')) {
      envContent += 'JWT_SECRET=supersecret\n';
    }
    if (!envContent.includes('PORT=')) {
      envContent += 'PORT=4000\n';
    }
    if (!envContent.includes('GEMINI_API_KEY=')) {
      envContent += 'GEMINI_API_KEY=your-gemini-key-here\n';
    }
    
    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ .env file updated!');
    console.log('\n⚠️  Important: Make sure your IP is whitelisted in Atlas:');
    console.log('   Network Access → Add IP Address → Allow Access from Anywhere (for dev)');
  } else {
    console.log('\n📝 Connection string (add to .env manually):');
    console.log(`MONGO_URI=${mongoUri}`);
  }
  
  rl.close();
}

main().catch(console.error);

