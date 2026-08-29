import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import EditProfile from "./pages/EditProfile";
import JobDetails from "./pages/JobDetails";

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
                    JOBS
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
                    JOB DETAILS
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
                    DASHBOARD
                    No Navbar / Footer
                ======================================== */}

                <Route
                    path="/dashboard"
                    element={<Dashboard />}
                />


                {/* ========================================
                    EDIT PROFILE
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

            </Routes>

        </BrowserRouter>
    );
}

export default App;