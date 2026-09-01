const pool = require("../config/db");


// ========================================
// GET RECRUITER PROFILE
// ========================================

const getRecruiterProfile = async (userId) => {

    const [rows] = await pool.execute(
        `
        SELECT
            r.recruiter_id,
            r.user_id,
            r.company_id,
            r.designation,

            u.name,
            u.email,

            c.company_name,
            c.description AS company_description,
            c.website,
            c.location AS company_location

        FROM recruiters r

        JOIN users u
            ON r.user_id = u.user_id

        JOIN companies c
            ON r.company_id = c.company_id

        WHERE r.user_id = ?
        `,
        [userId]
    );

    return rows[0];
};


// ========================================
// GET RECRUITER JOBS
// ========================================

const getRecruiterJobs = async (userId) => {

    const [rows] = await pool.execute(
        `
        SELECT
            j.job_id,
            j.company_id,
            c.company_name,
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

        JOIN recruiters r
            ON j.company_id = r.company_id

        WHERE r.user_id = ?

        ORDER BY j.created_at DESC
        `,
        [userId]
    );

    return rows;
};


// ========================================
// GET RECRUITER JOB BY ID
// ========================================

const getRecruiterJobById = async (
    userId,
    jobId
) => {

    const [rows] = await pool.execute(
        `
        SELECT
            j.job_id,
            j.company_id,
            c.company_name,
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

        JOIN recruiters r
            ON j.company_id = r.company_id

        WHERE
            r.user_id = ?
            AND j.job_id = ?
        `,
        [
            userId,
            jobId
        ]
    );

    return rows[0];
};


// ========================================
// CREATE JOB
// ========================================

const createRecruiterJob = async (
    companyId,
    title,
    description,
    location,
    minimumCgpa,
    maximumBacklogs,
    salary,
    employmentType,
    applicationDeadline
) => {

    const [result] = await pool.execute(
        `
        INSERT INTO jobs
        (
            company_id,
            title,
            description,
            location,
            minimum_cgpa,
            maximum_backlogs,
            salary,
            employment_type,
            application_deadline
        )

        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `,
        [
            companyId,
            title,
            description,
            location,
            minimumCgpa,
            maximumBacklogs,
            salary,
            employmentType,
            applicationDeadline
        ]
    );

    return result.insertId;
};


// ========================================
// UPDATE JOB
// ========================================

const updateRecruiterJob = async (
    userId,
    jobId,
    title,
    description,
    location,
    minimumCgpa,
    maximumBacklogs,
    salary,
    employmentType,
    applicationDeadline
) => {

    const [result] = await pool.execute(
        `
        UPDATE jobs j

        JOIN recruiters r
            ON j.company_id = r.company_id

        SET
            j.title = ?,
            j.description = ?,
            j.location = ?,
            j.minimum_cgpa = ?,
            j.maximum_backlogs = ?,
            j.salary = ?,
            j.employment_type = ?,
            j.application_deadline = ?

        WHERE
            r.user_id = ?
            AND j.job_id = ?
        `,
        [
            title,
            description,
            location,
            minimumCgpa,
            maximumBacklogs,
            salary,
            employmentType,
            applicationDeadline,
            userId,
            jobId
        ]
    );

    return result.affectedRows;
};


// ========================================
// DELETE JOB
// ========================================

const deleteRecruiterJob = async (
    userId,
    jobId
) => {

    const [result] = await pool.execute(
        `
        DELETE j

        FROM jobs j

        JOIN recruiters r
            ON j.company_id = r.company_id

        WHERE
            r.user_id = ?
            AND j.job_id = ?
        `,
        [
            userId,
            jobId
        ]
    );

    return result.affectedRows;
};


// ========================================
// GET RECRUITER APPLICATIONS
// ========================================

const getRecruiterApplications = async (
    userId
) => {

    const [rows] = await pool.execute(
        `
        SELECT

            a.application_id,
            a.job_id,
            a.student_id,
            a.status,
            a.applied_at,

            j.title AS job_title,

            s.college,
            s.branch,
            s.cgpa,
            s.graduation_year,
            s.backlogs,
            s.github_url,
            s.linkedin_url,
            s.resume_url,

            u.name AS student_name,
            u.email AS student_email

        FROM applications a

        JOIN jobs j
            ON a.job_id = j.job_id

        JOIN recruiters r
            ON j.company_id = r.company_id

        JOIN students s
            ON a.student_id = s.student_id

        JOIN users u
            ON s.user_id = u.user_id

        WHERE r.user_id = ?

        ORDER BY a.applied_at DESC
        `,
        [userId]
    );

    return rows;
};


// ========================================
// UPDATE APPLICATION STATUS
// ========================================

const updateApplicationStatus = async (
    userId,
    applicationId,
    status
) => {

    const [result] = await pool.execute(
        `
        UPDATE applications a

        JOIN jobs j
            ON a.job_id = j.job_id

        JOIN recruiters r
            ON j.company_id = r.company_id

        SET
            a.status = ?

        WHERE
            r.user_id = ?
            AND a.application_id = ?
        `,
        [
            status,
            userId,
            applicationId
        ]
    );

    return result.affectedRows;
};


// ========================================
// RECRUITER STATISTICS
// ========================================

const getRecruiterStats = async (
    userId
) => {

    const [rows] = await pool.execute(
        `
        SELECT

            (
                SELECT COUNT(*)
                FROM jobs j
                JOIN recruiters r
                    ON j.company_id = r.company_id
                WHERE r.user_id = ?
            ) AS total_jobs,

            (
                SELECT COUNT(*)
                FROM applications a
                JOIN jobs j
                    ON a.job_id = j.job_id
                JOIN recruiters r
                    ON j.company_id = r.company_id
                WHERE r.user_id = ?
            ) AS total_applications,

            (
                SELECT COUNT(*)
                FROM applications a
                JOIN jobs j
                    ON a.job_id = j.job_id
                JOIN recruiters r
                    ON j.company_id = r.company_id
                WHERE
                    r.user_id = ?
                    AND a.status = 'SELECTED'
            ) AS selected_students
        `,
        [
            userId,
            userId,
            userId
        ]
    );

    return rows[0];
};


module.exports = {

    getRecruiterProfile,

    getRecruiterJobs,

    getRecruiterJobById,

    createRecruiterJob,

    updateRecruiterJob,

    deleteRecruiterJob,

    getRecruiterApplications,

    updateApplicationStatus,

    getRecruiterStats

};