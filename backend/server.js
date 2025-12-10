const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

console.log('✅ Using Supabase for authentication (MongoDB not required)');
console.log('📋 Environment Configuration:');
console.log(`   - AUTH ENABLED: ${process.env.ENABLE_AUTH}`);
console.log(`   - JWT SECRET: ${process.env.JWT_SECRET_KEY ? '✓ Set' : '✗ Missing'}`);
console.log(`   - RATE LIMIT: ${process.env.RATE_LIMIT_PER_MINUTE} req/min`);

// Health check (MUST be before route imports in case of circular dependency issues)
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Trading Dashboard API is running',
        timestamp: new Date().toISOString(),
        port: process.env.PORT || 5000,
        auth_enabled: process.env.ENABLE_AUTH === 'True'
    });
});

// Routes - Load after health check
try {
    const authRoutes = require('./routes/authRoutes');
    const marketRoutes = require('./routes/marketRoutes');
    const toolsRoutes = require('./routes/toolsRoutes');
    const chatRoutes = require('./routes/chatRoutes');
    const analyticsRoutes = require('./routes/analyticsRoutes');

    app.use('/api/auth', authRoutes);
    app.use('/api/market', marketRoutes);
    app.use('/api/tools', toolsRoutes);
    app.use('/api/chat', chatRoutes);
    app.use('/api/analytics', analyticsRoutes);
    
    console.log('✅ All routes loaded successfully');
} catch (error) {
    console.error('❌ Error loading routes:', error.message);
}

// Error handling
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({ error: err.message });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Not Found', path: req.path });
});

// Server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
    console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📝 Health check: http://localhost:${PORT}/api/health\n`);
});

// Graceful shutdown
server.on('error', (error) => {
    console.error('❌ Server error:', error);
    process.exit(1);
});

process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('HTTP server closed');
        process.exit(0);
    });
});

