const pool = require("../config/db");

const {
    findApplication,
    createApplication,
    getApplicationsByStudent
} = require("../models/applicationModel");


// ========================================
// APPLY FOR JOB
// ========================================

const applyForJob = async (req, res) => {

    try {

        // Logged-in user ID from JWT
        const userId = req.user.user_id;

        // Job ID from URL
        const { jobId } = req.params;


        // ========================================
        // FIND STUDENT
        // ========================================

        const [studentRows] = await pool.execute(
            `SELECT
                student_id,
                cgpa,
                backlogs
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


        const student = studentRows[0];


        // ========================================
        // FIND JOB
        // ========================================

        const [jobRows] = await pool.execute(
            `SELECT
                job_id,
                title,
                minimum_cgpa,
                maximum_backlogs,
                application_deadline
             FROM jobs
             WHERE job_id = ?`,
            [jobId]
        );


        if (jobRows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Job not found"
            });

        }


        const job = jobRows[0];


        // ========================================
        // CHECK DEADLINE
        // ========================================

        if (job.application_deadline) {

            const today = new Date();
            const deadline = new Date(job.application_deadline);

            today.setHours(0, 0, 0, 0);
            deadline.setHours(23, 59, 59, 999);


            if (today > deadline) {

                return res.status(400).json({
                    success: false,
                    message: "Application deadline has passed"
                });

            }

        }


        // ========================================
        // CHECK CGPA
        // ========================================

        if (
            job.minimum_cgpa !== null &&
            (
                student.cgpa === null ||
                Number(student.cgpa) < Number(job.minimum_cgpa)
            )
        ) {

            return res.status(400).json({
                success: false,
                message:
                    `You need a minimum CGPA of ${job.minimum_cgpa} to apply for this job`
            });

        }


        // ========================================
        // CHECK BACKLOGS
        // ========================================

        if (
            job.maximum_backlogs !== null &&
            (
                student.backlogs === null ||
                Number(student.backlogs) > Number(job.maximum_backlogs)
            )
        ) {

            return res.status(400).json({
                success: false,
                message:
                    `Maximum allowed backlogs for this job are ${job.maximum_backlogs}`
            });

        }


        // ========================================
        // CHECK DUPLICATE APPLICATION
        // ========================================

        const existingApplication = await findApplication(
            student.student_id,
            job.job_id
        );


        if (existingApplication) {

            return res.status(409).json({
                success: false,
                message: "You have already applied for this job",
                application: existingApplication
            });

        }


        // ========================================
        // CREATE APPLICATION
        // ========================================

        const applicationId = await createApplication(
            student.student_id,
            job.job_id
        );


        // ========================================
        // SUCCESS
        // ========================================

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully",
            application_id: applicationId,
            job_id: job.job_id,
            job_title: job.title,
            status: "APPLIED"
        });


    } catch (error) {

        console.error("Apply for job error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit application",
            error: error.message
        });

    }
};



// ========================================
// GET MY APPLICATIONS
// ========================================

const getMyApplications = async (req, res) => {

    try {

        // Logged-in user's ID from JWT
        const userId = req.user.user_id;


        // ========================================
        // FIND STUDENT
        // ========================================

        const [studentRows] = await pool.execute(
            `SELECT
                student_id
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


        // ========================================
        // GET APPLICATIONS
        // ========================================

        const applications =
            await getApplicationsByStudent(studentId);


        // ========================================
        // SUCCESS RESPONSE
        // ========================================

        return res.status(200).json({
            success: true,
            message: "Applications fetched successfully",
            applications
        });


    } catch (error) {

        console.error("Get my applications error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch applications",
            error: error.message
        });

    }
};



// ========================================
// EXPORT
// ========================================

module.exports = {
    applyForJob,
    getMyApplications
};