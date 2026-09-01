import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import "./JobDetails.css";

function JobDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [applying, setApplying] = useState(false);
    const [applicationMessage, setApplicationMessage] = useState("");
    const [applicationError, setApplicationError] = useState("");


    // =====================================================
    // FETCH JOB DETAILS
    // =====================================================

    useEffect(() => {

        const fetchJob = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await axios.get(
                    `http://localhost:5000/api/jobs/${id}`
                );

                if (response.data?.success && response.data?.job) {

                    setJob(response.data.job);

                } else {

                    setError(
                        response.data?.message ||
                        "Job not found."
                    );

                }

            } catch (err) {

                console.error(
                    "Job details error:",
                    err
                );

                setError(
                    err.response?.data?.message ||
                    "Unable to load job details."
                );

            } finally {

                setLoading(false);

            }

        };

        if (id) {
            fetchJob();
        } else {

            setError("Invalid job ID.");
            setLoading(false);

        }

    }, [id]);


    // =====================================================
    // APPLY FOR JOB
    // =====================================================

    const handleApply = async () => {

        const token = localStorage.getItem("token");

        // ---------------------------------------------
        // USER NOT LOGGED IN
        // ---------------------------------------------

        if (!token) {

            navigate("/login");
            return;

        }


        setApplying(true);
        setApplicationMessage("");
        setApplicationError("");


        try {

            const response = await axios.post(

                `http://localhost:5000/api/applications/apply/${id}`,

                {},

                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }

            );


            if (response.data?.success) {

                setApplicationMessage(
                    response.data.message ||
                    "Application submitted successfully!"
                );


                // Redirect after successful application

                setTimeout(() => {

                    navigate("/dashboard");

                }, 1200);

            } else {

                setApplicationError(
                    response.data?.message ||
                    "Unable to submit application."
                );

            }

        } catch (err) {

            console.error(
                "Apply job error:",
                err
            );


            // ---------------------------------------------
            // INVALID / EXPIRED TOKEN
            // ---------------------------------------------

            if (err.response?.status === 401) {

                localStorage.removeItem("token");

                navigate("/login");

                return;

            }


            // ---------------------------------------------
            // OTHER BACKEND ERRORS
            // ---------------------------------------------

            setApplicationError(
                err.response?.data?.message ||
                "Failed to submit application."
            );

        } finally {

            setApplying(false);

        }

    };


    // =====================================================
    // FORMAT SALARY
    // =====================================================

    const formatSalary = (salary) => {

        if (
            salary === null ||
            salary === undefined ||
            salary === ""
        ) {

            return "Not specified";

        }

        const numericSalary = Number(salary);

        if (isNaN(numericSalary)) {

            return "Not specified";

        }

        return `₹${numericSalary.toLocaleString("en-IN")}`;

    };


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "Not specified";
        }

        const formattedDate = new Date(date);

        if (isNaN(formattedDate.getTime())) {
            return "Not specified";
        }

        return formattedDate.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="job-details-loading">

                <div className="loader"></div>

                <p>
                    Loading job details...
                </p>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error || !job) {

        return (

            <div className="job-details-error">

                <h2>
                    Something went wrong
                </h2>

                <p>
                    {error || "Job not found."}
                </p>

                <button
                    onClick={() => navigate("/jobs")}
                >
                    ← Back to Jobs
                </button>

            </div>

        );

    }


    // =====================================================
    // JOB DETAILS PAGE
    // =====================================================

    return (

        <main className="job-details-page">


            {/* =================================================
                BACK BUTTON
            ================================================= */}

            <button
                className="back-btn"
                onClick={() => navigate("/jobs")}
            >
                ← Back to Jobs
            </button>


            {/* =================================================
                JOB HEADER
            ================================================= */}

            <section className="job-details-header">

                <div>

                    {job.employment_type && (

                        <span className="job-type">
                            {job.employment_type}
                        </span>

                    )}


                    <h1>
                        {job.title || "Untitled Job"}
                    </h1>


                    <h2>
                        {job.company_name ||
                            "Company information unavailable"}
                    </h2>


                    <p className="job-location">

                        📍{" "}

                        {job.location ||
                            "Location not specified"}

                    </p>

                </div>

            </section>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <section className="job-details-content">


                {/* =================================================
                    LEFT CONTENT
                ================================================= */}

                <div className="job-details-main">


                    {/* =================================================
                        JOB DESCRIPTION
                    ================================================= */}

                    <div className="details-section">

                        <h2>
                            Job Description
                        </h2>

                        <p>
                            {job.description ||
                                "No job description has been provided."}
                        </p>

                    </div>


                    {/* =================================================
                        ELIGIBILITY
                    ================================================= */}

                    <div className="details-section">

                        <h2>
                            Eligibility Criteria
                        </h2>


                        <div className="eligibility-grid">


                            {/* MINIMUM CGPA */}

                            <div>

                                <span>
                                    Minimum CGPA
                                </span>

                                <strong>

                                    {job.minimum_cgpa !== null &&
                                    job.minimum_cgpa !== undefined &&
                                    job.minimum_cgpa !== ""
                                        ? job.minimum_cgpa
                                        : "Not specified"}

                                </strong>

                            </div>


                            {/* MAXIMUM BACKLOGS */}

                            <div>

                                <span>
                                    Maximum Backlogs
                                </span>

                                <strong>

                                    {job.maximum_backlogs !== null &&
                                    job.maximum_backlogs !== undefined
                                        ? job.maximum_backlogs
                                        : "Not specified"}

                                </strong>

                            </div>


                        </div>

                    </div>


                    {/* =================================================
                        COMPANY INFORMATION
                    ================================================= */}

                    <div className="details-section">

                        <h2>
                            Company
                        </h2>


                        <p>

                            {job.company_description ||
                                "Company information is not available."}

                        </p>


                        {job.website && (

                            <a
                                href={job.website}
                                target="_blank"
                                rel="noreferrer"
                                className="company-link"
                            >
                                Visit Company Website ↗
                            </a>

                        )}

                    </div>


                </div>


                {/* =================================================
                    RIGHT SIDEBAR
                ================================================= */}

                <aside className="job-details-sidebar">


                    <div className="apply-card">


                        <h3>
                            Job Overview
                        </h3>


                        {/* =================================================
                            SALARY
                        ================================================= */}

                        <div className="overview-item">

                            <span>
                                💰 Salary
                            </span>

                            <strong>
                                {formatSalary(job.salary)}
                            </strong>

                        </div>


                        {/* =================================================
                            LOCATION
                        ================================================= */}

                        <div className="overview-item">

                            <span>
                                📍 Location
                            </span>

                            <strong>

                                {job.location ||
                                    "Not specified"}

                            </strong>

                        </div>


                        {/* =================================================
                            EMPLOYMENT TYPE
                        ================================================= */}

                        <div className="overview-item">

                            <span>
                                💼 Employment
                            </span>

                            <strong>

                                {job.employment_type ||
                                    "Not specified"}

                            </strong>

                        </div>


                        {/* =================================================
                            APPLICATION DEADLINE
                        ================================================= */}

                        <div className="overview-item">

                            <span>
                                📅 Deadline
                            </span>

                            <strong>
                                {formatDate(
                                    job.application_deadline
                                )}
                            </strong>

                        </div>


                        {/* =================================================
                            SUCCESS MESSAGE
                        ================================================= */}

                        {applicationMessage && (

                            <div className="application-success">

                                ✅ {applicationMessage}

                            </div>

                        )}


                        {/* =================================================
                            ERROR MESSAGE
                        ================================================= */}

                        {applicationError && (

                            <div className="application-error">

                                ❌ {applicationError}

                            </div>

                        )}


                        {/* =================================================
                            APPLY BUTTON
                        ================================================= */}

                        <button
                            className="apply-details-btn"
                            onClick={handleApply}
                            disabled={
                                applying ||
                                !!applicationMessage
                            }
                        >

                            {applying
                                ? "Submitting..."
                                : applicationMessage
                                    ? "Application Submitted ✓"
                                    : "Apply Now →"}

                        </button>


                    </div>


                </aside>


            </section>


        </main>

    );

}

export default JobDetails;