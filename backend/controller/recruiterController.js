const {
    getRecruiterProfile,
    getRecruiterJobs,
    getRecruiterJobById,
    createRecruiterJob,
    updateRecruiterJob,
    deleteRecruiterJob,
    getRecruiterApplications,
    updateApplicationStatus,
    getRecruiterStats
} = require("../models/recruiterModel");


// ========================================
// ALLOWED VALUES
// ========================================

const ALLOWED_EMPLOYMENT_TYPES = [
    "FULL_TIME",
    "INTERNSHIP",
    "CONTRACT"
];

const ALLOWED_APPLICATION_STATUSES = [
    "APPLIED",
    "SHORTLISTED",
    "INTERVIEW",
    "SELECTED",
    "REJECTED"
];


// ========================================
// GET RECRUITER PROFILE
// ========================================

const getProfile = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const profile = await getRecruiterProfile(userId);

        if (!profile) {

            return res.status(404).json({
                success: false,
                message: "Recruiter profile not found"
            });

        }

        return res.status(200).json({
            success: true,
            profile
        });

    } catch (error) {

        console.error(
            "Get recruiter profile error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch recruiter profile",
            error: error.message
        });

    }

};


// ========================================
// GET RECRUITER DASHBOARD STATS
// ========================================

const getStats = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const stats = await getRecruiterStats(userId);

        return res.status(200).json({
            success: true,
            stats
        });

    } catch (error) {

        console.error(
            "Recruiter stats error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch recruiter statistics",
            error: error.message
        });

    }

};


// ========================================
// GET RECRUITER JOBS
// ========================================

const getJobs = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const jobs = await getRecruiterJobs(userId);

        return res.status(200).json({
            success: true,
            count: jobs.length,
            jobs
        });

    } catch (error) {

        console.error(
            "Get recruiter jobs error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch recruiter jobs",
            error: error.message
        });

    }

};


// ========================================
// GET SINGLE RECRUITER JOB
// ========================================

const getJob = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const { jobId } = req.params;

        if (!jobId || isNaN(Number(jobId))) {

            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });

        }

        const job = await getRecruiterJobById(
            userId,
            Number(jobId)
        );

        if (!job) {

            return res.status(404).json({
                success: false,
                message: "Job not found or you are not authorized to view it"
            });

        }

        return res.status(200).json({
            success: true,
            job
        });

    } catch (error) {

        console.error(
            "Get recruiter job error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch job",
            error: error.message
        });

    }

};


// ========================================
// CREATE JOB
// ========================================

const createJob = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const {
            title,
            description,
            location,
            minimum_cgpa,
            maximum_backlogs,
            salary,
            employment_type,
            application_deadline
        } = req.body;


        // ========================================
        // GET RECRUITER PROFILE
        // ========================================

        const profile = await getRecruiterProfile(userId);

        if (!profile) {

            return res.status(404).json({
                success: false,
                message: "Recruiter profile not found"
            });

        }


        // ========================================
        // VALIDATE TITLE
        // ========================================

        if (
            !title ||
            typeof title !== "string" ||
            title.trim() === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Job title is required"
            });

        }


        if (title.trim().length > 150) {

            return res.status(400).json({
                success: false,
                message: "Job title cannot exceed 150 characters"
            });

        }


        // ========================================
        // VALIDATE EMPLOYMENT TYPE
        // ========================================

        if (
            employment_type &&
            !ALLOWED_EMPLOYMENT_TYPES.includes(
                employment_type
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid employment type"
            });

        }


        // ========================================
        // VALIDATE CGPA
        // ========================================

        let minimumCgpa = null;

        if (
            minimum_cgpa !== undefined &&
            minimum_cgpa !== null &&
            minimum_cgpa !== ""
        ) {

            minimumCgpa = Number(minimum_cgpa);

            if (
                isNaN(minimumCgpa) ||
                minimumCgpa < 0 ||
                minimumCgpa > 10
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Minimum CGPA must be between 0 and 10"
                });

            }

        }


        // ========================================
        // VALIDATE BACKLOGS
        // ========================================

        let maximumBacklogs = 0;

        if (
            maximum_backlogs !== undefined &&
            maximum_backlogs !== null &&
            maximum_backlogs !== ""
        ) {

            maximumBacklogs = Number(maximum_backlogs);

            if (
                isNaN(maximumBacklogs) ||
                maximumBacklogs < 0 ||
                !Number.isInteger(maximumBacklogs)
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Maximum backlogs must be a non-negative integer"
                });

            }

        }


        // ========================================
        // VALIDATE SALARY
        // ========================================

        let salaryValue = null;

        if (
            salary !== undefined &&
            salary !== null &&
            salary !== ""
        ) {

            salaryValue = Number(salary);

            if (
                isNaN(salaryValue) ||
                salaryValue < 0
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Salary must be a valid non-negative number"
                });

            }

        }


        // ========================================
        // VALIDATE APPLICATION DEADLINE
        // ========================================

        let deadlineValue = null;

        if (
            application_deadline !== undefined &&
            application_deadline !== null &&
            application_deadline !== ""
        ) {

            deadlineValue = application_deadline;

            const deadlineDate = new Date(
                `${application_deadline}T00:00:00`
            );

            if (isNaN(deadlineDate.getTime())) {

                return res.status(400).json({
                    success: false,
                    message: "Invalid application deadline"
                });

            }

        }


        // ========================================
        // CREATE JOB
        // ========================================

        const jobId = await createRecruiterJob(

            profile.company_id,

            title.trim(),

            description &&
            typeof description === "string"
                ? description.trim()
                : null,

            location &&
            typeof location === "string"
                ? location.trim()
                : null,

            minimumCgpa,

            maximumBacklogs,

            salaryValue,

            employment_type || null,

            deadlineValue

        );


        // ========================================
        // SUCCESS
        // ========================================

        return res.status(201).json({

            success: true,

            message: "Job created successfully",

            job_id: jobId

        });

    } catch (error) {

        console.error(
            "Create recruiter job error:",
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

        const userId = req.user.user_id;

        const { jobId } = req.params;

        const {
            title,
            description,
            location,
            minimum_cgpa,
            maximum_backlogs,
            salary,
            employment_type,
            application_deadline
        } = req.body;


        // ========================================
        // VALIDATE JOB ID
        // ========================================

        if (!jobId || isNaN(Number(jobId))) {

            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });

        }


        // ========================================
        // VALIDATE TITLE
        // ========================================

        if (
            !title ||
            typeof title !== "string" ||
            title.trim() === ""
        ) {

            return res.status(400).json({
                success: false,
                message: "Job title is required"
            });

        }


        if (title.trim().length > 150) {

            return res.status(400).json({
                success: false,
                message: "Job title cannot exceed 150 characters"
            });

        }


        // ========================================
        // VALIDATE EMPLOYMENT TYPE
        // ========================================

        if (
            employment_type &&
            !ALLOWED_EMPLOYMENT_TYPES.includes(
                employment_type
            )
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid employment type"
            });

        }


        // ========================================
        // VALIDATE CGPA
        // ========================================

        let minimumCgpa = null;

        if (
            minimum_cgpa !== undefined &&
            minimum_cgpa !== null &&
            minimum_cgpa !== ""
        ) {

            minimumCgpa = Number(minimum_cgpa);

            if (
                isNaN(minimumCgpa) ||
                minimumCgpa < 0 ||
                minimumCgpa > 10
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Minimum CGPA must be between 0 and 10"
                });

            }

        }


        // ========================================
        // VALIDATE BACKLOGS
        // ========================================

        let maximumBacklogs = 0;

        if (
            maximum_backlogs !== undefined &&
            maximum_backlogs !== null &&
            maximum_backlogs !== ""
        ) {

            maximumBacklogs = Number(maximum_backlogs);

            if (
                isNaN(maximumBacklogs) ||
                maximumBacklogs < 0 ||
                !Number.isInteger(maximumBacklogs)
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Maximum backlogs must be a non-negative integer"
                });

            }

        }


        // ========================================
        // VALIDATE SALARY
        // ========================================

        let salaryValue = null;

        if (
            salary !== undefined &&
            salary !== null &&
            salary !== ""
        ) {

            salaryValue = Number(salary);

            if (
                isNaN(salaryValue) ||
                salaryValue < 0
            ) {

                return res.status(400).json({
                    success: false,
                    message: "Salary must be a valid non-negative number"
                });

            }

        }


        // ========================================
        // VALIDATE DEADLINE
        // ========================================

        let deadlineValue = null;

        if (
            application_deadline !== undefined &&
            application_deadline !== null &&
            application_deadline !== ""
        ) {

            deadlineValue = application_deadline;

            const deadlineDate = new Date(
                `${application_deadline}T00:00:00`
            );

            if (isNaN(deadlineDate.getTime())) {

                return res.status(400).json({
                    success: false,
                    message: "Invalid application deadline"
                });

            }

        }


        // ========================================
        // UPDATE JOB
        // ========================================

        const affectedRows =
            await updateRecruiterJob(

                userId,

                Number(jobId),

                title.trim(),

                description &&
                typeof description === "string"
                    ? description.trim()
                    : null,

                location &&
                typeof location === "string"
                    ? location.trim()
                    : null,

                minimumCgpa,

                maximumBacklogs,

                salaryValue,

                employment_type || null,

                deadlineValue

            );


        // ========================================
        // JOB NOT FOUND
        // ========================================

        if (affectedRows === 0) {

            return res.status(404).json({
                success: false,
                message: "Job not found or unauthorized"
            });

        }


        // ========================================
        // SUCCESS
        // ========================================

        return res.status(200).json({

            success: true,

            message: "Job updated successfully"

        });

    } catch (error) {

        console.error(
            "Update recruiter job error:",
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

        const userId = req.user.user_id;

        const { jobId } = req.params;


        // ========================================
        // VALIDATE JOB ID
        // ========================================

        if (!jobId || isNaN(Number(jobId))) {

            return res.status(400).json({
                success: false,
                message: "Invalid job ID"
            });

        }


        // ========================================
        // DELETE
        // ========================================

        const affectedRows =
            await deleteRecruiterJob(
                userId,
                Number(jobId)
            );


        if (affectedRows === 0) {

            return res.status(404).json({
                success: false,
                message: "Job not found or unauthorized"
            });

        }


        return res.status(200).json({

            success: true,

            message: "Job deleted successfully"

        });

    } catch (error) {

        console.error(
            "Delete recruiter job error:",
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
// GET RECRUITER APPLICATIONS
// ========================================

const getApplications = async (req, res) => {

    try {

        const userId = req.user.user_id;

        const applications =
            await getRecruiterApplications(userId);

        return res.status(200).json({

            success: true,

            count: applications.length,

            applications

        });

    } catch (error) {

        console.error(
            "Get recruiter applications error:",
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

const changeApplicationStatus = async (
    req,
    res
) => {

    try {

        const userId = req.user.user_id;

        const { applicationId } = req.params;

        const { status } = req.body;


        // ========================================
        // VALIDATE APPLICATION ID
        // ========================================

        if (
            !applicationId ||
            isNaN(Number(applicationId))
        ) {

            return res.status(400).json({
                success: false,
                message: "Invalid application ID"
            });

        }


        // ========================================
        // VALIDATE STATUS
        // ========================================

        if (
            !status ||
            !ALLOWED_APPLICATION_STATUSES.includes(status)
        ) {

            return res.status(400).json({

                success: false,

                message:
                    "Invalid application status. Allowed values: APPLIED, SHORTLISTED, INTERVIEW, SELECTED, REJECTED"

            });

        }


        // ========================================
        // UPDATE STATUS
        // ========================================

        const affectedRows =
            await updateApplicationStatus(

                userId,

                Number(applicationId),

                status

            );


        if (affectedRows === 0) {

            return res.status(404).json({

                success: false,

                message:
                    "Application not found or unauthorized"

            });

        }


        // ========================================
        // SUCCESS
        // ========================================

        return res.status(200).json({

            success: true,

            message:
                "Application status updated successfully",

            application_id:
                Number(applicationId),

            status

        });

    } catch (error) {

        console.error(
            "Update application status error:",
            error
        );

        return res.status(500).json({

            success: false,

            message:
                "Failed to update application status",

            error: error.message

        });

    }

};


// ========================================
// EXPORT
// ========================================

module.exports = {

    getProfile,

    getStats,

    getJobs,

    getJob,

    createJob,

    updateJob,

    deleteJob,

    getApplications,

    changeApplicationStatus

};