const express = require("express");

const {
    applyForJob,
    getMyApplications
} = require("../controller/applicationController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// APPLY FOR JOB
// ========================================

router.post(
    "/apply/:jobId",
    authMiddleware,
    applyForJob
);


// ========================================
// GET MY APPLICATIONS
// ========================================

router.get(
    "/my",
    authMiddleware,
    getMyApplications
);


module.exports = router;