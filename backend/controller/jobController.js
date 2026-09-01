const {
    getAllJobs,
    getJobById
} = require("../models/jobModel");


// ========================================
// GET ALL JOBS
// ========================================

const getJobs = async (req, res) => {

    try {

        const {
            search,
            location,
            employment_type,
            minimum_cgpa,
            min_salary
        } = req.query;


        const filters = {
            search,
            location,
            employment_type,
            minimum_cgpa,
            min_salary
        };


        const jobs = await getAllJobs(filters);


        return res.status(200).json({

            success: true,

            count: jobs.length,

            jobs

        });

    } catch (error) {

        console.error(
            "Get jobs error:",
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
// GET JOB BY ID
// ========================================

const getJob = async (req, res) => {

    try {

        const { id } = req.params;


        const job = await getJobById(id);


        if (!job) {

            return res.status(404).json({

                success: false,

                message: "Job not found"

            });
        }


        return res.status(200).json({

            success: true,

            job

        });

    } catch (error) {

        console.error(
            "Get job error:",
            error
        );


        return res.status(500).json({

            success: false,

            message: "Failed to fetch job",

            error: error.message

        });
    }
};


module.exports = {
    getJobs,
    getJob
};
