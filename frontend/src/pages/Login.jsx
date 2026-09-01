import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

    const [selectedRole, setSelectedRole] = useState("");

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    // ========================================
    // HANDLE INPUT CHANGE
    // ========================================

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };


    // ========================================
    // HANDLE ROLE SELECTION
    // ========================================

    const handleRoleSelect = (role) => {
        setSelectedRole(role);
        setError("");
        setMessage("");
    };


    // ========================================
    // HANDLE LOGIN
    // ========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");


        // Role validation

        if (!selectedRole) {
            setError("Please select Student, Recruiter or Admin.");
            return;
        }


        setLoading(true);


        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                formData
            );


            if (response.data.success) {

                const user = response.data.user;

                const backendRole = user.role;


                // ========================================
                // CHECK SELECTED ROLE
                // ========================================

                if (selectedRole === "student" && backendRole !== "STUDENT") {

                    setError(
                        "This account is not registered as a Student."
                    );

                    setLoading(false);
                    return;
                }


                if (selectedRole === "recruiter" && backendRole !== "RECRUITER") {

                    setError(
                        "This account is not registered as a Recruiter."
                    );

                    setLoading(false);
                    return;
                }


                if (selectedRole === "admin" && backendRole !== "ADMIN") {

                    setError(
                        "This account is not registered as an Admin."
                    );

                    setLoading(false);
                    return;
                }


                // ========================================
                // SAVE LOGIN DATA
                // ========================================

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(user)
                );

                localStorage.setItem(
                    "role",
                    backendRole
                );


                setMessage("Login successful!");


                // ========================================
                // ROLE BASED REDIRECT
                // ========================================

                setTimeout(() => {

                    if (backendRole === "STUDENT") {

                        navigate("/dashboard");

                    } else if (backendRole === "ADMIN") {

                        navigate("/admin/dashboard");

                    } else if (backendRole === "RECRUITER") {

                        navigate("/recruiter/dashboard");

                    } else {

                        navigate("/");

                    }

                }, 700);

            } else {

                setError(
                    response.data.message ||
                    "Login failed"
                );

            }

        } catch (error) {

            console.error("Login error:", error);

            setError(
                error.response?.data?.message ||
                "Unable to connect to the server"
            );

        } finally {

            setLoading(false);

        }
    };


    return (
        <main className="login-page">

            <div className="login-card">


                {/* ========================================
                    HEADER
                ======================================== */}

                <div className="login-header">

                    <h1>
                        Welcome Back
                    </h1>

                    <p>
                        Login to continue to your placement dashboard.
                    </p>

                </div>


                {/* ========================================
                    ROLE SELECTION
                ======================================== */}

                <div className="role-selection">

                    <h3>
                        Login as
                    </h3>


                    <div className="role-options">


                        {/* STUDENT */}

                        <button
                            type="button"
                            className={`role-card ${
                                selectedRole === "student"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                handleRoleSelect("student")
                            }
                        >

                            <div className="role-icon">
                                🎓
                            </div>

                            <div>

                                <div className="role-title">
                                    Student
                                </div>

                                <div className="role-description">
                                    Find jobs, apply for opportunities
                                    and track applications.
                                </div>

                            </div>

                        </button>


                        {/* RECRUITER */}

                        <button
                            type="button"
                            className={`role-card ${
                                selectedRole === "recruiter"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                handleRoleSelect("recruiter")
                            }
                        >

                            <div className="role-icon">
                                💼
                            </div>

                            <div>

                                <div className="role-title">
                                    Recruiter
                                </div>

                                <div className="role-description">
                                    Post jobs and manage student
                                    applications.
                                </div>

                            </div>

                        </button>


                        {/* ADMIN */}

                        <button
                            type="button"
                            className={`role-card ${
                                selectedRole === "admin"
                                    ? "active"
                                    : ""
                            }`}
                            onClick={() =>
                                handleRoleSelect("admin")
                            }
                        >

                            <div className="role-icon">
                                🛡️
                            </div>

                            <div>

                                <div className="role-title">
                                    Admin
                                </div>

                                <div className="role-description">
                                    Manage students, jobs, companies
                                    and applications.
                                </div>

                            </div>

                        </button>

                    </div>

                </div>


                {/* ========================================
                    SELECTED ROLE
                ======================================== */}

                {selectedRole && (

                    <div className="selected-role">

                        Logging in as{" "}

                        <strong>
                            {selectedRole === "student"
                                ? "Student"
                                : selectedRole === "recruiter"
                                    ? "Recruiter"
                                    : "Admin"}
                        </strong>

                    </div>

                )}


                {/* ========================================
                    LOGIN FORM
                ======================================== */}

                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                >


                    {/* EMAIL */}

                    <div className="form-group">

                        <label htmlFor="email">
                            Email Address
                        </label>

                        <input
                            id="email"
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* PASSWORD */}

                    <div className="form-group">

                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                    </div>


                    {/* SUCCESS */}

                    {message && (

                        <div className="login-success">
                            ✅ {message}
                        </div>

                    )}


                    {/* ERROR */}

                    {error && (

                        <div className="login-error">
                            ❌ {error}
                        </div>

                    )}


                    {/* LOGIN BUTTON */}

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={loading}
                    >

                        {loading
                            ? "Logging in..."
                            : "Login"}

                    </button>

                </form>


                {/* ========================================
                    REGISTER
                ======================================== */}

                <div className="login-register">

                    Don't have an account?{" "}

                    <button
                        type="button"
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Register
                    </button>

                </div>

            </div>

        </main>
    );
}

export default Login;