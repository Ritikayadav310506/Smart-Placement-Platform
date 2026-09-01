import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./AdminJobs.css";

function AdminJobs() {
    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [companies, setCompanies] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [editingJobId, setEditingJobId] = useState(null);

    const [formData, setFormData] = useState({
        company_id: "",
        title: "",
        description: "",
        location: "",
        employment_type: "FULL_TIME",
        minimum_cgpa: "",
        maximum_backlogs: "0",
        salary: "",
        application_deadline: ""
    });


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH JOBS
    // ========================================

    const fetchJobs = async () => {
        try {
            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                "http://localhost:5000/api/admin/jobs",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setJobs(response.data.jobs || []);
            }

        } catch (err) {
            console.error("Fetch jobs error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (err.response?.status === 403) {
                setError("Admin access required.");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to fetch jobs."
            );
        }
    };


    // ========================================
    // FETCH COMPANIES
    // ========================================

    const fetchCompanies = async () => {
        try {
            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                "http://localhost:5000/api/companies",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setCompanies(response.data.companies || []);
            }

        } catch (err) {
            console.error("Fetch companies error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (err.response?.status === 403) {
                setError("Admin access required.");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to fetch companies."
            );
        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);

            await Promise.all([
                fetchJobs(),
                fetchCompanies()
            ]);

            setLoading(false);
        };

        loadData();
    }, []);


    // ========================================
    // HANDLE INPUT
    // ========================================

    const handleChange = (e) => {
        const { name, value } = e.target;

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
            company_id: "",
            title: "",
            description: "",
            location: "",
            employment_type: "FULL_TIME",
            minimum_cgpa: "",
            maximum_backlogs: "0",
            salary: "",
            application_deadline: ""
        });

        setEditingJobId(null);
    };


    // ========================================
    // CREATE / UPDATE JOB
    // ========================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const token = getToken();

        if (!token) {
            navigate("/login");
            return;
        }


        // ========================================
        // VALIDATION
        // ========================================

        if (!formData.company_id) {
            setError("Please select a company.");
            return;
        }

        if (!formData.title.trim()) {
            setError("Job title is required.");
            return;
        }

        if (!formData.description.trim()) {
            setError("Job description is required.");
            return;
        }

        if (!formData.location.trim()) {
            setError("Location is required.");
            return;
        }

        if (formData.minimum_cgpa === "") {
            setError("Minimum CGPA is required.");
            return;
        }

        if (formData.maximum_backlogs === "") {
            setError("Maximum backlogs is required.");
            return;
        }

        if (formData.salary === "") {
            setError("Salary is required.");
            return;
        }

        if (!formData.application_deadline) {
            setError("Application deadline is required.");
            return;
        }


        try {
            setSaving(true);

            const jobData = {
                company_id: Number(formData.company_id),
                title: formData.title.trim(),
                description: formData.description.trim(),
                location: formData.location.trim(),
                employment_type: formData.employment_type,
                minimum_cgpa: Number(formData.minimum_cgpa),
                maximum_backlogs: Number(formData.maximum_backlogs),
                salary: Number(formData.salary),
                application_deadline: formData.application_deadline
            };


            let response;


            // ========================================
            // UPDATE
            // ========================================

            if (editingJobId !== null) {

                response = await axios.put(
                    `http://localhost:5000/api/admin/jobs/${editingJobId}`,
                    jobData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                );

            }


            // ========================================
            // CREATE
            // ========================================

            else {

                response = await axios.post(
                    "http://localhost:5000/api/admin/jobs",
                    jobData,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                );
            }


            // ========================================
            // SUCCESS
            // ========================================

            if (response.data.success) {

                setSuccess(
                    editingJobId !== null
                        ? "Job updated successfully!"
                        : "Job created successfully!"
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

            console.error("Create/update job error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
                return;
            }

            if (err.response?.status === 403) {
                setError("Admin access required.");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to save job."
            );

        } finally {
            setSaving(false);
        }
    };


    // ========================================
    // EDIT JOB
    // ========================================

    const handleEdit = (job) => {

        setError("");
        setSuccess("");

        setEditingJobId(job.job_id);

        setFormData({
            company_id: String(job.company_id),
            title: job.title || "",
            description: job.description || "",
            location: job.location || "",
            employment_type:
                job.employment_type || "FULL_TIME",
            minimum_cgpa:
                job.minimum_cgpa !== null
                    ? String(job.minimum_cgpa)
                    : "",
            maximum_backlogs:
                job.maximum_backlogs !== null
                    ? String(job.maximum_backlogs)
                    : "0",
            salary:
                job.salary !== null
                    ? String(job.salary)
                    : "",
            application_deadline:
                job.application_deadline
                    ? String(job.application_deadline).split("T")[0]
                    : ""
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };


    // ========================================
    // DELETE JOB
    // ========================================

    const handleDelete = async (jobId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this job?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setError("");
            setSuccess("");

            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.delete(
                `http://localhost:5000/api/admin/jobs/${jobId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {
                setSuccess("Job deleted successfully.");
                await fetchJobs();
            }

        } catch (err) {

            console.error("Delete job error:", err);

            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                navigate("/login");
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
            <div className="admin-jobs-loading">
                <h2>Loading Jobs...</h2>
                <p>Please wait.</p>
            </div>
        );
    }


    // ========================================
    // PAGE
    // ========================================

    return (
        <main className="admin-jobs-page">

            <div className="admin-jobs-container">

                {/* HEADER */}

                <header className="admin-jobs-header">

                    <div>
                        <span>ADMIN PANEL</span>

                        <h1>
                            Manage Jobs
                        </h1>

                        <p>
                            Create, update and delete job opportunities.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="back-dashboard-btn"
                        onClick={() => navigate("/admin")}
                    >
                        ← Dashboard
                    </button>

                </header>


                {/* SUCCESS */}

                {success && (
                    <div className="admin-success">
                        ✅ {success}
                    </div>
                )}


                {/* ERROR */}

                {error && (
                    <div className="admin-error">
                        ❌ {error}
                    </div>
                )}


                {/* FORM */}

                <section className="job-form-card">

                    <div className="section-heading">

                        <div>
                            <h2>
                                {editingJobId !== null
                                    ? "Edit Job"
                                    : "Create New Job"}
                            </h2>

                            <span>
                                Fill in all job details below.
                            </span>
                        </div>

                    </div>


                    <form
                        className="job-form"
                        onSubmit={handleSubmit}
                    >

                        {/* COMPANY */}

                        <div className="form-group">

                            <label htmlFor="company_id">
                                Company *
                            </label>

                            <select
                                id="company_id"
                                name="company_id"
                                value={formData.company_id}
                                onChange={handleChange}
                            >
                                <option value="">
                                    Select Company
                                </option>

                                {companies.map((company) => (
                                    <option
                                        key={company.company_id}
                                        value={company.company_id}
                                    >
                                        {company.company_name}
                                    </option>
                                ))}
                            </select>

                        </div>


                        {/* TITLE */}

                        <div className="form-group">

                            <label htmlFor="title">
                                Job Title *
                            </label>

                            <input
                                id="title"
                                name="title"
                                type="text"
                                placeholder="e.g. Software Developer"
                                value={formData.title}
                                onChange={handleChange}
                            />

                        </div>


                        {/* DESCRIPTION */}

                        <div className="form-group">

                            <label htmlFor="description">
                                Description *
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                rows="5"
                                placeholder="Enter job description..."
                                value={formData.description}
                                onChange={handleChange}
                            />

                        </div>


                        {/* LOCATION + TYPE */}

                        <div className="form-row">

                            <div className="form-group">

                                <label htmlFor="location">
                                    Location *
                                </label>

                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    placeholder="e.g. Jaipur"
                                    value={formData.location}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label htmlFor="employment_type">
                                    Employment Type *
                                </label>

                                <select
                                    id="employment_type"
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

                        </div>


                        {/* CGPA + BACKLOGS */}

                        <div className="form-row">

                            <div className="form-group">

                                <label htmlFor="minimum_cgpa">
                                    Minimum CGPA *
                                </label>

                                <input
                                    id="minimum_cgpa"
                                    name="minimum_cgpa"
                                    type="number"
                                    min="0"
                                    max="10"
                                    step="0.01"
                                    placeholder="e.g. 7.5"
                                    value={formData.minimum_cgpa}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label htmlFor="maximum_backlogs">
                                    Maximum Backlogs *
                                </label>

                                <input
                                    id="maximum_backlogs"
                                    name="maximum_backlogs"
                                    type="number"
                                    min="0"
                                    step="1"
                                    placeholder="e.g. 2"
                                    value={formData.maximum_backlogs}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        {/* SALARY + DEADLINE */}

                        <div className="form-row">

                            <div className="form-group">

                                <label htmlFor="salary">
                                    Salary *
                                </label>

                                <input
                                    id="salary"
                                    name="salary"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="e.g. 500000"
                                    value={formData.salary}
                                    onChange={handleChange}
                                />

                            </div>


                            <div className="form-group">

                                <label htmlFor="application_deadline">
                                    Application Deadline *
                                </label>

                                <input
                                    id="application_deadline"
                                    name="application_deadline"
                                    type="date"
                                    value={formData.application_deadline}
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        {/* BUTTONS */}

                        <div className="job-form-actions">

                            {editingJobId !== null && (
                                <button
                                    type="button"
                                    className="cancel-edit-btn"
                                    onClick={resetForm}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>
                            )}

                            <button
                                type="submit"
                                className="save-job-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingJobId !== null
                                        ? "Update Job"
                                        : "Create Job"}
                            </button>

                        </div>

                    </form>

                </section>


                {/* EXISTING JOBS */}

                <section className="admin-job-list">

                    <div className="section-heading">

                        <h2>
                            Existing Jobs
                        </h2>

                        <span>
                            {jobs.length} jobs
                        </span>

                    </div>


                    {jobs.length === 0 ? (

                        <div className="no-admin-jobs">

                            <h3>
                                No jobs available
                            </h3>

                            <p>
                                Create your first job using the form above.
                            </p>

                        </div>

                    ) : (

                        <div className="admin-jobs-table-wrapper">

                            <table className="admin-jobs-table">

                                <thead>

                                    <tr>
                                        <th>Job</th>
                                        <th>Company</th>
                                        <th>Location</th>
                                        <th>Type</th>
                                        <th>CGPA</th>
                                        <th>Backlogs</th>
                                        <th>Salary</th>
                                        <th>Deadline</th>
                                        <th>Actions</th>
                                    </tr>

                                </thead>


                                <tbody>

                                    {jobs.map((job) => (

                                        <tr key={job.job_id}>

                                            <td>
                                                <strong>
                                                    {job.title}
                                                </strong>
                                            </td>

                                            <td>
                                                {job.company_name}
                                            </td>

                                            <td>
                                                {job.location}
                                            </td>

                                            <td>
                                                {job.employment_type}
                                            </td>

                                            <td>
                                                {job.minimum_cgpa}
                                            </td>

                                            <td>
                                                {job.maximum_backlogs}
                                            </td>

                                            <td>
                                                ₹
                                                {Number(job.salary)
                                                    .toLocaleString("en-IN")}
                                            </td>

                                            <td>
                                                {job.application_deadline
                                                    ? new Date(
                                                        job.application_deadline
                                                    ).toLocaleDateString("en-IN")
                                                    : "-"}
                                            </td>

                                            <td>

                                                <div className="job-actions">

                                                    <button
                                                        type="button"
                                                        className="edit-job-btn"
                                                        onClick={() =>
                                                            handleEdit(job)
                                                        }
                                                    >
                                                        Edit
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
                                                        Delete
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </div>

        </main>
    );
}

export default AdminJobs;