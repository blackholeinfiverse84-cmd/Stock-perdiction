// Simple test script to verify frontend can connect to backend
const axios = require('axios');

async function testConnection() {
  try {
    console.log('Testing connection to backend...');
    
    // Test health endpoint
    const healthResponse = await axios.get('http://localhost:5000/api/health');
    console.log('✅ Health check:', healthResponse.data);
    
    // Test market data endpoint
    const marketResponse = await axios.get('http://localhost:5000/api/market/candles?symbol=AAPL&interval=5');
    console.log('✅ Market data endpoint working, received', marketResponse.data.candles.length, 'candles');
    
    console.log('🎉 All connections working properly!');
  } catch (error) {
    console.error('❌ Connection test failed:', error.message);
  }
}

testConnection();