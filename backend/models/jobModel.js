const pool = require("../config/db");

// Get all jobs with company information
const getAllJobs = async () => {
    const [rows] = await pool.execute(`
        SELECT
            j.job_id,
            j.company_id,
            c.company_name,
            c.website,
            j.title,
            j.description,
            j.location,
            j.minimum_cgpa,
            j.maximum_backlogs,
            j.salary,
            j.employment_type,
            j.application_deadline,
            j.created_at
        FROM jobs j
        JOIN companies c
            ON j.company_id = c.company_id
        ORDER BY j.created_at DESC
    `);

    return rows;
};


// Get single job by ID
const getJobById = async (jobId) => {
    const [rows] = await pool.execute(`
        SELECT
            j.job_id,
            j.company_id,
            c.company_name,
            c.description AS company_description,
            c.website,
            c.location AS company_location,
            j.title,
            j.description,
            j.location,
            j.minimum_cgpa,
            j.maximum_backlogs,
            j.salary,
            j.employment_type,
            j.application_deadline,
            j.created_at
        FROM jobs j
        JOIN companies c
            ON j.company_id = c.company_id
        WHERE j.job_id = ?
    `, [jobId]);

    return rows[0];
};


module.exports = {
    getAllJobs,
    getJobById
};
