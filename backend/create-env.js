// Script to create .env file from env.example.env
const fs = require('fs');
const path = require('path');

const examplePath = path.join(__dirname, 'env.example.env');
const envPath = path.join(__dirname, '.env');

try {
  if (!fs.existsSync(examplePath)) {
    console.error('❌ env.example.env not found!');
    process.exit(1);
  }

  // Read example file
  let envContent = fs.readFileSync(examplePath, 'utf8');
  
  // URL encode password in MONGO_URI if needed
  const mongoUriMatch = envContent.match(/MONGO_URI=(.+)/);
  if (mongoUriMatch) {
    const uri = mongoUriMatch[1];
    // Extract password from connection string
    const passwordMatch = uri.match(/mongodb\+srv:\/\/[^:]+:([^@]+)@/);
    if (passwordMatch) {
      const password = passwordMatch[1];
      // Only encode if it contains special characters that aren't already encoded
      if (password && !password.includes('%')) {
        const encodedPassword = encodeURIComponent(password);
        const newUri = uri.replace(`:${password}@`, `:${encodedPassword}@`);
        envContent = envContent.replace(/MONGO_URI=.+/, `MONGO_URI=${newUri}`);
      }
    }
  }

  // Write .env file
  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('\n⚠️  IMPORTANT: Before running the server, ensure:');
  console.log('   1. MongoDB Atlas → Network Access → Add your IP (or Allow from Anywhere)');
  console.log('   2. MongoDB Atlas → Database Access → Verify user credentials');
  console.log('   3. Test connection with: node test-connection.js');
  console.log('\n📝 Your connection string is ready in backend/.env');
  
} catch (error) {
  console.error('❌ Error creating .env file:', error.message);
  process.exit(1);
}

