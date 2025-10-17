const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const CONTENT_TYPES = ['text', 'code', 'image', 'other'];
const OPERATION_TYPES = ['generate', 'rewrite', 'summarize', 'edit', 'other'];

const AIGenerationSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    user_id: { type: String, required: true, index: true },
    project_id: { type: String, index: true, default: null },
    content_type: { type: String, enum: CONTENT_TYPES, default: 'text' },
    prompt_or_input: { type: String },
    ai_output: { type: String },
    model: { type: String },
    tokens_used: { type: Number },
    cost_cents: { type: Number },
    operation_type: { type: String, enum: OPERATION_TYPES, default: 'generate' },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

module.exports = mongoose.model('AIGeneration', AIGenerationSchema, 'ai_generations');
