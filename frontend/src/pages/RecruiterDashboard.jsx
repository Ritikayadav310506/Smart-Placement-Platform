import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./RecruiterDashboard.css";

function RecruiterDashboard() {

    const navigate = useNavigate();

    // ========================================
    // STATE
    // ========================================

    const [user, setUser] = useState(null);

    const [jobs, setJobs] = useState([]);

    const [stats, setStats] = useState({
        total_jobs: 0,
        total_applications: 0,
        selected_students: 0
    });

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");


    // ========================================
    // GET LOGGED-IN USER
    // FETCH JOBS
    // FETCH STATS
    // ========================================

    useEffect(() => {

        const token = localStorage.getItem("token");


        // No token
        if (!token) {

            navigate("/login");

            return;
        }


        // ========================================
        // DECODE JWT
        // ========================================

        try {

            const payload = JSON.parse(
                atob(token.split(".")[1])
            );

            setUser(payload);

        } catch (err) {

            console.error(
                "Token error:",
                err
            );

            localStorage.removeItem("token");

            navigate("/login");

            return;
        }


        // ========================================
        // FETCH DATA
        // ========================================

        fetchJobs(token);

        fetchStats(token);

    }, [navigate]);


    // ========================================
    // FETCH RECRUITER JOBS
    // ========================================

    const fetchJobs = async (token) => {

        try {

            setLoading(true);

            setError("");


            const response = await axios.get(
                "http://localhost:5000/api/recruiter/jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setJobs(
                    response.data.jobs || []
                );

            }


        } catch (err) {

            console.error(
                "Recruiter jobs error:",
                err
            );


            setJobs([]);


            // ========================================
            // TOKEN INVALID
            // ========================================

            if (
                err.response?.status === 401
            ) {

                localStorage.removeItem(
                    "token"
                );

                navigate("/login");

                return;
            }


            // ========================================
            // NOT RECRUITER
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
            // OTHER ERROR
            // ========================================

            setError(
                err.response?.data?.message ||
                "Unable to load recruiter jobs."
            );

        } finally {

            setLoading(false);

        }

    };


    // ========================================
    // FETCH RECRUITER STATISTICS
    // ========================================

    const fetchStats = async (token) => {

        try {

            const response = await axios.get(
                "http://localhost:5000/api/recruiter/stats",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setStats(
                    response.data.stats || {
                        total_jobs: 0,
                        total_applications: 0,
                        selected_students: 0
                    }
                );

            }


        } catch (err) {

            console.error(
                "Recruiter stats error:",
                err
            );


            // ========================================
            // TOKEN INVALID
            // ========================================

            if (
                err.response?.status === 401
            ) {

                localStorage.removeItem(
                    "token"
                );

                navigate("/login");

                return;
            }


            // ========================================
            // NOT RECRUITER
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
            // OTHER ERROR
            // ========================================

            setError(
                err.response?.data?.message ||
                "Unable to load recruiter statistics."
            );

        }

    };


    // ========================================
    // LOGOUT
    // ========================================

    const handleLogout = () => {

        localStorage.removeItem(
            "token"
        );

        navigate("/login");

    };


    // ========================================
    // LOADING SCREEN
    // ========================================

    if (loading) {

        return (

            <div className="recruiter-loading">

                <h2>
                    Loading Recruiter Dashboard...
                </h2>

                <p>
                    Please wait...
                </p>

            </div>

        );

    }


    // ========================================
    // DASHBOARD
    // ========================================

    return (

        <main className="recruiter-dashboard">


            {/* ========================================
                HEADER
            ======================================== */}

            <header className="recruiter-header">

                <div>

                    <span className="recruiter-label">
                        RECRUITER PANEL
                    </span>


                    <h1>
                        Recruiter Dashboard
                    </h1>


                    <p>
                        Manage your job opportunities
                        and applications.
                    </p>

                </div>


                {/* HEADER BUTTONS */}

                <div className="recruiter-header-actions">


                    {/* HOME */}

                    <button
                        type="button"
                        className="recruiter-home-btn"
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>


                    {/* LOGOUT */}

                    <button
                        type="button"
                        className="recruiter-logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>



            {/* ========================================
                ERROR
            ======================================== */}

            {error && (

                <div className="recruiter-error">

                    ❌ {error}

                </div>

            )}



            {/* ========================================
                WELCOME SECTION
            ======================================== */}

            <section className="recruiter-welcome">

                <div>

                    <span>
                        WELCOME
                    </span>


                    <h2>
                        Hello, {user?.name || "Recruiter"} 👋
                    </h2>


                    <p>
                        Use your recruiter dashboard
                        to manage jobs and review
                        student applications.
                    </p>

                </div>

            </section>



            {/* ========================================
                STATISTICS
            ======================================== */}

            <section className="recruiter-stats">


                {/* ========================================
                    TOTAL JOBS
                ======================================== */}

                <div className="recruiter-stat-card">

                    <span className="recruiter-stat-icon">
                        💼
                    </span>


                    <div>

                        <p>
                            My Jobs
                        </p>


                        <h2>
                            {stats.total_jobs}
                        </h2>

                    </div>

                </div>



                {/* ========================================
                    TOTAL APPLICATIONS
                ======================================== */}

                <div className="recruiter-stat-card">

                    <span className="recruiter-stat-icon">
                        📝
                    </span>


                    <div>

                        <p>
                            Applications
                        </p>


                        <h2>
                            {stats.total_applications}
                        </h2>

                    </div>

                </div>



                {/* ========================================
                    SELECTED STUDENTS
                ======================================== */}

                <div className="recruiter-stat-card">

                    <span className="recruiter-stat-icon">
                        🎯
                    </span>


                    <div>

                        <p>
                            Selected
                        </p>


                        <h2>
                            {stats.selected_students}
                        </h2>

                    </div>

                </div>

            </section>



            {/* ========================================
                MANAGEMENT
            ======================================== */}

            <section className="recruiter-management">

                <h2>
                    Management
                </h2>


                <div className="recruiter-action-grid">


                    {/* ========================================
                        MANAGE JOBS
                    ======================================== */}

                    <button
                        type="button"
                        className="recruiter-action-card"
                        onClick={() =>
                            navigate("/recruiter/jobs")
                        }
                    >

                        <span>
                            💼
                        </span>


                        <div>

                            <h3>
                                Manage Jobs
                            </h3>


                            <p>
                                Create, update and manage
                                your job opportunities.
                            </p>

                        </div>

                    </button>



                    {/* ========================================
                        APPLICATIONS
                    ======================================== */}

                    <button
                        type="button"
                        className="recruiter-action-card"
                        onClick={() =>
                            navigate(
                                "/recruiter/applications"
                            )
                        }
                    >

                        <span>
                            📋
                        </span>


                        <div>

                            <h3>
                                Applications
                            </h3>


                            <p>
                                Review applications received
                                for your jobs.
                            </p>

                        </div>

                    </button>



                    {/* ========================================
                        PROFILE
                    ======================================== */}

                    <button
                        type="button"
                        className="recruiter-action-card"
                        onClick={() =>
                            navigate(
                                "/recruiter/profile"
                            )
                        }
                    >

                        <span>
                            👤
                        </span>


                        <div>

                            <h3>
                                Recruiter Profile
                            </h3>


                            <p>
                                View and manage your
                                recruiter profile.
                            </p>

                        </div>

                    </button>

                </div>

            </section>



            {/* ========================================
                RECENT JOBS
            ======================================== */}

            <section className="recruiter-jobs">


                {/* SECTION HEADER */}

                <div className="recruiter-section-header">

                    <div>

                        <h2>
                            My Recent Jobs
                        </h2>


                        <p>
                            Jobs created by your account.
                        </p>

                    </div>


                    {/* CREATE JOB */}

                    <button
                        type="button"
                        className="create-recruiter-job-btn"
                        onClick={() =>
                            navigate(
                                "/recruiter/jobs"
                            )
                        }
                    >
                        + Create Job
                    </button>

                </div>



                {/* ========================================
                    NO JOBS
                ======================================== */}

                {jobs.length === 0 ? (

                    <div className="no-recruiter-jobs">


                        <div>
                            💼
                        </div>


                        <h3>
                            No Jobs Yet
                        </h3>


                        <p>
                            You haven't created any jobs yet.
                        </p>


                        <button
                            type="button"
                            onClick={() =>
                                navigate(
                                    "/recruiter/jobs"
                                )
                            }
                        >
                            Create Your First Job
                        </button>

                    </div>

                ) : (


                    /* ========================================
                        JOB LIST
                    ======================================== */

                    <div className="recruiter-job-list">


                        {jobs.map((job) => (

                            <div
                                className="recruiter-job-card"
                                key={job.job_id}
                            >


                                {/* JOB INFORMATION */}

                                <div>

                                    <h3>
                                        {job.title}
                                    </h3>


                                    <p>
                                        📍{" "}
                                        {job.location ||
                                            "Location not specified"}
                                    </p>


                                    <span>
                                        {job.employment_type ||
                                            "Not specified"}
                                    </span>

                                </div>



                                {/* VIEW BUTTON */}

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate(
                                            `/recruiter/jobs/${job.job_id}`
                                        )
                                    }
                                >
                                    View
                                </button>

                            </div>

                        ))}

                    </div>

                )}

            </section>

        </main>

    );

}

export default RecruiterDashboard;