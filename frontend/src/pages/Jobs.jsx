import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Jobs.css";

const API_URL = "http://localhost:5000/api/jobs";

function Jobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };

    // ========================================
    // FETCH JOBS
    // ========================================

    useEffect(() => {
        const fetchJobs = async () => {
            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    API_URL,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data.success) {
                    setJobs(response.data.jobs || []);
                } else {
                    setError(
                        response.data.message ||
                        "Unable to load jobs."
                    );
                }

            } catch (err) {
                console.error("Jobs fetch error:", err);

                if (err.response?.status === 401) {
                    localStorage.removeItem("token");
                    navigate("/login");
                    return;
                }

                setError(
                    err.response?.data?.message ||
                    "Failed to load jobs."
                );

            } finally {
                setLoading(false);
            }
        };

        fetchJobs();

    }, [navigate]);

    // ========================================
    // VIEW JOB DETAILS
    // ========================================

    const handleViewJob = (jobId) => {
        navigate(`/jobs/${jobId}`);
    };

    // ========================================
    // FORMAT DATE
    // ========================================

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

    // ========================================
    // FORMAT SALARY
    // ========================================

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

    // ========================================
    // LOADING
    // ========================================

    if (loading) {
        return (
            <main className="jobs-page">

                <div className="jobs-loading">

                    <div className="jobs-loader"></div>

                    <h2>
                        Loading Jobs...
                    </h2>

                    <p>
                        Finding opportunities for you.
                    </p>

                </div>

            </main>
        );
    }

    // ========================================
    // ERROR
    // ========================================

    if (error) {
        return (
            <main className="jobs-page">

                <div className="jobs-error">

                    <div className="jobs-error-icon">
                        ⚠️
                    </div>

                    <h2>
                        Unable to Load Jobs
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                    >
                        Try Again
                    </button>

                </div>

            </main>
        );
    }

    // ========================================
    // PAGE
    // ========================================

    return (
        <main className="jobs-page">

            {/* ========================================
                HEADER
            ======================================== */}

            <section className="jobs-header">

                <div className="jobs-header-content">

                    <span className="jobs-label">
                        CAREER OPPORTUNITIES
                    </span>

                    <h1>
                        Find Your Next Opportunity
                    </h1>

                    <p>
                        Explore jobs and placement opportunities
                        that can help you build your career.
                    </p>

                </div>

                <button
                    type="button"
                    className="jobs-dashboard-btn"
                    onClick={() =>
                        navigate("/dashboard")
                    }
                >
                    ← Dashboard
                </button>

            </section>


            {/* ========================================
                JOB COUNT
            ======================================== */}

            <section className="jobs-summary">

                <div>

                    <span>
                        AVAILABLE OPPORTUNITIES
                    </span>

                    <h2>
                        {jobs.length}
                    </h2>

                </div>

                <p>
                    Jobs currently available on
                    Smart Placement Platform
                </p>

            </section>


            {/* ========================================
                JOB LIST
            ======================================== */}

            <section className="jobs-list-section">

                {jobs.length === 0 ? (

                    <div className="jobs-empty">

                        <div className="jobs-empty-icon">
                            🔍
                        </div>

                        <h2>
                            No Jobs Available
                        </h2>

                        <p>
                            There are no job opportunities
                            available right now. Please check
                            again later.
                        </p>

                    </div>

                ) : (

                    <div className="jobs-grid">

                        {jobs.map((job) => (

                            <article
                                className="job-card"
                                key={job.job_id}
                            >

                                {/* CARD TOP */}

                                <div className="job-card-top">

                                    <div className="job-company-icon">
                                        🏢
                                    </div>

                                    <div className="job-card-heading">

                                        <h2>
                                            {job.title}
                                        </h2>

                                        <p>
                                            {job.company_name ||
                                                "Company"}
                                        </p>

                                    </div>

                                </div>


                                {/* EMPLOYMENT TYPE */}

                                <div className="job-type">

                                    {job.employment_type ||
                                        "JOB"}

                                </div>


                                {/* JOB DETAILS */}

                                <div className="job-card-details">

                                    <div>
                                        <span>📍</span>

                                        <p>
                                            {job.location ||
                                                "Location not specified"}
                                        </p>
                                    </div>

                                    <div>
                                        <span>💰</span>

                                        <p>
                                            {formatSalary(
                                                job.salary
                                            )}
                                        </p>
                                    </div>

                                    <div>
                                        <span>🎓</span>

                                        <p>
                                            Minimum CGPA:{" "}
                                            {job.minimum_cgpa ??
                                                "No minimum"}
                                        </p>
                                    </div>

                                    <div>
                                        <span>🚫</span>

                                        <p>
                                            Backlogs allowed:{" "}
                                            {job.maximum_backlogs ??
                                                0}
                                        </p>
                                    </div>

                                </div>


                                {/* DESCRIPTION */}

                                <div className="job-card-description">

                                    <p>
                                        {job.description
                                            ? job.description.length >
                                              150
                                                ? `${job.description.substring(
                                                      0,
                                                      150
                                                  )}...`
                                                : job.description
                                            : "No description available."}
                                    </p>

                                </div>


                                {/* DEADLINE */}

                                <div className="job-card-deadline">

                                    <span>
                                        📅 Application Deadline
                                    </span>

                                    <strong>
                                        {formatDate(
                                            job.application_deadline
                                        )}
                                    </strong>

                                </div>


                                {/* ACTION */}

                                <button
                                    type="button"
                                    className="view-job-btn"
                                    onClick={() =>
                                        handleViewJob(
                                            job.job_id
                                        )
                                    }
                                >
                                    View Job Details →
                                </button>

                            </article>

                        ))}

                    </div>

                )}

            </section>

        </main>
    );
}

export default Jobs;