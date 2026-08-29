import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();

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
    // HANDLE LOGIN
    // ========================================
    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                formData
            );

            if (response.data.success) {

                // Save JWT token
                localStorage.setItem(
                    "token",
                    response.data.token
                );

                setMessage("Login successful!");

                // Redirect to dashboard
                setTimeout(() => {
                    navigate("/dashboard");
                }, 800);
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
                    LOGIN HEADER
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


                    {/* SUCCESS MESSAGE */}

                    {message && (
                        <div className="login-success">
                            {message}
                        </div>
                    )}


                    {/* ERROR MESSAGE */}

                    {error && (
                        <div className="login-error">
                            {error}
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
                    REGISTER LINK
                ======================================== */}

                <div className="login-register">

                    Don't have an account?{" "}

                    <button
                        type="button"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>

                </div>

            </div>

        </main>
    );
}

export default Login;