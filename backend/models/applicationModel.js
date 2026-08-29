const pool = require("../config/db");

// Check whether student has already applied for a job
const findApplication = async (studentId, jobId) => {
    const [rows] = await pool.execute(
        `SELECT application_id, status, applied_at
         FROM applications
         WHERE student_id = ? AND job_id = ?`,
        [studentId, jobId]
    );

    return rows[0];
};


// Create a new job application
const createApplication = async (studentId, jobId) => {
    const [result] = await pool.execute(
        `INSERT INTO applications
         (student_id, job_id, status)
         VALUES (?, ?, 'APPLIED')`,
        [studentId, jobId]
    );

    return result.insertId;
};


// Get all applications of a student
const getApplicationsByStudent = async (studentId) => {
    const [rows] = await pool.execute(
        `SELECT
            a.application_id,
            a.student_id,
            a.job_id,
            a.status,
            a.applied_at,
            j.title,
            j.location,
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


module.exports = {
    findApplication,
    createApplication,
    getApplicationsByStudent
};
