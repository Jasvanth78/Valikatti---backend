const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { MongoClient } = require('mongodb');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

let db;
const client = new MongoClient(process.env.DATABASE_URL, {
    family: 4,
    serverSelectionTimeoutMS: 5000,
});

async function connectDB() {
    try {
        console.log('Connecting to MongoDB...');
        await client.connect();
        const dbName = process.env.DATABASE_URL.split('/').pop().split('?')[0] || 'test';
        db = client.db(dbName);
        console.log(`✅ Connected to MongoDB: ${dbName}`);
    } catch (err) {
        console.error('❌ Failed to connect to MongoDB');
        console.error('Possible Causes:');
        console.error('1. Your IP is not allowlisted in MongoDB Atlas (Network Access).');
        console.error('2. You are behind a Firewall/VPN that blocks port 27017 or TLS.');
        console.error('Full Error:', err.message);
        // Don't exit immediately, let the server start so user can see logs
    }
}

connectDB();

const getDB = () => db;

module.exports = { app, getDB };

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));
app.use(express.json());

// Disable caching for API responses
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    next();
});

// Load services (like cron)
require('./src/services/notificationService');

// Routes
console.log('Registering routes...');
app.use('/api/auth', require('./src/routes/authRoutes'));
app.use('/api/calendar', require('./src/routes/calendarRoutes'));
app.use('/api/ai', require('./src/routes/aiRoutes'));
app.use('/api/admin', require('./src/routes/adminRoutes'));
app.use('/api/match', require('./src/routes/matchingRoutes'));
app.use('/api/content', require('./src/routes/contentRoutes'));
app.use('/api/news', require('./src/routes/newsRoutes')); // News Routes
console.log('Routes registered.');

app.get('/', (req, res) => {
    res.send('AI Tamil Astrology API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
