const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    user_id: { type: String, index: true },
    event_type: { type: String },
    detail: { type: Object },
    ip_address: { type: String },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: false } }
);

module.exports = mongoose.model('AuditLog', AuditLogSchema, 'audit_logs');
