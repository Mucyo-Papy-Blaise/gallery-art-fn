const fs = require('fs');
const path = require('path');

// Create .env.local file with default configuration
const envContent = `# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Frontend Configuration
NEXT_PUBLIC_APP_NAME=Art Gallery
NEXT_PUBLIC_APP_DESCRIPTION=Discover and collect beautiful artworks
`;

const envPath = path.join(__dirname, '.env.local');

try {
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Environment file created successfully!');
  console.log('📝 Please update the API URL in .env.local if your backend runs on a different port');
} catch (error) {
  console.error('❌ Failed to create environment file:', error.message);
}

console.log('\n🚀 Next steps:');
console.log('1. Start the backend server: cd ../NJtalents && npm run dev');
console.log('2. Start the frontend: npm run dev');
console.log('3. Create an admin user: cd ../NJtalents && npm run create-admin');
console.log('4. Access the application at http://localhost:3000'); 