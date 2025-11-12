const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const { protect, authorize } = require('../middleware/auth');

// @route   POST /api/job
// @desc    Create a new job
// @access  Private (Recruiter only)
router.post('/', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const {
      title,
      description,
      requiredSkills,
      experience,
      location,
      jobType,
      salary
    } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title and description'
      });
    }

    const job = await Job.create({
      title,
      description,
      requiredSkills: requiredSkills || [],
      experience,
      location,
      jobType,
      salary,
      createdBy: req.user._id
    });

    res.status(201).json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error creating job'
    });
  }
});

// @route   GET /api/job
// @desc    Get all jobs for logged-in recruiter
// @access  Private (Recruiter only)
router.get('/', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const { status } = req.query;

    let query = { createdBy: req.user._id };
    if (status) {
      query.status = status;
    }

    const jobs = await Job.find(query)
      .sort({ createdAt: -1 })
      .populate('applicants', 'candidateName email matchScore status');

    res.json({
      success: true,
      count: jobs.length,
      data: jobs
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching jobs'
    });
  }
});

// @route   GET /api/job/:id
// @desc    Get single job
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('createdBy', 'name email company')
      .populate('applicants', 'candidateName email matchScore status');

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching job'
    });
  }
});

// @route   PUT /api/job/:id
// @desc    Update job
// @access  Private (Recruiter only)
router.put('/:id', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    let job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check authorization
    if (job.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this job'
      });
    }

    job = await Job.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      data: job
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error updating job'
    });
  }
});

// @route   DELETE /api/job/:id
// @desc    Delete job
// @access  Private (Recruiter only)
router.delete('/:id', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    // Check authorization
    if (job.createdBy.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job'
      });
    }

    await job.deleteOne();

    res.json({
      success: true,
      message: 'Job deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error deleting job'
    });
  }
});

module.exports = router;
