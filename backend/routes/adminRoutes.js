const express = require("express");

const {
    getAllStudents,
    getAllJobs,
    getAllApplications,
    updateApplicationStatus,
    getAdminStats,
    createJob,
    updateJob,
    deleteJob
} = require("../controller/adminController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();


// ========================================
// ADMIN DASHBOARD STATS
// GET /api/admin/stats
// ========================================

router.get(
    "/stats",
    authMiddleware,
    adminMiddleware,
    getAdminStats
);


// ========================================
// GET ALL STUDENTS
// GET /api/admin/students
// ========================================

router.get(
    "/students",
    authMiddleware,
    adminMiddleware,
    getAllStudents
);


// ========================================
// GET ALL JOBS
// GET /api/admin/jobs
// ========================================

router.get(
    "/jobs",
    authMiddleware,
    adminMiddleware,
    getAllJobs
);


// ========================================
// GET ALL APPLICATIONS
// GET /api/admin/applications
// ========================================

router.get(
    "/applications",
    authMiddleware,
    adminMiddleware,
    getAllApplications
);


// ========================================
// UPDATE APPLICATION STATUS
// PUT /api/admin/applications/:applicationId/status
// ========================================

router.put(
    "/applications/:applicationId/status",
    authMiddleware,
    adminMiddleware,
    updateApplicationStatus
);


// ========================================
// CREATE JOB
// POST /api/admin/jobs
// ========================================

router.post(
    "/jobs",
    authMiddleware,
    adminMiddleware,
    createJob
);


// ========================================
// UPDATE JOB
// PUT /api/admin/jobs/:jobId
// ========================================

router.put(
    "/jobs/:jobId",
    authMiddleware,
    adminMiddleware,
    updateJob
);


// ========================================
// DELETE JOB
// DELETE /api/admin/jobs/:jobId
// ========================================

router.delete(
    "/jobs/:jobId",
    authMiddleware,
    adminMiddleware,
    deleteJob
);


// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;