const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const PROJECT_TYPES = ['blog', 'script', 'tweet', 'note', 'other'];

const ProjectSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    user_id: { type: String, required: true, index: true },
    title: { type: String, required: true },
    type: { type: String, enum: PROJECT_TYPES, default: 'other' },
    preview: { type: String },
    content: { type: String },
    ai_output: { type: String },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

module.exports = mongoose.model('Project', ProjectSchema, 'projects');
