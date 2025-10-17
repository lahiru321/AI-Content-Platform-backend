const { v4: uuidv4 } = require('uuid');
const mongoose = require('mongoose');

const SEOAnalysisSchema = new mongoose.Schema(
  {
    _id: { type: String, default: () => uuidv4() },
    user_id: { type: String, required: true, index: true },
    project_id: { type: String, index: true, default: null },
    content_sample: { type: String },
    target_keywords: { type: [String], default: [] },
    score: { type: Number },
    suggestions: { type: Object },
    suggested_keywords: { type: [String], default: [] },
    analyzed_at: { type: Date, default: () => new Date() },
  },
  { timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' } }
);

module.exports = mongoose.model('SEOAnalysis', SEOAnalysisSchema, 'seo_analyses');
