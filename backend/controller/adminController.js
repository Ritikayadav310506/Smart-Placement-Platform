const pool = require("../config/db");


// ========================================
// GET ALL STUDENTS
// ========================================

const getAllStudents = async (req, res) => {
    try {

        const [rows] = await pool.execute(
            `SELECT
                u.user_id,
                u.name,
                u.email,

                s.student_id,
                s.phone,
                s.college,
                s.branch,
                s.cgpa,
                s.graduation_year,
                s.backlogs,
                s.github_url,
                s.linkedin_url

             FROM users u

             INNER JOIN students s
                ON u.user_id = s.user_id

             WHERE u.role = 'STUDENT'

             ORDER BY u.user_id DESC`
        );


        return res.status(200).json({
            success: true,
            message: "Students fetched successfully",
            students: rows
        });

    } catch (error) {

        console.error(
            "Get all students error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch students",
            error: error.message
        });
    }
};


// ========================================
// GET ALL JOBS FOR ADMIN
// ========================================

const getAllJobs = async (req, res) => {
    try {

        const [rows] = await pool.execute(
            `SELECT
                j.job_id,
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

             FROM jobs j

             INNER JOIN companies c
                ON j.company_id = c.company_id

             ORDER BY j.job_id DESC`
        );


        return res.status(200).json({
            success: true,
            message: "Jobs fetched successfully",
            jobs: rows
        });

    } catch (error) {

        console.error(
            "Admin get jobs error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch jobs",
            error: error.message
        });
    }
};


// ========================================
// GET ALL APPLICATIONS
// ========================================

const getAllApplications = async (req, res) => {
    try {

        const [rows] = await pool.execute(
            `SELECT
                a.application_id,
                a.status,
                a.applied_at,

                s.student_id,

                u.name AS student_name,
                u.email AS student_email,

                j.job_id,
                j.title AS job_title,

                c.company_name

             FROM applications a

             INNER JOIN students s
                ON a.student_id = s.student_id

             INNER JOIN users u
                ON s.user_id = u.user_id

             INNER JOIN jobs j
                ON a.job_id = j.job_id

             INNER JOIN companies c
                ON j.company_id = c.company_id

             ORDER BY a.applied_at DESC`
        );


        return res.status(200).json({
            success: true,
            message: "Applications fetched successfully",
            applications: rows
        });

    } catch (error) {

        console.error(
            "Admin get applications error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch applications",
            error: error.message
        });
    }
};


// ========================================
// UPDATE APPLICATION STATUS
// ========================================

const updateApplicationStatus = async (req, res) => {
    try {

        const { applicationId } = req.params;
        const { status } = req.body;


        const allowedStatuses = [
            "APPLIED",
            "SHORTLISTED",
            "INTERVIEW",
            "SELECTED",
            "REJECTED"
        ];


        if (
            !status ||
            !allowedStatuses.includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status"
            });
        }


        const [result] = await pool.execute(
            `UPDATE applications
             SET status = ?
             WHERE application_id = ?`,
            [
                status,
                applicationId
            ]
        );


        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }


        return res.status(200).json({
            success: true,
            message:
                "Application status updated successfully",
            application_id: Number(applicationId),
            status
        });

    } catch (error) {

        console.error(
            "Update application status error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to update application status",
            error: error.message
        });
    }
};


// ========================================
// ADMIN DASHBOARD STATISTICS
// ========================================

const getAdminStats = async (req, res) => {
    try {

        const [[studentCount]] =
            await pool.execute(
                `SELECT COUNT(*) AS total_students
                 FROM users
                 WHERE role = 'STUDENT'`
            );


        const [[jobCount]] =
            await pool.execute(
                `SELECT COUNT(*) AS total_jobs
                 FROM jobs`
            );


        const [[applicationCount]] =
            await pool.execute(
                `SELECT COUNT(*) AS total_applications
                 FROM applications`
            );


        const [[selectedCount]] =
            await pool.execute(
                `SELECT COUNT(*) AS selected_students
                 FROM applications
                 WHERE status = 'SELECTED'`
            );


        return res.status(200).json({
            success: true,

            stats: {
                total_students:
                    studentCount.total_students,

                total_jobs:
                    jobCount.total_jobs,

                total_applications:
                    applicationCount.total_applications,

                selected_students:
                    selectedCount.selected_students
            }
        });

    } catch (error) {

        console.error(
            "Admin stats error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to fetch admin statistics",
            error: error.message
        });
    }
};


// ========================================
// CREATE JOB
// ========================================

const createJob = async (req, res) => {
    try {

        const {
            company_id,
            title,
            description,
            location,
            employment_type,
            minimum_cgpa,
            maximum_backlogs,
            salary,
            application_deadline
        } = req.body;


        // Required fields
        if (
            !company_id ||
            !title ||
            !description ||
            !location ||
            !employment_type ||
            minimum_cgpa === undefined ||
            maximum_backlogs === undefined ||
            salary === undefined ||
            !application_deadline
        ) {
            return res.status(400).json({
                success: false,
                message: "All job fields are required"
            });
        }


        // Validate employment type
        const allowedTypes = [
            "FULL_TIME",
            "INTERNSHIP",
            "CONTRACT"
        ];


        if (
            !allowedTypes.includes(
                employment_type
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid employment type"
            });
        }


        // Validate CGPA
        if (
            Number(minimum_cgpa) < 0 ||
            Number(minimum_cgpa) > 10
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Minimum CGPA must be between 0 and 10"
            });
        }


        // Validate backlogs
        if (Number(maximum_backlogs) < 0) {
            return res.status(400).json({
                success: false,
                message:
                    "Maximum backlogs cannot be negative"
            });
        }


        const [result] = await pool.execute(
            `INSERT INTO jobs
            (
                company_id,
                title,
                description,
                location,
                employment_type,
                minimum_cgpa,
                maximum_backlogs,
                salary,
                application_deadline
            )

            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                company_id,
                title.trim(),
                description.trim(),
                location.trim(),
                employment_type,
                Number(minimum_cgpa),
                Number(maximum_backlogs),
                Number(salary),
                application_deadline
            ]
        );


        return res.status(201).json({
            success: true,
            message: "Job created successfully",
            job_id: result.insertId
        });

    } catch (error) {

        console.error(
            "Create job error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to create job",
            error: error.message
        });
    }
};


// ========================================
// UPDATE JOB
// ========================================

const updateJob = async (req, res) => {
    try {

        const { jobId } = req.params;

        const {
            company_id,
            title,
            description,
            location,
            employment_type,
            minimum_cgpa,
            maximum_backlogs,
            salary,
            application_deadline
        } = req.body;


        if (
            !company_id ||
            !title ||
            !description ||
            !location ||
            !employment_type ||
            minimum_cgpa === undefined ||
            maximum_backlogs === undefined ||
            salary === undefined ||
            !application_deadline
        ) {
            return res.status(400).json({
                success: false,
                message: "All job fields are required"
            });
        }


        const allowedTypes = [
            "FULL_TIME",
            "INTERNSHIP",
            "CONTRACT"
        ];


        if (
            !allowedTypes.includes(
                employment_type
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid employment type"
            });
        }


        const [result] = await pool.execute(
            `UPDATE jobs

             SET
                company_id = ?,
                title = ?,
                description = ?,
                location = ?,
                employment_type = ?,
                minimum_cgpa = ?,
                maximum_backlogs = ?,
                salary = ?,
                application_deadline = ?

             WHERE job_id = ?`,
            [
                company_id,
                title.trim(),
                description.trim(),
                location.trim(),
                employment_type,
                Number(minimum_cgpa),
                Number(maximum_backlogs),
                Number(salary),
                application_deadline,
                jobId
            ]
        );


        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }


        return res.status(200).json({
            success: true,
            message: "Job updated successfully",
            job_id: Number(jobId)
        });

    } catch (error) {

        console.error(
            "Update job error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to update job",
            error: error.message
        });
    }
};


// ========================================
// DELETE JOB
// ========================================

const deleteJob = async (req, res) => {
    try {

        const { jobId } = req.params;


        const [result] = await pool.execute(
            `DELETE FROM jobs
             WHERE job_id = ?`,
            [jobId]
        );


        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Job not found"
            });
        }


        return res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {

        console.error(
            "Delete job error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to delete job",
            error: error.message
        });
    }
};


// ========================================
// EXPORT ALL ADMIN CONTROLLERS
// ========================================

module.exports = {
    getAllStudents,
    getAllJobs,
    getAllApplications,
    updateApplicationStatus,
    getAdminStats,

    createJob,
    updateJob,
    deleteJob
};