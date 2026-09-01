const pool = require("../config/db");

// ========================================
// GET ALL JOBS WITH SEARCH & FILTERS
// ========================================

const getAllJobs = async (filters = {}) => {

    let query = `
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
        WHERE 1 = 1
    `;

    const values = [];

    // ========================================
    // SEARCH
    // ========================================

    if (filters.search) {

        query += `
            AND (
                j.title LIKE ?
                OR j.description LIKE ?
                OR c.company_name LIKE ?
            )
        `;

        const searchValue = `%${filters.search}%`;

        values.push(
            searchValue,
            searchValue,
            searchValue
        );
    }


    // ========================================
    // LOCATION
    // ========================================

    if (filters.location) {

        query += `
            AND j.location LIKE ?
        `;

        values.push(`%${filters.location}%`);
    }


    // ========================================
    // EMPLOYMENT TYPE
    // ========================================

    if (filters.employment_type) {

        query += `
            AND j.employment_type = ?
        `;

        values.push(filters.employment_type);
    }


    // ========================================
    // MINIMUM CGPA
    // ========================================

    if (filters.minimum_cgpa) {

        query += `
            AND j.minimum_cgpa <= ?
        `;

        values.push(Number(filters.minimum_cgpa));
    }


    // ========================================
    // MINIMUM SALARY
    // ========================================

    if (filters.min_salary) {

        query += `
            AND j.salary >= ?
        `;

        values.push(Number(filters.min_salary));
    }


    // ========================================
    // SORT
    // ========================================

    query += `
        ORDER BY j.created_at DESC
    `;


    const [rows] = await pool.execute(
        query,
        values
    );

    return rows;
};


// ========================================
// GET SINGLE JOB BY ID
// ========================================

const getJobById = async (jobId) => {

    const [rows] = await pool.execute(
        `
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
        `,
        [jobId]
    );

    return rows[0];
};


module.exports = {
    getAllJobs,
    getJobById
};
