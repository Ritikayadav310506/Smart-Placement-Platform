const express = require("express");

const {
    getJobs,
    getJob
} = require("../controller/jobController");

const router = express.Router();


// ========================================
// GET ALL JOBS
// GET /api/jobs
//
// Optional query parameters:
//
// ?search=developer
// ?location=Jaipur
// ?employment_type=FULL_TIME
// ?minimum_cgpa=7.5
// ?min_salary=30000
// ========================================

router.get("/", getJobs);


// ========================================
// GET SINGLE JOB
// GET /api/jobs/:id
// ========================================

router.get("/:id", getJob);


module.exports = router;