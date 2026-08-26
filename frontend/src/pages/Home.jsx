import { Link } from "react-router-dom";

function Home() {
    return (
        <main>

            {/* ================= HERO SECTION ================= */}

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

                    <p>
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

                    <div className="hero-stats">

                        <div>
                            <strong>500+</strong>
                            <span>Opportunities</span>
                        </div>

                        <div>
                            <strong>100+</strong>
                            <span>Companies</span>
                        </div>

                        <div>
                            <strong>1000+</strong>
                            <span>Students</span>
                        </div>

                    </div>

                </div>

                <div className="hero-visual">

                    <div className="dashboard-card">

                        <div className="dashboard-header">
                            <span>Placement Dashboard</span>
                            <span className="status-dot"></span>
                        </div>

                        <div className="profile-preview">

                            <div className="profile-avatar">
                                👩‍💻
                            </div>

                            <div>
                                <h3>Student Profile</h3>
                                <p>Profile Completion</p>
                            </div>

                        </div>

                        <div className="progress-container">

                            <div className="progress-info">
                                <span>Profile Strength</span>
                                <strong>85%</strong>
                            </div>

                            <div className="progress-bar">
                                <div></div>
                            </div>

                        </div>

                        <div className="job-match">

                            <div>
                                <span>🎯</span>
                                <div>
                                    <strong>Job Match</strong>
                                    <p>Software Developer</p>
                                </div>
                            </div>

                            <strong className="match-score">
                                92%
                            </strong>

                        </div>

                    </div>

                </div>

            </section>


            {/* ================= FEATURES ================= */}

            <section
                className="features section"
                id="features"
            >

                <div className="section-heading">

                    <span>WHY SMART PLACEMENT?</span>

                    <h2>
                        Everything you need for your placement journey
                    </h2>

                    <p>
                        One platform to manage your profile, discover
                        opportunities and track your applications.
                    </p>

                </div>

                <div className="feature-grid">

                    <div className="feature-card">

                        <div className="feature-icon">
                            🎯
                        </div>

                        <h3>Smart Job Matching</h3>

                        <p>
                            Find opportunities that match your skills,
                            branch, CGPA and career preferences.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            💼
                        </div>

                        <h3>Jobs & Internships</h3>

                        <p>
                            Explore job and internship opportunities
                            from companies looking for talented students.
                        </p>

                    </div>


                    <div className="feature-card">

                        <div className="feature-icon">
                            📊
                        </div>

                        <h3>Application Tracking</h3>

                        <p>
                            Track every application and stay updated
                            throughout your placement process.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= HOW IT WORKS ================= */}

            <section
                className="how-it-works section"
                id="how-it-works"
            >

                <div className="section-heading">

                    <span>HOW IT WORKS</span>

                    <h2>
                        Start your placement journey in 3 simple steps
                    </h2>

                </div>


                <div className="steps">

                    <div className="step">

                        <div className="step-number">
                            01
                        </div>

                        <h3>Create Your Profile</h3>

                        <p>
                            Add your education, skills, CGPA, projects
                            and professional profiles.
                        </p>

                    </div>


                    <div className="step">

                        <div className="step-number">
                            02
                        </div>

                        <h3>Discover Opportunities</h3>

                        <p>
                            Explore jobs and internships relevant
                            to your profile.
                        </p>

                    </div>


                    <div className="step">

                        <div className="step-number">
                            03
                        </div>

                        <h3>Apply & Track</h3>

                        <p>
                            Apply for suitable opportunities and
                            track your application status.
                        </p>

                    </div>

                </div>

            </section>


            {/* ================= CTA ================= */}

            <section className="cta">

                <div>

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