import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./RecruiterApplications.css";

const API_URL = "http://localhost:5000/api/recruiter/applications";

function RecruiterApplications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [updatingId, setUpdatingId] = useState(null);


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH APPLICATIONS
    // ========================================

    const fetchApplications = async () => {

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

                setApplications(
                    response.data.applications || []
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to load applications."
                );

            }

        } catch (err) {

            console.error(
                "Fetch recruiter applications error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");

                navigate("/login");

                return;
            }

            if (err.response?.status === 403) {

                setError(
                    "Recruiter access required."
                );

                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to load applications."
            );

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchApplications();

    }, []);


    // ========================================
    // UPDATE APPLICATION STATUS
    // ========================================

    const handleStatusChange = async (
        applicationId,
        newStatus
    ) => {

        const token = getToken();

        if (!token) {

            navigate("/login");

            return;
        }

        try {

            setUpdatingId(applicationId);
            setError("");

            const response = await axios.put(
                `${API_URL}/${applicationId}/status`,
                {
                    status: newStatus
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setApplications(
                    (previousApplications) =>
                        previousApplications.map(
                            (application) =>
                                application.application_id ===
                                applicationId
                                    ? {
                                        ...application,
                                        status: newStatus
                                    }
                                    : application
                        )
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to update application status."
                );

            }

        } catch (err) {

            console.error(
                "Update application status error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");

                navigate("/login");

                return;
            }

            if (err.response?.status === 403) {

                setError(
                    "Recruiter access required."
                );

                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to update application status."
            );

        } finally {

            setUpdatingId(null);

        }
    };


    // ========================================
    // FORMAT DATE
    // ========================================

    const formatDate = (date) => {

        if (!date) {
            return "Not specified";
        }

        const formattedDate =
            new Date(date).toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            );

        return formattedDate;
    };


    // ========================================
    // STATUS CLASS
    // ========================================

    const getStatusClass = (status) => {

        switch (status) {

            case "APPLIED":
                return "status-applied";

            case "SHORTLISTED":
                return "status-shortlisted";

            case "INTERVIEW":
                return "status-interview";

            case "SELECTED":
                return "status-selected";

            case "REJECTED":
                return "status-rejected";

            default:
                return "status-default";
        }
    };


    // ========================================
    // STATUS LABEL
    // ========================================

    const getStatusLabel = (status) => {

        switch (status) {

            case "APPLIED":
                return "Applied";

            case "SHORTLISTED":
                return "Shortlisted";

            case "INTERVIEW":
                return "Interview";

            case "SELECTED":
                return "Selected";

            case "REJECTED":
                return "Rejected";

            default:
                return status || "Unknown";
        }
    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (

            <main className="recruiter-applications-page">

                <div className="recruiter-applications-loading">

                    <h2>
                        Loading Applications...
                    </h2>

                    <p>
                        Please wait.
                    </p>

                </div>

            </main>

        );
    }


    // ========================================
    // PAGE
    // ========================================

    return (

        <main className="recruiter-applications-page">


            {/* ========================================
                HEADER
            ======================================== */}

            <header className="recruiter-applications-header">

                <div>

                    <span className="applications-label">
                        RECRUITER PANEL
                    </span>

                    <h1>
                        Applications
                    </h1>

                    <p>
                        Review and manage applications
                        received for your jobs.
                    </p>

                </div>


                <div className="applications-header-actions">

                    <button
                        type="button"
                        className="applications-dashboard-btn"
                        onClick={() =>
                            navigate("/recruiter/dashboard")
                        }
                    >
                        ← Dashboard
                    </button>


                    <button
                        type="button"
                        className="applications-jobs-btn"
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

                <div className="recruiter-applications-error">

                    ❌ {error}

                </div>

            )}


            {/* ========================================
                SUMMARY
            ======================================== */}

            <section className="applications-summary">


                {/* TOTAL */}

                <div className="applications-summary-card">

                    <span>
                        📋
                    </span>

                    <div>

                        <p>
                            Total Applications
                        </p>

                        <h2>
                            {applications.length}
                        </h2>

                    </div>

                </div>


                {/* SHORTLISTED */}

                <div className="applications-summary-card">

                    <span>
                        ⭐
                    </span>

                    <div>

                        <p>
                            Shortlisted
                        </p>

                        <h2>
                            {
                                applications.filter(
                                    (application) =>
                                        application.status ===
                                        "SHORTLISTED"
                                ).length
                            }
                        </h2>

                    </div>

                </div>


                {/* INTERVIEW */}

                <div className="applications-summary-card">

                    <span>
                        🎤
                    </span>

                    <div>

                        <p>
                            Interview
                        </p>

                        <h2>
                            {
                                applications.filter(
                                    (application) =>
                                        application.status ===
                                        "INTERVIEW"
                                ).length
                            }
                        </h2>

                    </div>

                </div>


                {/* SELECTED */}

                <div className="applications-summary-card">

                    <span>
                        🎯
                    </span>

                    <div>

                        <p>
                            Selected
                        </p>

                        <h2>
                            {
                                applications.filter(
                                    (application) =>
                                        application.status ===
                                        "SELECTED"
                                ).length
                            }
                        </h2>

                    </div>

                </div>


                {/* REJECTED */}

                <div className="applications-summary-card">

                    <span>
                        ❌
                    </span>

                    <div>

                        <p>
                            Rejected
                        </p>

                        <h2>
                            {
                                applications.filter(
                                    (application) =>
                                        application.status ===
                                        "REJECTED"
                                ).length
                            }
                        </h2>

                    </div>

                </div>

            </section>


            {/* ========================================
                APPLICATION LIST
            ======================================== */}

            <section className="applications-list-section">

                <div className="applications-list-heading">

                    <div>

                        <h2>
                            Student Applications
                        </h2>

                        <p>
                            Review candidates and update
                            their application status.
                        </p>

                    </div>

                </div>


                {/* ========================================
                    NO APPLICATIONS
                ======================================== */}

                {applications.length === 0 ? (

                    <div className="no-applications-box">

                        <div className="no-applications-icon">
                            📋
                        </div>

                        <h3>
                            No Applications Yet
                        </h3>

                        <p>
                            You have not received any
                            applications for your jobs yet.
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

                ) : (


                    /* ========================================
                        APPLICATION CARDS
                    ======================================== */

                    <div className="recruiter-application-cards">

                        {applications.map(
                            (application) => (

                                <article
                                    className="recruiter-application-card"
                                    key={
                                        application.application_id
                                    }
                                >


                                    {/* ========================================
                                        CARD HEADER
                                    ======================================== */}

                                    <div className="application-card-header">

                                        <div>

                                            <span className="application-job-label">
                                                JOB APPLICATION
                                            </span>

                                            <h3>
                                                {
                                                    application.job_title ||
                                                    "Job"
                                                }
                                            </h3>

                                            <p>
                                                Application ID: #
                                                {
                                                    application.application_id
                                                }
                                            </p>

                                        </div>


                                        <span
                                            className={`application-status ${getStatusClass(
                                                application.status
                                            )}`}
                                        >
                                            {
                                                getStatusLabel(
                                                    application.status
                                                )
                                            }
                                        </span>

                                    </div>


                                    {/* ========================================
                                        STUDENT INFORMATION
                                    ======================================== */}

                                    <div className="application-student-section">

                                        <div className="student-heading">

                                            <span>
                                                👤
                                            </span>

                                            <div>

                                                <h4>
                                                    {
                                                        application.student_name ||
                                                        "Student"
                                                    }
                                                </h4>

                                                <p>
                                                    {
                                                        application.student_email ||
                                                        "Email not available"
                                                    }
                                                </p>

                                            </div>

                                        </div>


                                        <div className="student-info-grid">


                                            {/* COLLEGE */}

                                            <div className="student-info-item">

                                                <span>
                                                    🎓 College
                                                </span>

                                                <strong>
                                                    {
                                                        application.college ||
                                                        "Not specified"
                                                    }
                                                </strong>

                                            </div>


                                            {/* BRANCH */}

                                            <div className="student-info-item">

                                                <span>
                                                    💻 Branch
                                                </span>

                                                <strong>
                                                    {
                                                        application.branch ||
                                                        "Not specified"
                                                    }
                                                </strong>

                                            </div>


                                            {/* CGPA */}

                                            <div className="student-info-item">

                                                <span>
                                                    📊 CGPA
                                                </span>

                                                <strong>
                                                    {
                                                        application.cgpa ??
                                                        "Not specified"
                                                    }
                                                </strong>

                                            </div>


                                            {/* BACKLOGS */}

                                            <div className="student-info-item">

                                                <span>
                                                    🚫 Backlogs
                                                </span>

                                                <strong>
                                                    {
                                                        application.backlogs ??
                                                        0
                                                    }
                                                </strong>

                                            </div>


                                            {/* GRADUATION YEAR */}

                                            <div className="student-info-item">

                                                <span>
                                                    🎓 Graduation Year
                                                </span>

                                                <strong>
                                                    {
                                                        application.graduation_year ||
                                                        "Not specified"
                                                    }
                                                </strong>

                                            </div>


                                            {/* APPLIED DATE */}

                                            <div className="student-info-item">

                                                <span>
                                                    📅 Applied On
                                                </span>

                                                <strong>
                                                    {
                                                        formatDate(
                                                            application.applied_at
                                                        )
                                                    }
                                                </strong>

                                            </div>

                                        </div>

                                    </div>


                                    {/* ========================================
                                        LINKS
                                    ======================================== */}

                                    <div className="application-links">

                                        <div>

                                            <span>
                                                🔗 Student Links
                                            </span>

                                        </div>


                                        <div className="application-link-buttons">


                                            {/* GITHUB */}

                                            {application.github_url ? (

                                                <a
                                                    href={
                                                        application.github_url
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    GitHub
                                                </a>

                                            ) : (

                                                <span className="link-disabled">
                                                    GitHub not added
                                                </span>

                                            )}


                                            {/* LINKEDIN */}

                                            {application.linkedin_url ? (

                                                <a
                                                    href={
                                                        application.linkedin_url
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    LinkedIn
                                                </a>

                                            ) : (

                                                <span className="link-disabled">
                                                    LinkedIn not added
                                                </span>

                                            )}


                                            {/* RESUME */}

                                            {application.resume_url ? (

                                                <a
                                                    href={
                                                        application.resume_url
                                                    }
                                                    target="_blank"
                                                    rel="noreferrer"
                                                >
                                                    Resume
                                                </a>

                                            ) : (

                                                <span className="link-disabled">
                                                    Resume not added
                                                </span>

                                            )}

                                        </div>

                                    </div>


                                    {/* ========================================
                                        STATUS ACTIONS
                                    ======================================== */}

                                    <div className="application-status-section">

                                        <div>

                                            <span>
                                                Update Application Status
                                            </span>

                                            <p>
                                                Change the candidate's
                                                current application status.
                                            </p>

                                        </div>


                                        <select
                                            value={
                                                application.status ||
                                                "APPLIED"
                                            }
                                            disabled={
                                                updatingId ===
                                                application.application_id
                                            }
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    application.application_id,
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="APPLIED">
                                                Applied
                                            </option>

                                            <option value="SHORTLISTED">
                                                Shortlisted
                                            </option>

                                            <option value="INTERVIEW">
                                                Interview
                                            </option>

                                            <option value="REJECTED">
                                                Rejected
                                            </option>

                                            <option value="SELECTED">
                                                Selected
                                            </option>

                                        </select>

                                    </div>


                                    {/* ========================================
                                        FOOTER
                                    ======================================== */}

                                    <div className="application-card-footer">

                                        <span>
                                            Job ID: #
                                            {
                                                application.job_id
                                            }
                                        </span>

                                        <span>
                                            Student ID: #
                                            {
                                                application.student_id
                                            }
                                        </span>

                                    </div>

                                </article>

                            )
                        )}

                    </div>

                )}

            </section>

        </main>

    );
}


export default RecruiterApplications;