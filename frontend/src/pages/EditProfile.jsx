import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./EditProfile.css";

function EditProfile() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        phone: "",
        college: "",
        branch: "",
        cgpa: "",
        graduation_year: "",
        backlogs: "",
        github_url: "",
        linkedin_url: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");


    // ========================================
    // FETCH EXISTING PROFILE
    // ========================================

    useEffect(() => {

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

                    const student = response.data.student;

                    setFormData({
                        phone: student.phone || "",
                        college: student.college || "",
                        branch: student.branch || "",
                        cgpa: student.cgpa || "",
                        graduation_year: student.graduation_year || "",
                        backlogs: student.backlogs ?? "",
                        github_url: student.github_url || "",
                        linkedin_url: student.linkedin_url || ""
                    });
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
                    "Failed to load profile"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, [navigate]);


    // ========================================
    // HANDLE INPUT
    // ========================================

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ========================================
    // UPDATE PROFILE
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setSaving(true);

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {

            const response = await axios.put(
                "http://localhost:5000/api/student/profile",
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (response.data.success) {

                setMessage(
                    "Profile updated successfully!"
                );

                setTimeout(() => {
                    navigate("/dashboard");
                }, 1000);
            }

        } catch (err) {

            console.error("Profile update error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to update profile"
            );

        } finally {
            setSaving(false);
        }
    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <div className="edit-profile-loading">
                <h2>Loading Profile...</h2>
                <p>Please wait...</p>
            </div>
        );
    }


    // ========================================
    // UI
    // ========================================

    return (

        <div className="edit-profile-page">

            <div className="edit-profile-card">

                {/* HEADER */}

                <div className="edit-profile-header">

                    <button
                        className="back-btn"
                        onClick={() => navigate("/dashboard")}
                    >
                        ← Dashboard
                    </button>

                    <h1>Edit Profile</h1>

                    <p>
                        Update your student information
                    </p>

                </div>


                {/* FORM */}

                <form
                    className="edit-profile-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">

                        <label>
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter phone number"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            College
                        </label>

                        <input
                            type="text"
                            name="college"
                            value={formData.college}
                            onChange={handleChange}
                            placeholder="Enter college name"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            Branch
                        </label>

                        <input
                            type="text"
                            name="branch"
                            value={formData.branch}
                            onChange={handleChange}
                            placeholder="Enter branch"
                        />

                    </div>


                    <div className="form-row">

                        <div className="form-group">

                            <label>
                                CGPA
                            </label>

                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                max="10"
                                name="cgpa"
                                value={formData.cgpa}
                                onChange={handleChange}
                                placeholder="Enter CGPA"
                            />

                        </div>


                        <div className="form-group">

                            <label>
                                Backlogs
                            </label>

                            <input
                                type="number"
                                min="0"
                                name="backlogs"
                                value={formData.backlogs}
                                onChange={handleChange}
                                placeholder="Enter backlogs"
                            />

                        </div>

                    </div>


                    <div className="form-group">

                        <label>
                            Graduation Year
                        </label>

                        <input
                            type="number"
                            name="graduation_year"
                            value={formData.graduation_year}
                            onChange={handleChange}
                            placeholder="Enter graduation year"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            GitHub Profile
                        </label>

                        <input
                            type="url"
                            name="github_url"
                            value={formData.github_url}
                            onChange={handleChange}
                            placeholder="https://github.com/username"
                        />

                    </div>


                    <div className="form-group">

                        <label>
                            LinkedIn Profile
                        </label>

                        <input
                            type="url"
                            name="linkedin_url"
                            value={formData.linkedin_url}
                            onChange={handleChange}
                            placeholder="https://linkedin.com/in/username"
                        />

                    </div>


                    {/* MESSAGES */}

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


                    {/* BUTTONS */}

                    <div className="form-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => navigate("/dashboard")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-btn"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : "Save Changes"}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditProfile;