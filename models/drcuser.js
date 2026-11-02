'use strict';
const mongoose = require('mongoose');

const drcUserSchema = new mongoose.Schema({
  userId:    { type: String, required: true, unique: true },
  name:      { type: String, required: true },
  chatId:    { type: String, required: true },
  source:    { type: String, default: 'db' },
  expiresAt: { type: Date, default: null },
  warned:    { type: Boolean, default: false },
  paid:      { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('DrcUser', drcUserSchema);
