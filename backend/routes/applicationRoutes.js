const express = require("express");

const {
    applyForJob,
    getMyApplications
} = require("../controller/applicationController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// GET MY APPLICATIONS
// ========================================
router.get(
    "/my",
    authMiddleware,
    getMyApplications
);


// ========================================
// APPLY FOR A JOB
// ========================================
router.post(
    "/apply/:jobId",
    authMiddleware,
    applyForJob
);


module.exports = router;