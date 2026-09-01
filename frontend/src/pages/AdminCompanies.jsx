import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AdminCompanies.css";
function AdminCompanies() {

    const navigate = useNavigate();

    const [companies, setCompanies] = useState([]);

    const [formData, setFormData] = useState({
        company_name: "",
        description: "",
        website: "",
        location: "",
        industry: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH COMPANIES
    // ========================================

    const fetchCompanies = async () => {

        try {

            setLoading(true);
            setError("");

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

                setCompanies(
                    response.data.companies || []
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to fetch companies"
                );

            }

        } catch (err) {

            console.error(
                "Fetch companies error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            if (err.response?.status === 403) {

                setError(
                    "Admin access required."
                );

                return;

            }

            setError(
                err.response?.data?.message ||
                "Failed to fetch companies"
            );

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchCompanies();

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
            company_name: "",
            description: "",
            website: "",
            location: "",
            industry: ""
        });

    };


    // ========================================
    // CREATE COMPANY
    // ========================================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        if (!formData.company_name.trim()) {

            setError(
                "Company name is required."
            );

            return;
        }

        try {

            setSaving(true);

            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const companyData = {

                company_name:
                    formData.company_name.trim(),

                description:
                    formData.description.trim(),

                website:
                    formData.website.trim(),

                location:
                    formData.location.trim(),

                industry:
                    formData.industry.trim()
            };


            const response = await axios.post(

                "http://localhost:5000/api/admin/companies",

                companyData,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json"
                    }
                }
            );


            if (response.data.success) {

                setSuccess(
                    "Company created successfully!"
                );

                resetForm();

                await fetchCompanies();

            } else {

                setError(
                    response.data.message ||
                    "Failed to create company"
                );

            }

        } catch (err) {

            console.error(
                "Create company error:",
                err
            );

            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            if (err.response?.status === 403) {

                setError(
                    "Admin access required."
                );

                return;

            }

            setError(
                err.response?.data?.message ||
                "Failed to create company"
            );

        } finally {

            setSaving(false);

        }
    };


    // ========================================
    // DELETE COMPANY
    // ========================================

    const handleDelete = async (companyId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this company?"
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

                `http://localhost:5000/api/admin/companies/${companyId}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setSuccess(
                    "Company deleted successfully."
                );

                await fetchCompanies();

            } else {

                setError(
                    response.data.message ||
                    "Failed to delete company"
                );

            }

        } catch (err) {

            console.error(
                "Delete company error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to delete company"
            );

        }
    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <main className="admin-companies-loading">

                <h2>
                    Loading Companies...
                </h2>

                <p>
                    Please wait.
                </p>

            </main>
        );
    }


    // ========================================
    // PAGE
    // ========================================

    return (

        <main className="admin-companies-page">

            <div className="admin-companies-container">


                {/* ========================================
                    HEADER
                ======================================== */}

                <header className="admin-companies-header">

                    <div>

                        <span>
                            ADMIN PANEL
                        </span>

                        <h1>
                            Manage Companies
                        </h1>

                        <p>
                            Add, view and manage companies
                            available on the placement platform.
                        </p>

                    </div>


                    <button
                        type="button"
                        className="back-dashboard-btn"
                        onClick={() =>
                            navigate("/admin/dashboard")
                        }
                    >
                        ← Admin Dashboard
                    </button>

                </header>


                {/* ========================================
                    SUCCESS
                ======================================== */}

                {success && (

                    <div className="admin-success">
                        ✅ {success}
                    </div>

                )}


                {/* ========================================
                    ERROR
                ======================================== */}

                {error && (

                    <div className="admin-error">
                        ❌ {error}
                    </div>

                )}


                {/* ========================================
                    CREATE COMPANY
                ======================================== */}

                <section className="company-form-card">

                    <div className="section-heading">

                        <div>

                            <h2>
                                Add New Company
                            </h2>

                            <span>
                                Enter company details below.
                            </span>

                        </div>

                    </div>


                    <form
                        onSubmit={handleSubmit}
                        className="company-form"
                    >


                        {/* COMPANY NAME */}

                        <div className="form-group">

                            <label htmlFor="company_name">
                                Company Name *
                            </label>

                            <input
                                id="company_name"
                                name="company_name"
                                type="text"
                                placeholder="e.g. Infosys"
                                value={
                                    formData.company_name
                                }
                                onChange={handleChange}
                                required
                            />

                        </div>


                        {/* DESCRIPTION */}

                        <div className="form-group">

                            <label htmlFor="description">
                                Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                rows="4"
                                placeholder="Enter company description..."
                                value={
                                    formData.description
                                }
                                onChange={handleChange}
                            />

                        </div>


                        {/* ROW */}

                        <div className="form-row">


                            {/* WEBSITE */}

                            <div className="form-group">

                                <label htmlFor="website">
                                    Website
                                </label>

                                <input
                                    id="website"
                                    name="website"
                                    type="url"
                                    placeholder="https://example.com"
                                    value={
                                        formData.website
                                    }
                                    onChange={handleChange}
                                />

                            </div>


                            {/* LOCATION */}

                            <div className="form-group">

                                <label htmlFor="location">
                                    Location
                                </label>

                                <input
                                    id="location"
                                    name="location"
                                    type="text"
                                    placeholder="e.g. Jaipur"
                                    value={
                                        formData.location
                                    }
                                    onChange={handleChange}
                                />

                            </div>

                        </div>


                        {/* INDUSTRY */}

                        <div className="form-group">

                            <label htmlFor="industry">
                                Industry
                            </label>

                            <input
                                id="industry"
                                name="industry"
                                type="text"
                                placeholder="e.g. Information Technology"
                                value={
                                    formData.industry
                                }
                                onChange={handleChange}
                            />

                        </div>


                        {/* BUTTONS */}

                        <div className="company-form-actions">

                            <button
                                type="button"
                                className="cancel-company-btn"
                                onClick={resetForm}
                                disabled={saving}
                            >
                                Clear
                            </button>


                            <button
                                type="submit"
                                className="create-company-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? "Creating..."
                                    : "Create Company"}
                            </button>

                        </div>

                    </form>

                </section>


                {/* ========================================
                    COMPANY LIST
                ======================================== */}

                <section className="company-list-card">

                    <div className="section-heading">

                        <h2>
                            Existing Companies
                        </h2>

                        <span>
                            {companies.length} companies
                        </span>

                    </div>


                    {companies.length === 0 ? (

                        <div className="no-companies">

                            <h3>
                                No companies available
                            </h3>

                            <p>
                                Add your first company
                                using the form above.
                            </p>

                        </div>

                    ) : (

                        <div className="companies-table-wrapper">

                            <table className="companies-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Company
                                        </th>

                                        <th>
                                            Industry
                                        </th>

                                        <th>
                                            Location
                                        </th>

                                        <th>
                                            Website
                                        </th>

                                        <th>
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {companies.map(
                                        (company) => (

                                            <tr
                                                key={
                                                    company.company_id
                                                }
                                            >

                                                <td>

                                                    <strong>
                                                        {
                                                            company.company_name
                                                        }
                                                    </strong>

                                                </td>


                                                <td>
                                                    {
                                                        company.industry ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>
                                                    {
                                                        company.location ||
                                                        "-"
                                                    }
                                                </td>


                                                <td>

                                                    {company.website ? (

                                                        <a
                                                            href={
                                                                company.website
                                                            }
                                                            target="_blank"
                                                            rel="noreferrer"
                                                        >
                                                            Visit Website
                                                        </a>

                                                    ) : (
                                                        "-"
                                                    )}

                                                </td>


                                                <td>

                                                    <button
                                                        type="button"
                                                        className="delete-company-btn"
                                                        onClick={() =>
                                                            handleDelete(
                                                                company.company_id
                                                            )
                                                        }
                                                    >
                                                        Delete
                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    )}

                </section>

            </div>

        </main>
    );
}


export default AdminCompanies;