const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const CONTENT_TYPES = ['blog', 'script', 'tweet', 'note', 'other'];

// Use _id = user_id for 1:1 mapping per request
const UserSettingsSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    default_content_type: { type: String, enum: CONTENT_TYPES, default: 'other' },
    provider_api_key_encrypted: { type: String },
    preferences: { type: Object },
  },
  { timestamps: { createdAt: false, updatedAt: 'updated_at' } }
);

module.exports = mongoose.model('UserSettings', UserSettingsSchema, 'user_settings');
