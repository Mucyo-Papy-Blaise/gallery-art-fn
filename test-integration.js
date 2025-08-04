const fetch = require('node-fetch');

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing API Integration...\n');

  const tests = [
    {
      name: 'Health Check',
      endpoint: '/health',
      method: 'GET',
      expectedStatus: 200
    },
    {
      name: 'Get Artworks',
      endpoint: '/art',
      method: 'GET',
      expectedStatus: 200
    },
    {
      name: 'Get Artists',
      endpoint: '/public/artists',
      method: 'GET',
      expectedStatus: 200
    }
  ];

  let passed = 0;
  let failed = 0;

  for (const test of tests) {
    try {
      console.log(`Testing: ${test.name}`);
      const response = await fetch(`${API_BASE_URL}${test.endpoint}`, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.status === test.expectedStatus) {
        console.log(`✅ ${test.name} - PASSED`);
        passed++;
      } else {
        console.log(`❌ ${test.name} - FAILED (Status: ${response.status})`);
        failed++;
      }
    } catch (error) {
      console.log(`❌ ${test.name} - FAILED (Error: ${error.message})`);
      failed++;
    }
  }

  console.log('\n📊 Test Results:');
  console.log(`✅ Passed: ${passed}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);

  if (failed === 0) {
    console.log('\n🎉 All tests passed! API integration is working correctly.');
  } else {
    console.log('\n⚠️  Some tests failed. Please check your backend server and configuration.');
  }
}

// Run the test
testAPI().catch(console.error); 