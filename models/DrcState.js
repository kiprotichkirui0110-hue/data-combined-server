'use strict';
const mongoose = require('mongoose');

const drcStateSchema = new mongoose.Schema({
  key:   { type: String, required: true, unique: true },
  value: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

module.exports = mongoose.model('DrcState', drcStateSchema);
