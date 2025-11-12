const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  candidateName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true
  },
  phone: {
    type: String,
    default: ''
  },
  uploadedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  filePath: {
    type: String,
    required: true
  },
  fileUrl: {
    type: String,
    default: ''
  },
  extractedText: {
    type: String,
    required: true
  },
  skills: [{
    type: String
  }],
  experience: {
    type: String,
    default: ''
  },
  education: {
    type: String,
    default: ''
  },
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Job'
  },
  matchScore: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  aiSuggestions: {
    type: String,
    default: ''
  },
  status: {
    type: String,
    enum: ['pending', 'shortlisted', 'rejected', 'interviewed'],
    default: 'pending'
  },
  analyzedAt: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
resumeSchema.index({ uploadedBy: 1, status: 1 });
resumeSchema.index({ matchScore: -1 });

module.exports = mongoose.model('Resume', resumeSchema);
