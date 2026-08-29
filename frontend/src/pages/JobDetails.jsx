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

    // ========================================
    // FETCH JOB DETAILS
    // ========================================

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const response = await axios.get(
                    `http://localhost:5000/api/jobs/${id}`
                );

                if (response.data.success) {
                    setJob(response.data.job);
                } else {
                    setError("Job not found");
                }

            } catch (err) {
                console.error("Job details error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load job details."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);


    // ========================================
    // APPLY FOR JOB
    // ========================================

    const handleApply = async () => {

        const token = localStorage.getItem("token");

        // User not logged in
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

            if (response.data.success) {

                setApplicationMessage(
                    response.data.message ||
                    "Application submitted successfully!"
                );

                // Go to dashboard after successful application
                setTimeout(() => {
                    navigate("/dashboard");
                }, 1200);
            }

        } catch (err) {

            console.error("Apply job error:", err);

            // Unauthorized
            if (err.response?.status === 401) {

                localStorage.removeItem("token");

                navigate("/login");

                return;
            }

            setApplicationError(
                err.response?.data?.message ||
                "Failed to submit application"
            );

        } finally {
            setApplying(false);
        }
    };


    // ========================================
    // LOADING
    // ========================================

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


    // ========================================
    // ERROR
    // ========================================

    if (error) {
        return (
            <div className="job-details-error">

                <h2>
                    Something went wrong
                </h2>

                <p>
                    {error}
                </p>

                <button
                    onClick={() => navigate("/jobs")}
                >
                    Back to Jobs
                </button>

            </div>
        );
    }


    // ========================================
    // JOB DETAILS PAGE
    // ========================================

    return (
        <main className="job-details-page">

            {/* ========================================
                BACK BUTTON
            ======================================== */}

            <button
                className="back-btn"
                onClick={() => navigate("/jobs")}
            >
                ← Back to Jobs
            </button>


            {/* ========================================
                JOB HEADER
            ======================================== */}

            <section className="job-details-header">

                <div>

                    <span className="job-type">
                        {job.employment_type}
                    </span>

                    <h1>
                        {job.title}
                    </h1>

                    <h2>
                        {job.company_name}
                    </h2>

                    <p className="job-location">
                        📍 {job.location}
                    </p>

                </div>

            </section>


            {/* ========================================
                MAIN CONTENT
            ======================================== */}

            <section className="job-details-content">


                {/* ========================================
                    LEFT SIDE
                ======================================== */}

                <div className="job-details-main">


                    {/* JOB DESCRIPTION */}

                    <div className="details-section">

                        <h2>
                            Job Description
                        </h2>

                        <p>
                            {job.description}
                        </p>

                    </div>


                    {/* ELIGIBILITY */}

                    <div className="details-section">

                        <h2>
                            Eligibility Criteria
                        </h2>

                        <div className="eligibility-grid">

                            <div>

                                <span>
                                    Minimum CGPA
                                </span>

                                <strong>
                                    {job.minimum_cgpa}
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Maximum Backlogs
                                </span>

                                <strong>
                                    {job.maximum_backlogs}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* COMPANY */}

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


                {/* ========================================
                    RIGHT SIDEBAR
                ======================================== */}

                <aside className="job-details-sidebar">

                    <div className="apply-card">

                        <h3>
                            Job Overview
                        </h3>


                        {/* SALARY */}

                        <div className="overview-item">

                            <span>
                                💰 Salary
                            </span>

                            <strong>
                                ₹
                                {Number(job.salary)
                                    .toLocaleString("en-IN")}
                            </strong>

                        </div>


                        {/* LOCATION */}

                        <div className="overview-item">

                            <span>
                                📍 Location
                            </span>

                            <strong>
                                {job.location}
                            </strong>

                        </div>


                        {/* EMPLOYMENT */}

                        <div className="overview-item">

                            <span>
                                💼 Employment
                            </span>

                            <strong>
                                {job.employment_type}
                            </strong>

                        </div>


                        {/* DEADLINE */}

                        <div className="overview-item">

                            <span>
                                📅 Deadline
                            </span>

                            <strong>
                                {new Date(
                                    job.application_deadline
                                ).toLocaleDateString("en-IN")}
                            </strong>

                        </div>


                        {/* ========================================
                            SUCCESS MESSAGE
                        ======================================== */}

                        {applicationMessage && (

                            <div
                                className="application-success"
                            >
                                ✅ {applicationMessage}
                            </div>

                        )}


                        {/* ========================================
                            ERROR MESSAGE
                        ======================================== */}

                        {applicationError && (

                            <div
                                className="application-error"
                            >
                                ❌ {applicationError}
                            </div>

                        )}


                        {/* ========================================
                            APPLY BUTTON
                        ======================================== */}

                        <button
                            className="apply-details-btn"
                            onClick={handleApply}
                            disabled={applying}
                        >

                            {applying
                                ? "Submitting..."
                                : "Apply Now →"}

                        </button>

                    </div>

                </aside>

            </section>

        </main>
    );
}

export default JobDetails;