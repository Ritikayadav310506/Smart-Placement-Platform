const pool = require("../config/db");

// ========================================
// GET STUDENT SKILLS
// ========================================
const getSkillsByStudent = async (studentId) => {
    const [rows] = await pool.execute(
        `SELECT
            skill_id,
            student_id,
            skill_name
         FROM student_skills
         WHERE student_id = ?
         ORDER BY skill_name ASC`,
        [studentId]
    );

    return rows;
};


// ========================================
// ADD STUDENT SKILL
// ========================================
const addSkill = async (studentId, skillName) => {
    const [result] = await pool.execute(
        `INSERT INTO student_skills
         (student_id, skill_name)
         VALUES (?, ?)`,
        [studentId, skillName]
    );

    return result.insertId;
};


// ========================================
// DELETE STUDENT SKILL
// ========================================
const deleteSkill = async (studentId, skillId) => {
    const [result] = await pool.execute(
        `DELETE FROM student_skills
         WHERE skill_id = ?
         AND student_id = ?`,
        [skillId, studentId]
    );

    return result.affectedRows;
};


module.exports = {
    getSkillsByStudent,
    addSkill,
    deleteSkill
};