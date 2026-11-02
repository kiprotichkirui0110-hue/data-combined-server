// db.js — MongoDB connection (DRC Unified)
'use strict';
const mongoose = require('mongoose');
require('dotenv').config();

let shuttingDown = false;
const markShutdown = () => { shuttingDown = true; };

const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('[ERROR] MONGODB_URI not set — database disabled');
    return;
  }
  try {
    await mongoose.connect(uri);
    console.log(`[INFO]  ${new Date().toISOString()} - MongoDB connected`);
  } catch (e) {
    console.error(`[ERROR] ${new Date().toISOString()} - MongoDB:`, e.message);
  }
};

module.exports = { connectDB, markShutdown };
