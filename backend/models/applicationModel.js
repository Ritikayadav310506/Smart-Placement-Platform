const pool = require("../config/db");


// ========================================
// FIND EXISTING APPLICATION
// ========================================

const findApplication = async (studentId, jobId) => {
    const [rows] = await pool.execute(
        `SELECT
            application_id,
            student_id,
            job_id,
            status,
            applied_at
         FROM applications
         WHERE student_id = ?
         AND job_id = ?`,
        [studentId, jobId]
    );

    return rows[0] || null;
};


// ========================================
// CREATE APPLICATION
// ========================================

const createApplication = async (studentId, jobId) => {
    const [result] = await pool.execute(
        `INSERT INTO applications
        (
            student_id,
            job_id,
            status
        )
        VALUES (?, ?, ?)`,
        [
            studentId,
            jobId,
            "APPLIED"
        ]
    );

    return result.insertId;
};


// ========================================
// GET APPLICATIONS BY STUDENT
// ========================================

const getApplicationsByStudent = async (studentId) => {

    const [rows] = await pool.execute(
        `SELECT
            a.application_id,
            a.student_id,
            a.job_id,
            a.status,
            a.applied_at,

            j.title,
            j.description,
            j.location,
            j.employment_type,
            j.minimum_cgpa,
            j.maximum_backlogs,
            j.salary,
            j.application_deadline,

            c.company_id,
            c.company_name

         FROM applications a

         INNER JOIN jobs j
            ON a.job_id = j.job_id

         INNER JOIN companies c
            ON j.company_id = c.company_id

         WHERE a.student_id = ?

         ORDER BY a.applied_at DESC`,
        [studentId]
    );

    return rows;
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    findApplication,
    createApplication,
    getApplicationsByStudent
};
