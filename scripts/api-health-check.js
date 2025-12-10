#!/usr/bin/env node

/**
 * API Health Check Script
 * Test all backend endpoints to ensure they're working correctly
 * 
 * Usage: node scripts/api-health-check.js
 */

const http = require('http');
const https = require('https');

const BASE_URL = 'http://localhost:5000/api';

// Colors for terminal output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function makeRequest(url, method = 'GET', data = null) {
  return new Promise((resolve, reject) => {
    try {
      const urlObj = new URL(url);
      const protocol = urlObj.protocol === 'https:' ? https : http;
      
      const options = {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
      };

      const request = protocol.request(url, options, (res) => {
        let responseData = '';

        res.on('data', (chunk) => {
          responseData += chunk;
        });

        res.on('end', () => {
          try {
            const parsed = JSON.parse(responseData);
            resolve({ status: res.statusCode, data: parsed });
          } catch (e) {
            resolve({ status: res.statusCode, data: responseData });
          }
        });
      });

      request.on('error', reject);

      if (data) {
        request.write(JSON.stringify(data));
      }

      request.end();
    } catch (err) {
      reject(err);
    }
  });
}

async function testEndpoint(name, url, method = 'GET', data = null) {
  try {
    log(`\n📌 Testing: ${name}`, 'blue');
    log(`   URL: ${url}`, 'blue');
    
    const response = await makeRequest(url, method, data);
    
    if (response.status === 200 || response.status === 201) {
      log(`   ✅ Status: ${response.status}`, 'green');
      log(`   Response: ${JSON.stringify(response.data).substring(0, 100)}...`, 'green');
      return true;
    } else {
      log(`   ⚠️  Status: ${response.status}`, 'yellow');
      log(`   Response: ${JSON.stringify(response.data).substring(0, 100)}...`, 'yellow');
      return false;
    }
  } catch (err) {
    log(`   ❌ Error: ${err.message}`, 'red');
    return false;
  }
}

async function runTests() {
  log('\n' + '='.repeat(60), 'blue');
  log('🔍 API HEALTH CHECK - Trading Dashboard Backend', 'blue');
  log('='.repeat(60) + '\n', 'blue');

  let passed = 0;
  let failed = 0;

  // Test 1: Health Check
  if (await testEndpoint('Health Check', `${BASE_URL}/health`)) {
    passed++;
  } else {
    failed++;
  }

  // Test 2: Market Data (AAPL, 5 min interval)
  if (await testEndpoint('Get Candles (AAPL)', `${BASE_URL}/market/candles?symbol=AAPL&interval=5`)) {
    passed++;
  } else {
    failed++;
  }

  // Test 3: Analytics Sentiment
  if (await testEndpoint('Analytics Sentiment', `${BASE_URL}/analytics/sentiment?symbols=AAPL`)) {
    passed++;
  } else {
    failed++;
  }

  // Test 4: Tools Scan
  if (await testEndpoint(
    'Tools Scan All',
    `${BASE_URL}/tools/scan_all`,
    'POST',
    {
      symbols: ['AAPL', 'MSFT', 'GOOGL'],
      scanTypes: ['technical', 'fundamental'],
    }
  )) {
    passed++;
  } else {
    failed++;
  }

  // Test 5: Tools Predict
  if (await testEndpoint(
    'Tools Predict',
    `${BASE_URL}/tools/predict`,
    'POST',
    {
      symbol: 'AAPL',
      horizon: 'day',
      riskMode: 'balanced',
    }
  )) {
    passed++;
  } else {
    failed++;
  }

  // Summary
  log('\n' + '='.repeat(60), 'blue');
  log(`📊 RESULTS: ${passed} passed, ${failed} failed`, failed === 0 ? 'green' : 'yellow');
  log('='.repeat(60) + '\n', 'blue');

  if (failed === 0) {
    log('🎉 All tests passed! Backend is working correctly.', 'green');
  } else {
    log('⚠️  Some tests failed. Please check the errors above.', 'yellow');
    log('\nCommon issues:', 'yellow');
    log('  1. Backend not running - Start with: npm start', 'yellow');
    log('  2. Wrong port - Check .env file for VITE_API_URL', 'yellow');
    log('  3. CORS issue - Check backend CORS configuration', 'yellow');
  }
}

// Run tests
runTests().catch((err) => {
  log(`❌ Fatal error: ${err.message}`, 'red');
  process.exit(1);
});
