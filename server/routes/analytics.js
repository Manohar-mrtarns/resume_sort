const express = require('express');
const router = express.Router();
const Resume = require('../models/Resume');
const Job = require('../models/Job');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/auth');

// @route   GET /api/analytics/dashboard
// @desc    Get dashboard analytics
// @access  Private (Recruiter/Admin)
router.get('/dashboard', protect, authorize('recruiter', 'admin'), async (req, res) => {
  try {
    const userId = req.user._id;

    // Total resumes uploaded
    const totalResumes = await Resume.countDocuments({ uploadedBy: userId });

    // Resumes by status
    const statusCounts = await Resume.aggregate([
      { $match: { uploadedBy: userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    // Average match score
    const avgScoreResult = await Resume.aggregate([
      { $match: { uploadedBy: userId, matchScore: { $gt: 0 } } },
      { $group: { _id: null, avgScore: { $avg: '$matchScore' } } }
    ]);

    const avgMatchScore = avgScoreResult.length > 0 ? avgScoreResult[0].avgScore : 0;

    // Total jobs created
    const totalJobs = await Job.countDocuments({ createdBy: userId });

    // Active jobs
    const activeJobs = await Job.countDocuments({ createdBy: userId, status: 'active' });

    // Recent resumes
    const recentResumes = await Resume.find({ uploadedBy: userId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('candidateName email matchScore status createdAt');

    // Score distribution
    const scoreDistribution = await Resume.aggregate([
      { $match: { uploadedBy: userId, matchScore: { $gt: 0 } } },
      {
        $bucket: {
          groupBy: '$matchScore',
          boundaries: [0, 20, 40, 60, 80, 100],
          default: 'Other',
          output: { count: { $sum: 1 } }
        }
      }
    ]);

    // Shortlist rate
    const shortlistedCount = await Resume.countDocuments({ 
      uploadedBy: userId, 
      status: 'shortlisted' 
    });
    const shortlistRate = totalResumes > 0 ? (shortlistedCount / totalResumes) * 100 : 0;

    res.json({
      success: true,
      data: {
        totalResumes,
        totalJobs,
        activeJobs,
        avgMatchScore: Math.round(avgMatchScore),
        shortlistRate: Math.round(shortlistRate),
        statusCounts,
        scoreDistribution,
        recentResumes
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching analytics'
    });
  }
});

// @route   GET /api/analytics/admin
// @desc    Get admin analytics (all users)
// @access  Private (Admin only)
router.get('/admin', protect, authorize('admin'), async (req, res) => {
  try {
    // Total users
    const totalUsers = await User.countDocuments();
    const totalRecruiters = await User.countDocuments({ role: 'recruiter' });
    const totalCandidates = await User.countDocuments({ role: 'candidate' });

    // Total resumes analyzed
    const totalResumes = await Resume.countDocuments();
    const analyzedResumes = await Resume.countDocuments({ analyzedAt: { $ne: null } });

    // Total jobs
    const totalJobs = await Job.countDocuments();

    // Overall shortlist rate
    const shortlistedCount = await Resume.countDocuments({ status: 'shortlisted' });
    const overallShortlistRate = totalResumes > 0 ? (shortlistedCount / totalResumes) * 100 : 0;

    // User growth (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const newUsers = await User.countDocuments({ createdAt: { $gte: thirtyDaysAgo } });

    res.json({
      success: true,
      data: {
        totalUsers,
        totalRecruiters,
        totalCandidates,
        totalResumes,
        analyzedResumes,
        totalJobs,
        overallShortlistRate: Math.round(overallShortlistRate),
        newUsers
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: 'Error fetching admin analytics'
    });
  }
});

module.exports = router;
