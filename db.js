// db.js — MongoDB connection (DRC Unified — aligned with DRC Loan)
'use strict';
const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI;

const CONNECT_OPTIONS = {
  serverSelectionTimeoutMS:  10_000,
  heartbeatFrequencyMS:      10_000,
  socketTimeoutMS:           45_000,
  maxPoolSize:               5,
  retryWrites:               true,
  retryReads:                true,
  bufferCommands:            true,
};

let shuttingDown = false;
const markShutdown = () => { shuttingDown = true; };

const connectDB = async () => {
  if (!MONGODB_URI) {
    console.error(
      '[DB] MONGODB_URI is missing from environment variables.\n' +
      '     Set it in .env (local) or Render → Environment (production).'
    );
    process.exit(1);
  }
  try {
    await mongoose.connect(MONGODB_URI, CONNECT_OPTIONS);
    console.log(`[DB] Connected to MongoDB — database: "${mongoose.connection.name}"`);
  } catch (err) {
    console.error('[DB] Initial connection failed:', err.message);
    console.error('[DB] Common causes: wrong password, IP not whitelisted, cluster paused, typo in URI.');
    process.exit(1);
  }
};

const closeDatabase = async () => {
  try {
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
  } catch (err) {
    console.error('❌ Error closing database connection:', err.message);
    throw err;
  }
};

// Lifecycle events
let firstConnect = true;
mongoose.connection.on('connected', () => {
  if (firstConnect) { firstConnect = false; return; }
  console.log(`[DB] Reconnected to MongoDB — database: "${mongoose.connection.name}"`);
});

mongoose.connection.on('disconnected', () => {
  if (shuttingDown) return;
  console.warn('[DB] Disconnected from MongoDB — reconnecting automatically...');
});

mongoose.connection.on('error', (err) => {
  console.error('[DB] Connection error (driver will retry):', err.message);
});

mongoose.connection.on('close', () => {
  console.log('[DB] Connection closed.');
});

// Keep-alive ping (Render can kill idle TCP sockets)
setInterval(async () => {
  if (mongoose.connection.readyState !== 1) return;
  try {
    await mongoose.connection.db.admin().ping();
  } catch (e) {
    console.warn('[DB] Keep-alive ping failed:', e.message);
  }
}, 30_000);

module.exports = { connectDB, closeDatabase, markShutdown };
