const pool = require("../config/db");

const {
    getSkillsByStudent,
    addSkill,
    deleteSkill
} = require("../models/skillModel");


// ========================================
// GET MY SKILLS
// ========================================
const getMySkills = async (req, res) => {
    try {

        const userId = req.user.user_id;

        // Find student
        const [studentRows] = await pool.execute(
            `SELECT student_id
             FROM students
             WHERE user_id = ?`,
            [userId]
        );

        if (studentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }

        const studentId = studentRows[0].student_id;

        // Get skills
        const skills = await getSkillsByStudent(studentId);

        return res.status(200).json({
            success: true,
            message: "Skills fetched successfully",
            skills: skills
        });

    } catch (error) {

        console.error("Get skills error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch skills",
            error: error.message
        });
    }
};


// ========================================
// ADD MY SKILL
// ========================================
const addMySkill = async (req, res) => {
    try {

        const userId = req.user.user_id;

        const { skill_name } = req.body;

        // Validate skill
        if (!skill_name || skill_name.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "Skill name is required"
            });
        }

        const cleanedSkill = skill_name.trim();

        // Find student
        const [studentRows] = await pool.execute(
            `SELECT student_id
             FROM students
             WHERE user_id = ?`,
            [userId]
        );

        if (studentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }

        const studentId = studentRows[0].student_id;

        // Check duplicate
        const [existingRows] = await pool.execute(
            `SELECT skill_id
             FROM student_skills
             WHERE student_id = ?
             AND LOWER(skill_name) = LOWER(?)`,
            [studentId, cleanedSkill]
        );

        if (existingRows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Skill already added"
            });
        }

        // Add skill
        const skillId = await addSkill(
            studentId,
            cleanedSkill
        );

        return res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skill_id: skillId,
            skill_name: cleanedSkill
        });

    } catch (error) {

        console.error("Add skill error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to add skill",
            error: error.message
        });
    }
};


// ========================================
// DELETE MY SKILL
// ========================================
const deleteMySkill = async (req, res) => {
    try {

        const userId = req.user.user_id;

        const { skillId } = req.params;

        // Find student
        const [studentRows] = await pool.execute(
            `SELECT student_id
             FROM students
             WHERE user_id = ?`,
            [userId]
        );

        if (studentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }

        const studentId = studentRows[0].student_id;

        // Delete skill
        const deletedRows = await deleteSkill(
            studentId,
            skillId
        );

        if (deletedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Skill deleted successfully"
        });

    } catch (error) {

        console.error("Delete skill error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete skill",
            error: error.message
        });
    }
};


module.exports = {
    getMySkills,
    addMySkill,
    deleteMySkill
};