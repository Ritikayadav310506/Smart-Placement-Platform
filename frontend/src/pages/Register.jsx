import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        college: "",
        branch: "",
        cgpa: "",
        graduation_year: "",
        backlogs: 0,
        github_url: "",
        linkedin_url: ""
    });

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        // Basic validation
        if (!formData.name || !formData.email || !formData.password) {
            setError("Name, email and password are required.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }

        if (
            formData.cgpa !== "" &&
            (Number(formData.cgpa) < 0 || Number(formData.cgpa) > 10)
        ) {
            setError("CGPA must be between 0 and 10.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    ...formData,
                    cgpa: formData.cgpa
                        ? Number(formData.cgpa)
                        : null,
                    graduation_year: formData.graduation_year
                        ? Number(formData.graduation_year)
                        : null,
                    backlogs: formData.backlogs
                        ? Number(formData.backlogs)
                        : 0
                }
            );

            if (response.data.success) {
                setMessage("Registration successful!");

                setTimeout(() => {
                    navigate("/login");
                }, 1500);
            }

        } catch (err) {
            console.error("Registration error:", err);

            if (err.response) {
                setError(
                    err.response.data.message ||
                    "Registration failed."
                );
            } else {
                setError(
                    "Unable to connect to the server. Make sure backend is running."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">

            <div className="register-container">

                <div className="register-header">

                    <h1>Create Your Account</h1>

                    <p>
                        Join Smart Placement Platform and
                        start your placement journey.
                    </p>

                </div>


                {message && (
                    <div className="success-message">
                        {message}
                    </div>
                )}


                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}


                <form onSubmit={handleSubmit}>

                    {/* BASIC INFORMATION */}

                    <div className="form-section">

                        <h2>Basic Information</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>
                                    Full Name *
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Email *
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Password *
                                </label>

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Create a password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Phone
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    placeholder="Enter phone number"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    {/* ACADEMIC INFORMATION */}

                    <div className="form-section">

                        <h2>Academic Information</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>
                                    College
                                </label>

                                <input
                                    type="text"
                                    name="college"
                                    placeholder="Enter college name"
                                    value={formData.college}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Branch
                                </label>

                                <input
                                    type="text"
                                    name="branch"
                                    placeholder="e.g. Information Technology"
                                    value={formData.branch}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    CGPA
                                </label>

                                <input
                                    type="number"
                                    name="cgpa"
                                    placeholder="e.g. 8.5"
                                    min="0"
                                    max="10"
                                    step="0.01"
                                    value={formData.cgpa}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Graduation Year
                                </label>

                                <input
                                    type="number"
                                    name="graduation_year"
                                    placeholder="e.g. 2027"
                                    value={formData.graduation_year}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    Backlogs
                                </label>

                                <input
                                    type="number"
                                    name="backlogs"
                                    min="0"
                                    placeholder="0"
                                    value={formData.backlogs}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    {/* PROFESSIONAL INFORMATION */}

                    <div className="form-section">

                        <h2>Professional Profiles</h2>

                        <div className="form-grid">

                            <div className="form-group">

                                <label>
                                    GitHub URL
                                </label>

                                <input
                                    type="url"
                                    name="github_url"
                                    placeholder="https://github.com/username"
                                    value={formData.github_url}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label>
                                    LinkedIn URL
                                </label>

                                <input
                                    type="url"
                                    name="linkedin_url"
                                    placeholder="https://linkedin.com/in/username"
                                    value={formData.linkedin_url}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>

                    </div>


                    <button
                        type="submit"
                        className="register-submit"
                        disabled={loading}
                    >

                        {loading
                            ? "Creating Account..."
                            : "Create Account"
                        }

                    </button>


                    <p className="login-text">

                        Already have an account?

                        {" "}

                        <Link to="/login">
                            Login
                        </Link>

                    </p>

                </form>

            </div>

        </div>
    );
}

export default Register;