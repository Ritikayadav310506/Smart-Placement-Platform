import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <main className="home-page">

            {/* =====================================================
                HERO SECTION
            ===================================================== */}

            <section className="hero">

                <div className="hero-content">

                    <div className="hero-badge">
                        🚀 SMART PLACEMENT PLATFORM
                    </div>

                    <h1>
                        Build Your Career.
                        <br />
                        <span>Find Your Opportunity.</span>
                    </h1>

                    <p className="hero-description">
                        Discover jobs, internships and placement opportunities
                        that match your skills, education and career goals.
                    </p>

                    <div className="hero-buttons">

                        <Link
                            to="/register"
                            className="primary-btn"
                        >
                            Get Started →
                        </Link>

                        <a
                            href="#how-it-works"
                            className="secondary-btn"
                        >
                            How It Works
                        </a>

                    </div>

                    {/* HERO STATS */}

                    <div className="hero-stats">

                        <div className="hero-stat">
                            <strong>500+</strong>
                            <span>Opportunities</span>
                        </div>

                        <div className="hero-stat">
                            <strong>100+</strong>
                            <span>Companies</span>
                        </div>

                        <div className="hero-stat">
                            <strong>1000+</strong>
                            <span>Students</span>
                        </div>

                    </div>

                </div>


                {/* =================================================
                    HERO DASHBOARD
                ================================================= */}

                <div className="hero-visual">

                    <div className="dashboard-glow"></div>

                    <div className="dashboard-card">

                        {/* Dashboard Header */}

                        <div className="dashboard-header">

                            <div className="dashboard-title">

                                <span className="dashboard-icon">
                                    📊
                                </span>

                                <span>
                                    Placement Dashboard
                                </span>

                            </div>

                            <span className="status-dot"></span>

                        </div>


                        {/* Profile */}

                        <div className="profile-preview">

                            <div className="profile-avatar">
                                👩‍💻
                            </div>

                            <div className="profile-details">

                                <h3>
                                    Student Profile
                                </h3>

                                <p>
                                    Profile Completion
                                </p>

                            </div>

                        </div>


                        {/* Profile Strength */}

                        <div className="progress-container">

                            <div className="progress-info">

                                <span>
                                    Profile Strength
                                </span>

                                <strong>
                                    85%
                                </strong>

                            </div>

                            <div className="progress-bar">
                                <div></div>
                            </div>

                        </div>


                        {/* Job Match */}

                        <div className="job-match">

                            <div className="job-match-left">

                                <span className="job-match-icon">
                                    🎯
                                </span>

                                <div>

                                    <strong>
                                        Job Match
                                    </strong>

                                    <p>
                                        Software Developer
                                    </p>

                                </div>

                            </div>

                            <strong className="match-score">
                                92%
                            </strong>

                        </div>


                        {/* Dashboard Bottom */}

                        <div className="dashboard-footer">

                            <span>
                                ✨ Smart recommendation
                            </span>

                            <span>
                                Active
                            </span>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                FEATURES SECTION
            ===================================================== */}

            <section
                className="features section"
                id="features"
            >

                <div className="section-heading">

                    <span>
                        WHY SMART PLACEMENT?
                    </span>

                    <h2>
                        Everything you need for your placement journey
                    </h2>

                    <p>
                        One platform to manage your profile, discover
                        opportunities and track your applications.
                    </p>

                </div>


                <div className="feature-grid">

                    {/* FEATURE 1 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            🎯
                        </div>

                        <h3>
                            Smart Job Matching
                        </h3>

                        <p>
                            Find opportunities that match your skills,
                            branch, CGPA and career preferences.
                        </p>

                        <span className="card-arrow">
                            →
                        </span>

                    </div>


                    {/* FEATURE 2 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            💼
                        </div>

                        <h3>
                            Jobs & Internships
                        </h3>

                        <p>
                            Explore job and internship opportunities
                            from companies looking for talented students.
                        </p>

                        <span className="card-arrow">
                            →
                        </span>

                    </div>


                    {/* FEATURE 3 */}

                    <div className="feature-card">

                        <div className="feature-icon">
                            📊
                        </div>

                        <h3>
                            Application Tracking
                        </h3>

                        <p>
                            Track every application and stay updated
                            throughout your placement process.
                        </p>

                        <span className="card-arrow">
                            →
                        </span>

                    </div>

                </div>

            </section>


            {/* =====================================================
                HOW IT WORKS
            ===================================================== */}

            <section
                className="how-it-works section"
                id="how-it-works"
            >

                <div className="section-heading">

                    <span>
                        HOW IT WORKS
                    </span>

                    <h2>
                        Start your placement journey in 3 simple steps
                    </h2>

                    <p>
                        From creating your profile to getting selected,
                        everything becomes easier in one place.
                    </p>

                </div>


                <div className="steps">

                    {/* STEP 1 */}

                    <div className="step">

                        <div className="step-number">
                            01
                        </div>

                        <h3>
                            Create Your Profile
                        </h3>

                        <p>
                            Add your education, skills, CGPA, projects
                            and professional profiles.
                        </p>

                    </div>


                    {/* STEP 2 */}

                    <div className="step">

                        <div className="step-number">
                            02
                        </div>

                        <h3>
                            Discover Opportunities
                        </h3>

                        <p>
                            Explore jobs and internships relevant
                            to your profile.
                        </p>

                    </div>


                    {/* STEP 3 */}

                    <div className="step">

                        <div className="step-number">
                            03
                        </div>

                        <h3>
                            Apply & Track
                        </h3>

                        <p>
                            Apply for suitable opportunities and
                            track your application status.
                        </p>

                    </div>

                </div>

            </section>


            {/* =====================================================
                CTA SECTION
            ===================================================== */}

            <section className="cta">

                <div className="cta-content">

                    <span>
                        READY TO TAKE THE NEXT STEP?
                    </span>

                    <h2>
                        Your next opportunity is waiting.
                    </h2>

                    <p>
                        Create your profile and start exploring
                        opportunities today.
                    </p>

                    <Link
                        to="/register"
                        className="cta-btn"
                    >
                        Create Your Account →
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default Home;