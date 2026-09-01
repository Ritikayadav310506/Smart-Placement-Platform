const express = require("express");

const {
    getProfile,
    getStats,
    getJobs,
    getJob,
    createJob,
    updateJob,
    deleteJob,
    getApplications,
    changeApplicationStatus
} = require("../controller/recruiterController");

const authMiddleware = require("../middleware/authMiddleware");

const recruiterMiddleware =
    require("../middleware/recruiterMiddleware");


const router = express.Router();


// ========================================
// ALL RECRUITER ROUTES
// ========================================

router.use(
    authMiddleware,
    recruiterMiddleware
);


// ========================================
// RECRUITER PROFILE
// GET /api/recruiter/profile
// ========================================

router.get(
    "/profile",
    getProfile
);


// ========================================
// RECRUITER STATS
// GET /api/recruiter/stats
// ========================================

router.get(
    "/stats",
    getStats
);


// ========================================
// RECRUITER JOBS
// ========================================

// GET all recruiter jobs
// GET /api/recruiter/jobs

router.get(
    "/jobs",
    getJobs
);


// GET single recruiter job
// GET /api/recruiter/jobs/:jobId

router.get(
    "/jobs/:jobId",
    getJob
);


// CREATE JOB
// POST /api/recruiter/jobs

router.post(
    "/jobs",
    createJob
);


// UPDATE JOB
// PUT /api/recruiter/jobs/:jobId

router.put(
    "/jobs/:jobId",
    updateJob
);


// DELETE JOB
// DELETE /api/recruiter/jobs/:jobId

router.delete(
    "/jobs/:jobId",
    deleteJob
);


// ========================================
// APPLICATIONS
// ========================================

// GET recruiter applications
// GET /api/recruiter/applications

router.get(
    "/applications",
    getApplications
);


// UPDATE APPLICATION STATUS
// PUT /api/recruiter/applications/:applicationId/status

router.put(
    "/applications/:applicationId/status",
    changeApplicationStatus
);


module.exports = router;