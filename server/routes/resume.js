const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../config/multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const { analyzeResume, extractSkills } = require('../utils/aiAnalysis');

// @route   POST /api/resume/upload
// @desc    Upload and parse resume
// @access  Private (Recruiter only)
router.post('/upload', protect, authorize('recruiter', 'admin'), upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }

    const { candidateName, email, phone, jobId } = req.body;

    if (!candidateName || !email) {
      // Delete uploaded file
      fs.unlinkSync(req.file.path);
      return res.status(400).json({
        success: false,
        message: 'Please provide candidate name and email'
      });
    }

    // Parse PDF
    let extractedText = '';
    try {
      const dataBuffer = fs.readFileSync(req.file.path);
      const pdfData = await pdfParse(dataBuffer);
      extractedText = pdfData.text;
    } catch (error) {
      console.error('PDF parsing error:', error);
      extractedText = 'Unable to extract text from PDF';
    }

    // Extract skills
    const skillsData = extractSkills(extractedText);
    const skills = skillsData.allSkills || skillsData; // Handle both old and new format

    // Create resume record
    const resume = await Resume.create({
      candidateName,
      email,
      phone: phone || '',
      uploadedBy: req.user._id,
      fileName: req.file.originalname,
      filePath: req.file.path,
      extractedText,
      skills,
      jobId: jobId || null
    });

    // If jobId provided, add to job applicants
    if (jobId) {
      await Job.findByIdAndUpdate(jobId, {
        $push: { applicants: resume._id }
      });
    }

    res.status(201).json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    // Delete uploaded file on error
    if (req.file) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({
      success: false,
      message: 'Error uploading resume'
    });
  }
});

// @route   POST /api/resume/analyze/:id
// @desc    Analyze resume against job description
// @access  Private (Recruiter only)
router.post('/analyze/:id', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({
        success: false,
        message: 'Please provide job description'
      });
    }

    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    // Check if user owns this resume
    if (resume.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to analyze this resume'
      });
    }

    // Perform AI analysis
    const analysis = analyzeResume(resume.extractedText, jobDescription);

    // Update resume with analysis results
    resume.matchScore = analysis.matchScore;
    resume.skills = analysis.skills;
    resume.aiSuggestions = analysis.suggestions;
    resume.analyzedAt = Date.now();
    await resume.save();

    // Log for debugging
    console.log('=== ANALYSIS DEBUG ===');
    console.log('Match Score:', analysis.matchScore);
    console.log('Matched Keywords:', analysis.matchedKeywords);
    console.log('Missing Keywords:', analysis.missingKeywords);
    console.log('Skills Found:', analysis.skills.length);
    console.log('=====================');

    res.json({
      success: true,
      data: {
        resume,
        analysis: {
          matchScore: analysis.matchScore,
          matchedKeywords: analysis.matchedKeywords,
          missingKeywords: analysis.missingKeywords,
          suggestions: analysis.suggestions,
          detailedAnalysis: analysis.detailedAnalysis
        }
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error analyzing resume'
    });
  }
});

// @route   GET /api/resume
// @desc    Get all resumes for logged-in recruiter
// @access  Private (Recruiter only)
router.get('/', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const { status, minScore, maxScore, sortBy } = req.query;

    // Build query
    let query = { uploadedBy: req.user._id };

    if (status) {
      query.status = status;
    }

    if (minScore || maxScore) {
      query.matchScore = {};
      if (minScore) query.matchScore.$gte = Number(minScore);
      if (maxScore) query.matchScore.$lte = Number(maxScore);
    }

    // Build sort
    let sort = {};
    if (sortBy === 'score') {
      sort.matchScore = -1;
    } else if (sortBy === 'date') {
      sort.createdAt = -1;
    } else {
      sort.createdAt = -1;
    }

    const resumes = await Resume.find(query)
      .sort(sort)
      .populate('jobId', 'title');

    res.json({
      success: true,
      count: resumes.length,
      data: resumes
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching resumes'
    });
  }
});

// @route   GET /api/resume/:id
// @desc    Get single resume
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id)
      .populate('uploadedBy', 'name email company')
      .populate('jobId', 'title description');

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    // Check authorization
    if (resume.uploadedBy._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this resume'
      });
    }

    res.json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching resume'
    });
  }
});

// @route   PUT /api/resume/:id/status
// @desc    Update resume status
// @access  Private (Recruiter only)
router.put('/:id/status', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'shortlisted', 'rejected', 'interviewed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    // Check authorization
    if (resume.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this resume'
      });
    }

    resume.status = status;
    await resume.save();

    res.json({
      success: true,
      data: resume
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error updating resume status'
    });
  }
});

// @route   DELETE /api/resume/:id
// @desc    Delete resume
// @access  Private (Recruiter only)
router.delete('/:id', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({
        success: false,
        message: 'Resume not found'
      });
    }

    // Check authorization
    if (resume.uploadedBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this resume'
      });
    }

    // Delete file
    if (fs.existsSync(resume.filePath)) {
      fs.unlinkSync(resume.filePath);
    }

    await resume.deleteOne();

    res.json({
      success: true,
      message: 'Resume deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error deleting resume'
    });
  }
});

module.exports = router;
