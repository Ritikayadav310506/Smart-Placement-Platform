import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        total_students: 0,
        total_jobs: 0,
        total_applications: 0,
        selected_students: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ========================================
    // FETCH ADMIN DASHBOARD DATA
    // ========================================

    useEffect(() => {
        const fetchStats = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            try {
                const response = await axios.get(
                    "http://localhost:5000/api/admin/stats",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data.success) {
                    setStats(response.data.stats);
                }
            } catch (err) {
                console.error("Admin stats error:", err);

                if (
                    err.response?.status === 401 ||
                    err.response?.status === 403
                ) {
                    navigate("/dashboard");
                    return;
                }

                setError(
                    err.response?.data?.message ||
                    "Failed to load admin dashboard"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

    // ========================================
    // LOGOUT
    // ========================================

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");

        navigate("/login");
    };

    // ========================================
    // LOADING
    // ========================================

    if (loading) {
        return (
            <div className="admin-loading">
                <h2>Loading Admin Dashboard...</h2>
                <p>Please wait...</p>
            </div>
        );
    }

    // ========================================
    // ERROR
    // ========================================

    if (error) {
        return (
            <div className="admin-error">
                <h2>Something went wrong</h2>

                <p>{error}</p>

                <button onClick={() => window.location.reload()}>
                    Try Again
                </button>
            </div>
        );
    }

    // ========================================
    // ADMIN DASHBOARD
    // ========================================

    return (
        <main className="admin-dashboard">

            {/* ========================================
                HEADER
            ======================================== */}

            <header className="admin-header">

                <div className="admin-header-content">

                    <span className="admin-label">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Admin Dashboard
                    </h1>

                    <p>
                        Manage students, jobs, companies and applications
                        from one place.
                    </p>

                </div>

                <div className="admin-header-actions">

                    <button
                        className="back-dashboard-btn"
                        onClick={() => navigate("/dashboard")}
                    >
                        Student Dashboard
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </header>


            {/* ========================================
                STATISTICS
            ======================================== */}

            <section className="admin-stats">

                {/* TOTAL STUDENTS */}

                <div className="stat-card">

                    <span className="stat-icon">
                        👨‍🎓
                    </span>

                    <div className="stat-content">

                        <p>Total Students</p>

                        <h2>
                            {stats.total_students}
                        </h2>

                    </div>

                </div>


                {/* TOTAL JOBS */}

                <div className="stat-card">

                    <span className="stat-icon">
                        💼
                    </span>

                    <div className="stat-content">

                        <p>Total Jobs</p>

                        <h2>
                            {stats.total_jobs}
                        </h2>

                    </div>

                </div>


                {/* TOTAL APPLICATIONS */}

                <div className="stat-card">

                    <span className="stat-icon">
                        📝
                    </span>

                    <div className="stat-content">

                        <p>Total Applications</p>

                        <h2>
                            {stats.total_applications}
                        </h2>

                    </div>

                </div>


                {/* SELECTED STUDENTS */}

                <div className="stat-card">

                    <span className="stat-icon">
                        🎯
                    </span>

                    <div className="stat-content">

                        <p>Selected Students</p>

                        <h2>
                            {stats.selected_students}
                        </h2>

                    </div>

                </div>

            </section>


            {/* ========================================
                ADMINISTRATION / MANAGEMENT
            ======================================== */}

            <section className="admin-management">

                <div className="management-heading">

                    <span className="management-label">
                        ADMINISTRATION
                    </span>

                    <h2>
                        Management
                    </h2>

                    <p>
                        Control different parts of the Smart Placement
                        Platform.
                    </p>

                </div>


                {/* ========================================
                    MANAGEMENT CARDS
                ======================================== */}

                <div className="admin-action-grid">


                    {/* ========================================
                        MANAGE STUDENTS
                    ======================================== */}

                    <button
                        className="admin-action-card"
                        onClick={() => navigate("/admin/students")}
                    >

                        <span className="action-icon">
                            👨‍🎓
                        </span>

                        <div className="action-content">

                            <h3>
                                Manage Students
                            </h3>

                            <p>
                                View registered students and their profiles.
                            </p>

                            <span className="action-status">
                                Open Student Management →
                            </span>

                        </div>

                    </button>


                    {/* ========================================
                        MANAGE JOBS
                    ======================================== */}

                    <button
                        className="admin-action-card"
                        onClick={() => navigate("/admin/jobs")}
                    >

                        <span className="action-icon">
                            💼
                        </span>

                        <div className="action-content">

                            <h3>
                                Manage Jobs
                            </h3>

                            <p>
                                Create, update and delete job opportunities.
                            </p>

                            <span className="action-status">
                                Open Job Management →
                            </span>

                        </div>

                    </button>


                    {/* ========================================
                        MANAGE APPLICATIONS
                    ======================================== */}

                    <button
                        className="admin-action-card"
                        onClick={() => navigate("/admin/applications")}
                    >

                        <span className="action-icon">
                            📋
                        </span>

                        <div className="action-content">

                            <h3>
                                Manage Applications
                            </h3>

                            <p>
                                Review applications and update their status.
                            </p>

                            <span className="action-status">
                                Open Application Management →
                            </span>

                        </div>

                    </button>


                    {/* ========================================
                        MANAGE COMPANIES
                    ======================================== */}

                    <button
                        className="admin-action-card"
                        onClick={() => navigate("/admin/companies")}
                    >

                        <span className="action-icon">
                            🏢
                        </span>

                        <div className="action-content">

                            <h3>
                                Manage Companies
                            </h3>

                            <p>
                                Add, update and manage registered companies.
                            </p>

                            <span className="action-status">
                                Open Company Management →
                            </span>

                        </div>

                    </button>

                </div>

            </section>


            {/* ========================================
                ADMIN CONTROL CENTER
            ======================================== */}

            <section className="admin-control-center">

                <div className="control-icon">
                    💡
                </div>

                <div className="control-content">

                    <h2>
                        Admin Control Center
                    </h2>

                    <p>
                        Manage students, jobs, companies and applications
                        from one place.
                    </p>

                </div>

            </section>

        </main>
    );
}

export default AdminDashboard;