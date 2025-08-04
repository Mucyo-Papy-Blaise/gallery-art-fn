#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🎨 Art Gallery - Quick Start Setup\n');

// Colors for console output
const colors = {
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  console.log(`\n${colors.bold}${step}${colors.reset}: ${message}`);
}

function logSuccess(message) {
  console.log(`${colors.green}✅ ${message}${colors.reset}`);
}

function logError(message) {
  console.log(`${colors.red}❌ ${message}${colors.reset}`);
}

function logInfo(message) {
  console.log(`${colors.blue}ℹ️  ${message}${colors.reset}`);
}

function logWarning(message) {
  console.log(`${colors.yellow}⚠️  ${message}${colors.reset}`);
}

// Check if we're in the right directory
const currentDir = process.cwd();
const isFrontendDir = fs.existsSync(path.join(currentDir, 'package.json')) && 
                     fs.existsSync(path.join(currentDir, 'app'));

if (!isFrontendDir) {
  logError('Please run this script from the art-gallery-website directory');
  process.exit(1);
}

async function runSetup() {
  try {
    logStep('1', 'Setting up environment variables...');
    
    // Create .env.local if it doesn't exist
    const envPath = path.join(currentDir, '.env.local');
    if (!fs.existsSync(envPath)) {
      const envContent = `# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# Frontend Configuration
NEXT_PUBLIC_APP_NAME=Art Gallery
NEXT_PUBLIC_APP_DESCRIPTION=Discover and collect beautiful artworks
`;
      fs.writeFileSync(envPath, envContent);
      logSuccess('Environment file created');
    } else {
      logInfo('Environment file already exists');
    }

    logStep('2', 'Installing frontend dependencies...');
    try {
      execSync('npm install', { stdio: 'inherit' });
      logSuccess('Frontend dependencies installed');
    } catch (error) {
      logError('Failed to install frontend dependencies');
      logInfo('Please run: npm install');
    }

    logStep('3', 'Checking backend setup...');
    const backendPath = path.join(currentDir, '..', 'NJtalents');
    
    if (!fs.existsSync(backendPath)) {
      logError('Backend directory not found. Please ensure NJtalents is in the parent directory.');
      logInfo('Expected structure:');
      logInfo('  art/');
      logInfo('  ├── art-gallery-website/ (current directory)');
      logInfo('  └── NJtalents/ (backend)');
      return;
    }

    logStep('4', 'Installing backend dependencies...');
    try {
      execSync('npm install', { cwd: backendPath, stdio: 'inherit' });
      logSuccess('Backend dependencies installed');
    } catch (error) {
      logError('Failed to install backend dependencies');
      logInfo('Please run: cd ../NJtalents && npm install');
    }

    logStep('5', 'Setting up database...');
    logInfo('Please ensure MongoDB is running on your system');
    logInfo('If not installed, download from: https://www.mongodb.com/try/download/community');

    logStep('6', 'Seeding database with real data...');
    try {
      execSync('npm run seed-data', { cwd: backendPath, stdio: 'inherit' });
      logSuccess('Database seeded with real data');
    } catch (error) {
      logError('Failed to seed database');
      logInfo('Please run: cd ../NJtalents && npm run seed-data');
    }

    logStep('7', 'Testing API connectivity...');
    try {
      execSync('npm run test-api', { stdio: 'inherit' });
      logSuccess('API connectivity test passed');
    } catch (error) {
      logWarning('API connectivity test failed - backend may not be running');
    }

    // Final instructions
    console.log('\n' + '='.repeat(60));
    log('🎉 Setup Complete!', 'green');
    console.log('='.repeat(60));

    log('\n📋 Next Steps:', 'bold');
    log('1. Start the backend server:');
    log('   cd ../NJtalents && npm run dev');
    
    log('\n2. Start the frontend:');
    log('   npm run dev');
    
    log('\n3. Access the application:');
    log('   Frontend: http://localhost:3000');
    log('   Backend API: http://localhost:5000/api');
    log('   API Docs: http://localhost:5000/api-docs');

    log('\n🔑 Login Credentials:', 'bold');
    log('Admin: admin@artgallery.com / admin123');
    log('Artist: mucyo@artgallery.com / artist123');
    log('Buyer: collector@artgallery.com / buyer123');

    log('\n📚 Documentation:', 'bold');
    log('• REAL_DATA_SETUP.md - Complete setup guide');
    log('• INTEGRATION_GUIDE.md - Technical documentation');
    log('• INTEGRATION_SUMMARY.md - Feature overview');

    log('\n🛠️  Admin Features:', 'bold');
    log('• Add artworks: http://localhost:3000/admin/artworks/add');
    log('• View dashboard: http://localhost:3000/admin/dashboard');
    log('• Manage artists: http://localhost:3000/admin/artists');

    log('\n🎨 Real Data Features:', 'bold');
    log('• 10 pre-loaded artworks with detailed information');
    log('• 5 artist profiles with bios and specialties');
    log('• Advanced search and filtering');
    log('• Cart and wishlist functionality');
    log('• Role-based access control');

    log('\n💡 Tips:', 'bold');
    log('• Use the admin panel to add real artwork images');
    log('• Customize artist profiles and artwork details');
    log('• Test all user roles (admin, artist, buyer)');
    log('• Check the API documentation for advanced features');

    console.log('\n' + '='.repeat(60));
    log('Happy creating! 🎨', 'green');
    console.log('='.repeat(60));

  } catch (error) {
    logError('Setup failed: ' + error.message);
    process.exit(1);
  }
}

// Run the setup
runSetup(); 