import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import "./RecruiterJobDetails.css";

const API_URL = "http://localhost:5000/api/recruiter/jobs";

function RecruiterJobDetails() {

    const navigate = useNavigate();

    const { jobId } = useParams();

    const [job, setJob] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [deleting, setDeleting] = useState(false);


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {

        return localStorage.getItem("token");

    };


    // ========================================
    // FETCH JOB DETAILS
    // ========================================

    const fetchJob = async () => {

        const token = getToken();


        if (!token) {

            navigate("/login");

            return;

        }


        try {

            setLoading(true);

            setError("");


            const response = await axios.get(
                `${API_URL}/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setJob(response.data.job);

            } else {

                setError(
                    response.data.message ||
                    "Unable to load job details."
                );

            }


        } catch (err) {

            console.error(
                "Recruiter job details error:",
                err
            );


            // ========================================
            // UNAUTHORIZED
            // ========================================

            if (
                err.response?.status === 401
            ) {

                localStorage.removeItem("token");

                navigate("/login");

                return;

            }


            // ========================================
            // FORBIDDEN
            // ========================================

            if (
                err.response?.status === 403
            ) {

                setError(
                    "Recruiter access required."
                );

                return;

            }


            // ========================================
            // NOT FOUND
            // ========================================

            if (
                err.response?.status === 404
            ) {

                setError(
                    "Job not found or you are not authorized to view it."
                );

                return;

            }


            setError(
                err.response?.data?.message ||
                "Failed to load job details."
            );


        } finally {

            setLoading(false);

        }

    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchJob();

    }, [jobId,navigate]);


    // ========================================
    // EDIT JOB
    // ========================================

    const handleEdit = () => {

        navigate("/recruiter/jobs");

    };


    // ========================================
    // DELETE JOB
    // ========================================

    const handleDelete = async () => {

        const token = getToken();


        if (!token) {

            navigate("/login");

            return;

        }


        const confirmed = window.confirm(
            "Are you sure you want to delete this job?"
        );


        if (!confirmed) {

            return;

        }


        try {

            setDeleting(true);

            setError("");


            const response = await axios.delete(
                `${API_URL}/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                navigate("/recruiter/jobs");

            } else {

                setError(
                    response.data.message ||
                    "Failed to delete job."
                );

            }


        } catch (err) {

            console.error(
                "Delete recruiter job error:",
                err
            );


            if (
                err.response?.status === 401
            ) {

                localStorage.removeItem("token");

                navigate("/login");

                return;

            }


            if (
                err.response?.status === 403
            ) {

                setError(
                    "Recruiter access required."
                );

                return;

            }


            setError(
                err.response?.data?.message ||
                "Failed to delete job."
            );


        } finally {

            setDeleting(false);

        }

    };


    // ========================================
    // FORMAT DATE
    // ========================================

    const formatDate = (date) => {

        if (!date) {

            return "Not specified";

        }


        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );

    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (

            <main className="recruiter-job-details-page">

                <div className="recruiter-job-details-loading">

                    <h2>
                        Loading Job Details...
                    </h2>

                    <p>
                        Please wait.
                    </p>

                </div>

            </main>

        );

    }


    // ========================================
    // ERROR
    // ========================================

    if (error && !job) {

        return (

            <main className="recruiter-job-details-page">

                <div className="recruiter-job-details-error-box">

                    <div className="details-error-icon">
                        ⚠️
                    </div>

                    <h2>
                        Unable to Load Job
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/recruiter/jobs")
                        }
                    >
                        ← Back to Jobs
                    </button>

                </div>

            </main>

        );

    }


    // ========================================
    // PAGE
    // ========================================

    return (

        <main className="recruiter-job-details-page">


            {/* ========================================
                HEADER
            ======================================== */}

            <header className="recruiter-job-details-header">

                <div>

                    <span className="details-label">
                        RECRUITER PANEL
                    </span>

                    <h1>
                        Job Details
                    </h1>

                    <p>
                        View and manage your job opportunity.
                    </p>

                </div>


                <div className="details-header-actions">

                    <button
                        type="button"
                        className="details-dashboard-btn"
                        onClick={() =>
                            navigate("/recruiter")
                        }
                    >
                        ← Dashboard
                    </button>

                    <button
                        type="button"
                        className="details-jobs-btn"
                        onClick={() =>
                            navigate("/recruiter/jobs")
                        }
                    >
                        My Jobs
                    </button>

                </div>

            </header>


            {/* ========================================
                ERROR
            ======================================== */}

            {error && (

                <div className="details-error-message">

                    ❌ {error}

                </div>

            )}


            {/* ========================================
                JOB HERO
            ======================================== */}

            {job && (

                <>

                    <section className="job-details-hero">

                        <div className="job-details-hero-content">

                            <span className="job-details-badge">
                                {job.employment_type ||
                                    "JOB"}
                            </span>

                            <h2>
                                {job.title}
                            </h2>

                            <p className="job-company">
                                🏢{" "}
                                {job.company_name ||
                                    "Your Company"}
                            </p>

                            <p className="job-location">
                                📍{" "}
                                {job.location ||
                                    "Location not specified"}
                            </p>

                        </div>


                        <div className="job-details-hero-actions">

                            <button
                                type="button"
                                className="details-edit-btn"
                                onClick={handleEdit}
                            >
                                ✏️ Edit Job
                            </button>

                            <button
                                type="button"
                                className="details-delete-btn"
                                onClick={handleDelete}
                                disabled={deleting}
                            >
                                {deleting
                                    ? "Deleting..."
                                    : "🗑️ Delete Job"}
                            </button>

                        </div>

                    </section>


                    {/* ========================================
                        JOB INFORMATION
                    ======================================== */}

                    <section className="job-details-content">


                        {/* BASIC INFORMATION */}

                        <div className="job-details-card">

                            <div className="details-card-heading">

                                <span>
                                    📋
                                </span>

                                <div>

                                    <h3>
                                        Job Information
                                    </h3>

                                    <p>
                                        Important details about this
                                        job opportunity.
                                    </p>

                                </div>

                            </div>


                            <div className="job-info-grid">


                                <div className="job-info-item">

                                    <span>
                                        💼 Employment Type
                                    </span>

                                    <strong>
                                        {job.employment_type ||
                                            "Not specified"}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        📍 Location
                                    </span>

                                    <strong>
                                        {job.location ||
                                            "Not specified"}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        🎓 Minimum CGPA
                                    </span>

                                    <strong>
                                        {job.minimum_cgpa ??
                                            "No minimum"}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        🚫 Maximum Backlogs
                                    </span>

                                    <strong>
                                        {job.maximum_backlogs ??
                                            0}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        💰 Salary
                                    </span>

                                    <strong>

                                        {job.salary
                                            ? `₹${Number(
                                                job.salary
                                            ).toLocaleString(
                                                "en-IN"
                                            )}`
                                            : "Not specified"}

                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        📅 Application Deadline
                                    </span>

                                    <strong>
                                        {formatDate(
                                            job.application_deadline
                                        )}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        🕒 Created On
                                    </span>

                                    <strong>
                                        {formatDate(
                                            job.created_at
                                        )}
                                    </strong>

                                </div>


                                <div className="job-info-item">

                                    <span>
                                        🆔 Job ID
                                    </span>

                                    <strong>
                                        #{job.job_id}
                                    </strong>

                                </div>

                            </div>

                        </div>


                        {/* DESCRIPTION */}

                        <div className="job-details-card">

                            <div className="details-card-heading">

                                <span>
                                    📝
                                </span>

                                <div>

                                    <h3>
                                        Job Description
                                    </h3>

                                    <p>
                                        Description visible to
                                        students.
                                    </p>

                                </div>

                            </div>


                            <div className="job-description-content">

                                {job.description ? (

                                    <p>
                                        {job.description}
                                    </p>

                                ) : (

                                    <p className="no-description">
                                        No job description has been
                                        added for this position.
                                    </p>

                                )}

                            </div>

                        </div>


                        {/* COMPANY */}

                        <div className="job-details-card">

                            <div className="details-card-heading">

                                <span>
                                    🏢
                                </span>

                                <div>

                                    <h3>
                                        Company
                                    </h3>

                                    <p>
                                        Company associated with this
                                        job.
                                    </p>

                                </div>

                            </div>


                            <div className="company-details">

                                <h3>
                                    {job.company_name ||
                                        "Your Company"}
                                </h3>

                                <p>
                                    This job opportunity is posted
                                    under your registered company.
                                </p>

                            </div>

                        </div>


                    </section>


                    {/* ========================================
                        BOTTOM ACTIONS
                    ======================================== */}

                    <section className="job-details-bottom-actions">

                        <button
                            type="button"
                            onClick={() =>
                                navigate("/recruiter/jobs")
                            }
                        >
                            ← Back to My Jobs
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/recruiter/applications"
                                )
                            }
                        >
                            View Applications →
                        </button>

                    </section>

                </>

            )}

        </main>

    );

}

export default RecruiterJobDetails;