const express = require("express");

const {
    getStudentProfile,
    updateStudentProfile
} = require("../controller/studentController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// GET STUDENT PROFILE
// ========================================

router.get(
    "/profile",
    authMiddleware,
    getStudentProfile
);


// ========================================
// UPDATE STUDENT PROFILE
// ========================================

router.put(
    "/profile",
    authMiddleware,
    updateStudentProfile
);


module.exports = router;