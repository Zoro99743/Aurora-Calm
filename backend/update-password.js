// Script to update MongoDB password in .env file
const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function updatePassword() {
  console.log('\n🔐 Update MongoDB Password in .env\n');
  console.log('Before running this script:');
  console.log('  1. Go to MongoDB Atlas → Database Access');
  console.log('  2. Find user: bnsanjayxrmhs_db_user');
  console.log('  3. Click Edit → Edit Password');
  console.log('  4. Set a new password and copy it\n');

  const newPassword = await question('Enter your NEW MongoDB password: ');
  
  if (!newPassword || newPassword.trim() === '') {
    console.log('❌ Password cannot be empty!');
    rl.close();
    process.exit(1);
  }

  const envPath = path.join(__dirname, '.env');
  
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env file not found! Run: node create-env.js');
    rl.close();
    process.exit(1);
  }

  try {
    let envContent = fs.readFileSync(envPath, 'utf8');
    
    // URL encode the password (handles special characters)
    const encodedPassword = encodeURIComponent(newPassword.trim());
    
    // Update MONGO_URI - match the pattern and replace password
    const uriPattern = /(MONGO_URI=mongodb\+srv:\/\/bnsanjayxrmhs_db_user:)([^@]+)(@cluster0\.rgame2t\.mongodb\.net\/meditation_app[^\n]*)/;
    
    if (uriPattern.test(envContent)) {
      envContent = envContent.replace(uriPattern, `$1${encodedPassword}$3`);
      fs.writeFileSync(envPath, envContent);
      console.log('\n✅ Password updated in .env file!');
      console.log('\n⚠️  IMPORTANT: Make sure you also:');
      console.log('   1. Whitelisted your IP in Atlas → Network Access');
      console.log('   2. The password matches what you set in Atlas');
      console.log('\n🧪 Test connection: node verify-setup.js');
    } else {
      console.log('❌ Could not find MONGO_URI pattern in .env');
      console.log('   Please update manually or check the connection string format');
    }
  } catch (error) {
    console.error('❌ Error updating .env:', error.message);
    process.exit(1);
  }

  rl.close();
}

updatePassword().catch(console.error);

