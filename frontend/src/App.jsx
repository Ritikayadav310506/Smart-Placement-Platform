import { BrowserRouter, Routes, Route } from "react-router-dom";

// ===============================
// COMPONENTS
// ===============================
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// ===============================
// PAGES
// ===============================
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";
import EditProfile from "./pages/EditProfile";

// ===============================
// ADMIN
// ===============================
import AdminDashboard from "./pages/AdminDashboard";
import AdminJobs from "./pages/AdminJobs";
import AdminStudents from "./pages/AdminStudents";
import AdminApplications from "./pages/AdminApplications";
import AdminCompanies from "./pages/AdminCompanies";

// ===============================
// RECRUITER
// ===============================
import RecruiterDashboard from "./pages/RecruiterDashboard";
import RecruiterJobs from "./pages/RecruiterJobs";
import RecruiterApplications from "./pages/RecruiterApplications";
import RecruiterProfile from "./pages/RecruiterProfile";
import RecruiterJobDetails from "./pages/RecruiterJobDetails";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* ========================================
                    HOME
                ======================================== */}

                <Route
                    path="/"
                    element={
                        <>
                            <Navbar />
                            <Home />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    LOGIN
                ======================================== */}

                <Route
                    path="/login"
                    element={
                        <>
                            <Navbar />
                            <Login />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    REGISTER
                ======================================== */}

                <Route
                    path="/register"
                    element={
                        <>
                            <Navbar />
                            <Register />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    STUDENT JOBS
                ======================================== */}

                <Route
                    path="/jobs"
                    element={
                        <>
                            <Navbar />
                            <Jobs />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    STUDENT JOB DETAILS
                ======================================== */}

                <Route
                    path="/jobs/:id"
                    element={
                        <>
                            <Navbar />
                            <JobDetails />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    STUDENT DASHBOARD
                ======================================== */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                {/* ========================================
                    EDIT STUDENT PROFILE
                ======================================== */}

                <Route
                    path="/edit-profile"
                    element={
                        <>
                            <Navbar />
                            <EditProfile />
                            <Footer />
                        </>
                    }
                />


                {/* ========================================
                    ADMIN DASHBOARD
                ======================================== */}

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />


                {/* ========================================
                    ADMIN JOBS
                ======================================== */}

                <Route
                    path="/admin/jobs"
                    element={<AdminJobs />}
                />


                {/* ========================================
                    ADMIN STUDENTS
                ======================================== */}

                <Route
                    path="/admin/students"
                    element={<AdminStudents />}
                />


                {/* ========================================
                    ADMIN APPLICATIONS
                ======================================== */}

                <Route
                    path="/admin/applications"
                    element={<AdminApplications />}
                />


                {/* ========================================
                    ADMIN COMPANIES
                ======================================== */}

                <Route
                    path="/admin/companies"
                    element={<AdminCompanies />}
                />


                {/* ========================================
                    RECRUITER DASHBOARD
                ======================================== */}

                <Route
                    path="/recruiter"
                    element={<RecruiterDashboard />}
                />


                {/* ========================================
                    RECRUITER DASHBOARD ALIAS
                    /recruiter/dashboard
                ======================================== */}

                <Route
                    path="/recruiter/dashboard"
                    element={<RecruiterDashboard />}
                />


                {/* ========================================
                    RECRUITER JOBS
                ======================================== */}

                <Route
                    path="/recruiter/jobs"
                    element={<RecruiterJobs />}
                />


                {/* ========================================
                    RECRUITER JOB DETAILS
                ======================================== */}

                <Route
                    path="/recruiter/jobs/:jobId"
                    element={<RecruiterJobDetails />}
                />


                {/* ========================================
                    RECRUITER APPLICATIONS
                ======================================== */}

                <Route
                    path="/recruiter/applications"
                    element={<RecruiterApplications />}
                />


                {/* ========================================
                    RECRUITER PROFILE
                ======================================== */}

                <Route
                    path="/recruiter/profile"
                    element={<RecruiterProfile />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;