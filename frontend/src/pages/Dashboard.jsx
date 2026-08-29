import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const [student, setStudent] = useState(null);
    const [applications, setApplications] = useState([]);
    const [skills, setSkills] = useState([]);

    const [loading, setLoading] = useState(true);
    const [applicationsLoading, setApplicationsLoading] = useState(true);
    const [skillLoading, setSkillLoading] = useState(false);

    const [skillName, setSkillName] = useState("");
    const [error, setError] = useState("");

    // ========================================
    // FETCH STUDENT PROFILE
    // ========================================
    const fetchProfile = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                "http://localhost:5000/api/student/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setStudent(response.data.student);
            }
        } catch (err) {
            console.error("Profile fetch error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to load student profile"
            );
        } finally {
            setLoading(false);
        }
    };

    // ========================================
    // FETCH MY APPLICATIONS
    // ========================================
    const fetchApplications = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                "http://localhost:5000/api/applications/my",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setApplications(response.data.applications || []);
            }
        } catch (err) {
            console.error("Applications fetch error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
            }
        } finally {
            setApplicationsLoading(false);
        }
    };

    // ========================================
    // FETCH MY SKILLS
    // ========================================
    const fetchSkills = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const response = await axios.get(
                "http://localhost:5000/api/skills",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setSkills(response.data.skills || []);
            }
        } catch (err) {
            console.error("Skills fetch error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
            }
        }
    };

    // ========================================
    // ADD SKILL
    // ========================================
    const handleAddSkill = async (e) => {
        e.preventDefault();

        const trimmedSkill = skillName.trim();

        if (!trimmedSkill) {
            alert("Please enter a skill name");
            return;
        }

        // Prevent duplicate skills on frontend
        const alreadyExists = skills.some(
            (skill) =>
                skill.skill_name?.toLowerCase() ===
                trimmedSkill.toLowerCase()
        );

        if (alreadyExists) {
            alert("This skill has already been added");
            return;
        }

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            setSkillLoading(true);

            const response = await axios.post(
                "http://localhost:5000/api/skills",
                {
                    skill_name: trimmedSkill
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                const newSkill = {
                    skill_id: response.data.skill_id,
                    student_id: student?.student_id,
                    skill_name:
                        response.data.skill_name || trimmedSkill
                };

                setSkills((prevSkills) => [
                    ...prevSkills,
                    newSkill
                ]);

                setSkillName("");
            }
        } catch (err) {
            console.error("Add skill error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to add skill"
            );
        } finally {
            setSkillLoading(false);
        }
    };

    // ========================================
    // DELETE SKILL
    // ========================================
    const handleDeleteSkill = async (skillId) => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this skill?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/api/skills/${skillId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setSkills((prevSkills) =>
                prevSkills.filter(
                    (skill) => skill.skill_id !== skillId
                )
            );
        } catch (err) {
            console.error("Delete skill error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to delete skill"
            );
        }
    };

    // ========================================
    // LOAD DASHBOARD DATA
    // ========================================
    useEffect(() => {
        fetchProfile();
        fetchApplications();
        fetchSkills();
    }, []);

    // ========================================
    // LOGOUT
    // ========================================
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    // ========================================
    // SCROLL TO SECTION
    // ========================================
    const scrollToSection = (id) => {
        document
            .getElementById(id)
            ?.scrollIntoView({
                behavior: "smooth"
            });
    };

    // ========================================
    // LOADING
    // ========================================
    if (loading) {
        return (
            <div className="dashboard-loading">
                <div className="loading-spinner"></div>
                <h2>Loading Dashboard...</h2>
                <p>Please wait...</p>
            </div>
        );
    }

    // ========================================
    // ERROR
    // ========================================
    if (error) {
        return (
            <div className="dashboard-error">
                <div className="error-icon">⚠️</div>

                <h2>Something went wrong</h2>

                <p>{error}</p>

                <button
                    className="primary-btn"
                    onClick={() => window.location.reload()}
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-page">

            {/* ========================================
                SIDEBAR
            ======================================== */}

            <aside className="dashboard-sidebar">

                <div className="sidebar-logo">
                    <h2>
                        Smart<span>Placement</span>
                    </h2>
                </div>

                <nav className="sidebar-nav">

                    <button
                        className="nav-item active"
                        onClick={() => window.scrollTo({
                            top: 0,
                            behavior: "smooth"
                        })}
                    >
                        <span className="nav-icon">🏠</span>
                        <span className="nav-text">
                            Dashboard
                        </span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() => navigate("/jobs")}
                    >
                        <span className="nav-icon">💼</span>
                        <span className="nav-text">
                            Jobs
                        </span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() =>
                            scrollToSection("applications")
                        }
                    >
                        <span className="nav-icon">📋</span>
                        <span className="nav-text">
                            My Applications
                        </span>
                    </button>

                    <button
                        className="nav-item"
                        onClick={() =>
                            navigate("/edit-profile")
                        }
                    >
                        <span className="nav-icon">👤</span>
                        <span className="nav-text">
                            Profile
                        </span>
                    </button>

                </nav>

                <div className="sidebar-bottom">

                    <button
                        className="nav-item logout-btn"
                        onClick={handleLogout}
                    >
                        <span className="nav-icon">🚪</span>
                        <span className="nav-text">
                            Logout
                        </span>
                    </button>

                </div>

            </aside>


            {/* ========================================
                MAIN CONTENT
            ======================================== */}

            <main className="dashboard-main">

                {/* ========================================
                    HEADER
                ======================================== */}

                <header className="dashboard-header">

                    <div className="dashboard-heading">

                        <p className="dashboard-greeting">
                            Welcome back,
                        </p>

                        <h1>
                            {student?.name || "Student"} 👋
                        </h1>

                        <p className="dashboard-subtitle">
                            Here's what's happening with your
                            placement journey.
                        </p>

                    </div>


                    <div className="header-profile">

                        <div className="profile-avatar">
                            {student?.name
                                ? student.name
                                    .charAt(0)
                                    .toUpperCase()
                                : "S"}
                        </div>

                        <div className="header-profile-info">

                            <strong>
                                {student?.name || "Student"}
                            </strong>

                            <span>
                                {student?.email || ""}
                            </span>

                        </div>

                    </div>

                </header>


                {/* ========================================
                    STAT CARDS
                ======================================== */}

                <section className="dashboard-stats">

                    <div
                        className="stat-card clickable"
                        onClick={() => navigate("/jobs")}
                    >

                        <div className="stat-icon blue">
                            💼
                        </div>

                        <div className="stat-content">

                            <span>
                                Available Jobs
                            </span>

                            <strong>
                                Explore
                            </strong>

                        </div>

                    </div>


                    <div
                        className="stat-card clickable"
                        onClick={() =>
                            scrollToSection("applications")
                        }
                    >

                        <div className="stat-icon purple">
                            📋
                        </div>

                        <div className="stat-content">

                            <span>
                                Applications
                            </span>

                            <strong>
                                {applications.length}
                            </strong>

                        </div>

                    </div>


                    <div
                        className="stat-card clickable"
                        onClick={() =>
                            navigate("/edit-profile")
                        }
                    >

                        <div className="stat-icon green">
                            👤
                        </div>

                        <div className="stat-content">

                            <span>
                                Profile Status
                            </span>

                            <strong>
                                Complete
                            </strong>

                        </div>

                    </div>


                    <div className="stat-card">

                        <div className="stat-icon orange">
                            🎯
                        </div>

                        <div className="stat-content">

                            <span>
                                Profile Strength
                            </span>

                            <strong>
                                85%
                            </strong>

                        </div>

                    </div>

                </section>


                {/* ========================================
                    QUICK ACTIONS
                ======================================== */}

                <section className="quick-actions">

                    <div className="section-title">

                        <div>
                            <h2>
                                Quick Actions
                            </h2>

                            <p>
                                Manage your placement journey
                            </p>
                        </div>

                    </div>


                    <div className="quick-action-grid">

                        <button
                            className="quick-action-card"
                            onClick={() =>
                                navigate("/jobs")
                            }
                        >
                            <span className="quick-action-icon">
                                💼
                            </span>

                            <div>
                                <h3>
                                    Explore Jobs
                                </h3>

                                <p>
                                    Find jobs and internships
                                </p>
                            </div>

                            <span className="quick-arrow">
                                →
                            </span>

                        </button>


                        <button
                            className="quick-action-card"
                            onClick={() =>
                                navigate("/edit-profile")
                            }
                        >
                            <span className="quick-action-icon">
                                👤
                            </span>

                            <div>
                                <h3>
                                    View Profile
                                </h3>

                                <p>
                                    Check and edit your profile
                                </p>
                            </div>

                            <span className="quick-arrow">
                                →
                            </span>

                        </button>


                        <button
                            className="quick-action-card"
                            onClick={() =>
                                scrollToSection("applications")
                            }
                        >
                            <span className="quick-action-icon">
                                📋
                            </span>

                            <div>
                                <h3>
                                    My Applications
                                </h3>

                                <p>
                                    Track your applications
                                </p>
                            </div>

                            <span className="quick-arrow">
                                →
                            </span>

                        </button>

                    </div>

                </section>


                {/* ========================================
                    PROFILE SECTION
                ======================================== */}

                <section
                    className="profile-section"
                    id="profile"
                >

                    <div className="section-title">

                        <div>
                            <h2>
                                My Profile
                            </h2>

                            <p>
                                Your registered student information
                            </p>
                        </div>

                        <button
                            className="view-all-btn"
                            onClick={() =>
                                navigate("/edit-profile")
                            }
                        >
                            Edit Profile →
                        </button>

                    </div>


                    <div className="profile-card">

                        <div className="profile-card-header">

                            <div className="large-profile-avatar">
                                {student?.name
                                    ? student.name
                                        .charAt(0)
                                        .toUpperCase()
                                    : "S"}
                            </div>

                            <div>

                                <h2>
                                    {student?.name || "Student"}
                                </h2>

                                <p>
                                    {student?.email || ""}
                                </p>

                            </div>

                        </div>


                        <div className="profile-grid">

                            <div className="profile-info">
                                <span>Phone</span>

                                <strong>
                                    {student?.phone ||
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>College</span>

                                <strong>
                                    {student?.college ||
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>Branch</span>

                                <strong>
                                    {student?.branch ||
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>CGPA</span>

                                <strong>
                                    {student?.cgpa ??
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>
                                    Graduation Year
                                </span>

                                <strong>
                                    {student?.graduation_year ||
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>Backlogs</span>

                                <strong>
                                    {student?.backlogs ??
                                        "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>GitHub</span>

                                <strong
                                    className={
                                        student?.github_url
                                            ? "available"
                                            : ""
                                    }
                                >
                                    {student?.github_url
                                        ? "Available"
                                        : "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>LinkedIn</span>

                                <strong
                                    className={
                                        student?.linkedin_url
                                            ? "available"
                                            : ""
                                    }
                                >
                                    {student?.linkedin_url
                                        ? "Available"
                                        : "Not added"}
                                </strong>
                            </div>


                            <div className="profile-info">
                                <span>Resume</span>

                                <strong
                                    className={
                                        student?.resume_url
                                            ? "available"
                                            : ""
                                    }
                                >
                                    {student?.resume_url
                                        ? "Available"
                                        : "Not added"}
                                </strong>
                            </div>

                        </div>

                    </div>

                </section>


                {/* ========================================
                    MY SKILLS
                ======================================== */}

                <section
                    className="skills-section"
                    id="skills"
                >

                    <div className="section-title">

                        <div>

                            <h2>
                                My Skills
                            </h2>

                            <p>
                                Skills you've added to your
                                placement profile
                            </p>

                        </div>

                    </div>


                    <div className="skills-card">

                        <form
                            className="add-skill-form"
                            onSubmit={handleAddSkill}
                        >

                            <div className="skill-input-wrapper">

                                <span className="skill-input-icon">
                                    ✨
                                </span>

                                <input
                                    type="text"
                                    placeholder="Enter a skill e.g. Java, C++, React"
                                    value={skillName}
                                    onChange={(e) =>
                                        setSkillName(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>


                            <button
                                type="submit"
                                className="primary-btn add-skill-btn"
                                disabled={skillLoading}
                            >
                                {skillLoading
                                    ? "Adding..."
                                    : "+ Add Skill"}
                            </button>

                        </form>


                        {skills.length === 0 ? (

                            <div className="empty-skills">

                                <div className="empty-icon">
                                    🛠️
                                </div>

                                <h3>
                                    No skills added yet
                                </h3>

                                <p>
                                    Add your technical skills
                                    to improve your profile.
                                </p>

                            </div>

                        ) : (

                            <div className="skills-list">

                                {skills.map((skill) => (

                                    <div
                                        className="skill-card"
                                        key={skill.skill_id}
                                    >

                                        <div className="skill-left">

                                            <span className="skill-check">
                                                ✓
                                            </span>

                                            <span className="skill-name">
                                                {skill.skill_name}
                                            </span>

                                        </div>


                                        <button
                                            type="button"
                                            className="delete-skill-btn"
                                            title="Delete skill"
                                            onClick={() =>
                                                handleDeleteSkill(
                                                    skill.skill_id
                                                )
                                            }
                                        >
                                            ×
                                        </button>

                                    </div>

                                ))}

                            </div>

                        )}

                    </div>

                </section>


                {/* ========================================
                    MY APPLICATIONS
                ======================================== */}

                <section
                    className="applications-section"
                    id="applications"
                >

                    <div className="section-title">

                        <div>

                            <h2>
                                My Applications
                            </h2>

                            <p>
                                Track the jobs you have
                                applied for
                            </p>

                        </div>

                    </div>


                    {applicationsLoading ? (

                        <div className="applications-loading">

                            <div className="small-spinner"></div>

                            <p>
                                Loading applications...
                            </p>

                        </div>

                    ) : applications.length === 0 ? (

                        <div className="empty-applications">

                            <div className="empty-icon">
                                📋
                            </div>

                            <h3>
                                No applications yet
                            </h3>

                            <p>
                                You have not applied for
                                any jobs yet.
                            </p>

                            <button
                                className="primary-btn"
                                onClick={() =>
                                    navigate("/jobs")
                                }
                            >
                                Explore Jobs →
                            </button>

                        </div>

                    ) : (

                        <div className="applications-grid">

                            {applications.map(
                                (application) => (

                                    <div
                                        className="application-card"
                                        key={
                                            application.application_id
                                        }
                                    >

                                        <div className="application-header">

                                            <div>

                                                <h3>
                                                    {application.title}
                                                </h3>

                                                <p>
                                                    {
                                                        application.company_name
                                                    }
                                                </p>

                                            </div>


                                            <span className="application-status">
                                                {
                                                    application.status
                                                }
                                            </span>

                                        </div>


                                        <div className="application-details">

                                            <div>
                                                📍{" "}
                                                {
                                                    application.location
                                                }
                                            </div>

                                            <div>
                                                📅 Applied on{" "}
                                                {new Date(
                                                    application.applied_at
                                                ).toLocaleDateString(
                                                    "en-IN"
                                                )}
                                            </div>

                                        </div>

                                    </div>

                                )
                            )}

                        </div>

                    )}

                </section>


                {/* ========================================
                    RECOMMENDED OPPORTUNITIES
                ======================================== */}

                <section className="recommended-section">

                    <div className="section-title">

                        <div>

                            <h2>
                                Recommended Opportunities
                            </h2>

                            <p>
                                Jobs that may match your
                                profile
                            </p>

                        </div>


                        <button
                            className="view-all-btn"
                            onClick={() =>
                                navigate("/jobs")
                            }
                        >
                            View All →
                        </button>

                    </div>


                    <div className="recommendation-card">

                        <div className="recommendation-icon">
                            🎯
                        </div>

                        <div className="recommendation-content">

                            <h3>
                                Find your next opportunity
                            </h3>

                            <p>
                                Explore available jobs and
                                internships based on your
                                skills and profile.
                            </p>

                        </div>

                        <button
                            className="primary-btn"
                            onClick={() =>
                                navigate("/jobs")
                            }
                        >
                            Explore Jobs →
                        </button>

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;