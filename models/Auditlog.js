const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  requestId: {
    type: String,
    required: true
  },
  userRequest: {
    type: String,
    required: true
  },
  toolUsed: {
    type: String,
    default: 'none'
  },
  dataAccessed: {
    type: String,
    default: 'none'
  },
  decision: {
    type: String,
    required: true
  },
  reasoning: {
    type: String,
    required: true
  },
  finalOutput: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['success', 'failed'],
    default: 'success'
  },
  executionTimeMs: {
    type: Number
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('AuditLog', auditLogSchema);