import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./RecruiterJobs.css";

const API_URL = "http://localhost:5000/api/recruiter/jobs";

function RecruiterJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingJob, setEditingJob] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        location: "",
        minimum_cgpa: "",
        maximum_backlogs: "0",
        salary: "",
        employment_type: "FULL_TIME",
        application_deadline: ""
    });


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH RECRUITER JOBS
    // ========================================

    const fetchJobs = async () => {

        const token = getToken();

        if (!token) {
            navigate("/login");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const response = await axios.get(
                API_URL,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setJobs(response.data.jobs || []);

            } else {

                setError(
                    response.data.message ||
                    "Failed to load jobs"
                );

            }

        } catch (err) {

            console.error("Fetch recruiter jobs error:", err);

            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (err.response?.status === 403) {

                setError("Recruiter access required.");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to load jobs"
            );

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchJobs();

    }, []);


    // ========================================
    // HANDLE INPUT
    // ========================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

    };


    // ========================================
    // RESET FORM
    // ========================================

    const resetForm = () => {

        setFormData({
            title: "",
            description: "",
            location: "",
            minimum_cgpa: "",
            maximum_backlogs: "0",
            salary: "",
            employment_type: "FULL_TIME",
            application_deadline: ""
        });

        setEditingJob(null);
        setShowForm(false);

    };


    // ========================================
    // OPEN CREATE FORM
    // ========================================

    const handleCreate = () => {

        setSuccess("");
        setError("");

        setEditingJob(null);

        setFormData({
            title: "",
            description: "",
            location: "",
            minimum_cgpa: "",
            maximum_backlogs: "0",
            salary: "",
            employment_type: "FULL_TIME",
            application_deadline: ""
        });

        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // ========================================
    // OPEN EDIT FORM
    // ========================================

    const handleEdit = (job) => {

        setSuccess("");
        setError("");

        setEditingJob(job);

        setFormData({
            title: job.title || "",
            description: job.description || "",
            location: job.location || "",
            minimum_cgpa:
                job.minimum_cgpa !== null &&
                job.minimum_cgpa !== undefined
                    ? job.minimum_cgpa
                    : "",
            maximum_backlogs:
                job.maximum_backlogs !== null &&
                job.maximum_backlogs !== undefined
                    ? job.maximum_backlogs
                    : "0",
            salary:
                job.salary !== null &&
                job.salary !== undefined
                    ? job.salary
                    : "",
            employment_type:
                job.employment_type || "FULL_TIME",
            application_deadline:
                job.application_deadline
                    ? String(job.application_deadline).substring(0, 10)
                    : ""
        });

        setShowForm(true);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // ========================================
    // SUBMIT FORM
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        const token = getToken();

        if (!token) {
            navigate("/login");
            return;
        }

        setError("");
        setSuccess("");


        // ------------------------------------
        // BASIC VALIDATION
        // ------------------------------------

        if (!formData.title.trim()) {

            setError("Job title is required.");
            return;

        }

        if (
            formData.minimum_cgpa !== "" &&
            (
                Number(formData.minimum_cgpa) < 0 ||
                Number(formData.minimum_cgpa) > 10
            )
        ) {

            setError("Minimum CGPA must be between 0 and 10.");
            return;

        }

        if (
            formData.maximum_backlogs !== "" &&
            Number(formData.maximum_backlogs) < 0
        ) {

            setError("Maximum backlogs cannot be negative.");
            return;

        }


        // ------------------------------------
        // PREPARE DATA
        // ------------------------------------

        const data = {
            title: formData.title.trim(),
            description:
                formData.description.trim() || null,
            location:
                formData.location.trim() || null,
            minimum_cgpa:
                formData.minimum_cgpa === ""
                    ? null
                    : Number(formData.minimum_cgpa),
            maximum_backlogs:
                formData.maximum_backlogs === ""
                    ? 0
                    : Number(formData.maximum_backlogs),
            salary:
                formData.salary === ""
                    ? null
                    : Number(formData.salary),
            employment_type:
                formData.employment_type,
            application_deadline:
                formData.application_deadline || null
        };


        try {

            let response;


            // ------------------------------------
            // UPDATE JOB
            // ------------------------------------

            if (editingJob) {

                response = await axios.put(
                    `${API_URL}/${editingJob.job_id}`,
                    data,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }

            // ------------------------------------
            // CREATE JOB
            // ------------------------------------

            else {

                response = await axios.post(
                    API_URL,
                    data,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

            }


            if (response.data.success) {

                setSuccess(
                    editingJob
                        ? "Job updated successfully."
                        : "Job created successfully."
                );

                resetForm();

                await fetchJobs();

            } else {

                setError(
                    response.data.message ||
                    "Operation failed."
                );

            }

        } catch (err) {

            console.error(
                "Save recruiter job error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            if (err.response?.status === 403) {

                setError("Recruiter access required.");
                return;

            }

            setError(
                err.response?.data?.message ||
                "Failed to save job."
            );

        }

    };


    // ========================================
    // DELETE JOB
    // ========================================

    const handleDelete = async (jobId) => {

        const token = getToken();

        if (!token) {
            navigate("/login");
            return;
        }


        const confirmed = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmed) {
            return;
        }


        try {

            setError("");
            setSuccess("");

            const response = await axios.delete(
                `${API_URL}/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setSuccess(
                    "Job deleted successfully."
                );

                setJobs((previousJobs) =>
                    previousJobs.filter(
                        (job) => job.job_id !== jobId
                    )
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to delete job."
                );

            }

        } catch (err) {

            console.error(
                "Delete recruiter job error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            if (err.response?.status === 403) {

                setError("Recruiter access required.");
                return;

            }

            setError(
                err.response?.data?.message ||
                "Failed to delete job."
            );

        }

    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <main className="recruiter-jobs-page">

                <div className="recruiter-jobs-loading">

                    <h2>
                        Loading Jobs...
                    </h2>

                    <p>
                        Please wait.
                    </p>

                </div>

            </main>
        );

    }


    // ========================================
    // PAGE
    // ========================================

    return (

        <main className="recruiter-jobs-page">

            {/* ========================================
                HEADER
            ======================================== */}

            <header className="recruiter-jobs-header">

                <div>

                    <span className="recruiter-jobs-label">
                        RECRUITER PANEL
                    </span>

                    <h1>
                        Manage Jobs
                    </h1>

                    <p>
                        Create and manage your job opportunities.
                    </p>

                </div>


                <div className="recruiter-jobs-header-actions">

                    <button
                        type="button"
                        className="back-recruiter-btn"
                        onClick={() =>
                            navigate("/recruiter")
                        }
                    >
                        ← Dashboard
                    </button>

                    <button
                        type="button"
                        className="create-job-header-btn"
                        onClick={handleCreate}
                    >
                        + Create Job
                    </button>

                </div>

            </header>


            {/* ========================================
                SUCCESS
            ======================================== */}

            {success && (

                <div className="recruiter-success">
                    ✓ {success}
                </div>

            )}


            {/* ========================================
                ERROR
            ======================================== */}

            {error && (

                <div className="recruiter-jobs-error">
                    ❌ {error}
                </div>

            )}


            {/* ========================================
                CREATE / EDIT FORM
            ======================================== */}

            {showForm && (

                <section className="job-form-section">

                    <div className="job-form-header">

                        <div>

                            <span>
                                {editingJob
                                    ? "EDIT JOB"
                                    : "NEW JOB"}
                            </span>

                            <h2>
                                {editingJob
                                    ? "Update Job"
                                    : "Create New Job"}
                            </h2>

                        </div>

                        <button
                            type="button"
                            className="close-form-btn"
                            onClick={resetForm}
                        >
                            ✕
                        </button>

                    </div>


                    <form
                        className="recruiter-job-form"
                        onSubmit={handleSubmit}
                    >

                        {/* JOB TITLE */}

                        <div className="form-group full-width">

                            <label>
                                Job Title *
                            </label>

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g. Software Developer"
                                required
                            />

                        </div>


                        {/* DESCRIPTION */}

                        <div className="form-group full-width">

                            <label>
                                Job Description
                            </label>

                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Enter job description..."
                                rows="5"
                            />

                        </div>


                        {/* LOCATION */}

                        <div className="form-group">

                            <label>
                                Location
                            </label>

                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="e.g. Jaipur"
                            />

                        </div>


                        {/* EMPLOYMENT TYPE */}

                        <div className="form-group">

                            <label>
                                Employment Type
                            </label>

                            <select
                                name="employment_type"
                                value={formData.employment_type}
                                onChange={handleChange}
                            >

                                <option value="FULL_TIME">
                                    Full Time
                                </option>

                                <option value="INTERNSHIP">
                                    Internship
                                </option>

                                <option value="CONTRACT">
                                    Contract
                                </option>

                            </select>

                        </div>


                        {/* MINIMUM CGPA */}

                        <div className="form-group">

                            <label>
                                Minimum CGPA
                            </label>

                            <input
                                type="number"
                                name="minimum_cgpa"
                                value={formData.minimum_cgpa}
                                onChange={handleChange}
                                placeholder="e.g. 7.5"
                                min="0"
                                max="10"
                                step="0.01"
                            />

                        </div>


                        {/* MAXIMUM BACKLOGS */}

                        <div className="form-group">

                            <label>
                                Maximum Backlogs
                            </label>

                            <input
                                type="number"
                                name="maximum_backlogs"
                                value={formData.maximum_backlogs}
                                onChange={handleChange}
                                min="0"
                                step="1"
                            />

                        </div>


                        {/* SALARY */}

                        <div className="form-group">

                            <label>
                                Salary
                            </label>

                            <input
                                type="number"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                placeholder="e.g. 600000"
                                min="0"
                                step="0.01"
                            />

                        </div>


                        {/* DEADLINE */}

                        <div className="form-group">

                            <label>
                                Application Deadline
                            </label>

                            <input
                                type="date"
                                name="application_deadline"
                                value={formData.application_deadline}
                                onChange={handleChange}
                            />

                        </div>


                        {/* FORM BUTTONS */}

                        <div className="job-form-buttons full-width">

                            <button
                                type="button"
                                className="cancel-job-btn"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="save-job-btn"
                            >
                                {editingJob
                                    ? "Update Job"
                                    : "Create Job"}
                            </button>

                        </div>

                    </form>

                </section>

            )}


            {/* ========================================
                JOBS SECTION
            ======================================== */}

            <section className="recruiter-jobs-list-section">

                <div className="jobs-list-heading">

                    <div>

                        <h2>
                            My Jobs
                        </h2>

                        <p>
                            {jobs.length}{" "}
                            {jobs.length === 1
                                ? "job"
                                : "jobs"}{" "}
                            found
                        </p>

                    </div>

                    {!showForm && (

                        <button
                            type="button"
                            className="create-job-list-btn"
                            onClick={handleCreate}
                        >
                            + Create Job
                        </button>

                    )}

                </div>


                {/* ========================================
                    NO JOBS
                ======================================== */}

                {jobs.length === 0 ? (

                    <div className="no-jobs-box">

                        <div className="no-jobs-icon">
                            💼
                        </div>

                        <h3>
                            No Jobs Created Yet
                        </h3>

                        <p>
                            Create your first job opportunity
                            to start receiving applications.
                        </p>

                        <button
                            type="button"
                            onClick={handleCreate}
                        >
                            Create Your First Job
                        </button>

                    </div>

                ) : (


                    /* ========================================
                        JOB CARDS
                    ======================================== */

                    <div className="recruiter-job-cards">

                        {jobs.map((job) => (

                            <article
                                className="recruiter-managed-job-card"
                                key={job.job_id}
                            >

                                <div className="managed-job-main">

                                    <div className="managed-job-title-row">

                                        <div>

                                            <h3>
                                                {job.title}
                                            </h3>

                                            <p className="managed-company">
                                                🏢 {job.company_name || "Your Company"}
                                            </p>

                                        </div>

                                        <span className="employment-badge">
                                            {job.employment_type}
                                        </span>

                                    </div>


                                    <div className="managed-job-info">

                                        <span>
                                            📍 {job.location || "Not specified"}
                                        </span>

                                        <span>
                                            🎓 CGPA:{" "}
                                            {job.minimum_cgpa ?? "N/A"}
                                        </span>

                                        <span>
                                            🚫 Backlogs:{" "}
                                            {job.maximum_backlogs ?? 0}
                                        </span>

                                        <span>
                                            💰{" "}
                                            {job.salary
                                                ? `₹${Number(job.salary).toLocaleString("en-IN")}`
                                                : "Not specified"}
                                        </span>

                                        <span>
                                            📅{" "}
                                            {job.application_deadline
                                                ? String(
                                                    job.application_deadline
                                                ).substring(0, 10)
                                                : "No deadline"}
                                        </span>

                                    </div>


                                    {job.description && (

                                        <p className="managed-job-description">

                                            {job.description}

                                        </p>

                                    )}

                                </div>


                                {/* ACTIONS */}

                                <div className="managed-job-actions">

                                    <button
                                        type="button"
                                        className="edit-job-btn"
                                        onClick={() =>
                                            handleEdit(job)
                                        }
                                    >
                                        ✏️ Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="delete-job-btn"
                                        onClick={() =>
                                            handleDelete(
                                                job.job_id
                                            )
                                        }
                                    >
                                        🗑️ Delete
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                )}

            </section>

        </main>
    );
}

export default RecruiterJobs;