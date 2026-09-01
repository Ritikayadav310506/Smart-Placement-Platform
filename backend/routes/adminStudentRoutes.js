const express = require("express");

const router = express.Router();

const {
    getAllStudents,
    getStudentById,
    deleteStudent
} = require("../controller/adminStudentController");


// =====================================================
// GET ALL STUDENTS
// =====================================================

router.get(
    "/",
    getAllStudents
);


// =====================================================
// GET SINGLE STUDENT
// =====================================================

router.get(
    "/:id",
    getStudentById
);


// =====================================================
// DELETE STUDENT
// =====================================================

router.delete(
    "/:id",
    deleteStudent
);


module.exports = router;