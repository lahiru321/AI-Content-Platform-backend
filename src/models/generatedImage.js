const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const GeneratedImageSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    user_id: { type: String, required: true, index: true },
    project_id: { type: String, index: true, default: null },
    prompt: { type: String },
    url: { type: String },
    width: { type: Number },
    height: { type: Number },
    metadata: { type: Object },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

module.exports = mongoose.model('GeneratedImage', GeneratedImageSchema, 'images');
