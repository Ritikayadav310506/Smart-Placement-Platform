import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminApplications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingId, setUpdatingId] = useState(null);


    // ========================================
    // GET TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH APPLICATIONS
    // ========================================

    const fetchApplications = async () => {

        try {

            setLoading(true);
            setError("");

            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.get(
                "http://localhost:5000/api/admin/applications",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setApplications(
                    response.data.applications || []
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to load applications"
                );

            }

        } catch (err) {

            console.error(
                "Admin applications error:",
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
                "Failed to load applications"
            );

        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchApplications();

    }, []);


    // ========================================
    // UPDATE APPLICATION STATUS
    // ========================================

    const updateStatus = async (
        applicationId,
        status
    ) => {

        try {

            setUpdatingId(applicationId);
            setError("");

            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await axios.put(
                `http://localhost:5000/api/admin/applications/${applicationId}/status`,
                {
                    status: status
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json"
                    }
                }
            );

            if (response.data.success) {

                setApplications((previousApplications) =>
                    previousApplications.map(
                        (application) =>
                            application.application_id === applicationId
                                ? {
                                    ...application,
                                    status: status
                                }
                                : application
                    )
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to update application"
                );

            }

        } catch (err) {

            console.error(
                "Update application error:",
                err
            );

            setError(
                err.response?.data?.message ||
                "Failed to update application status"
            );

        } finally {

            setUpdatingId(null);

        }
    };


    // ========================================
    // STATUS CLASS
    // ========================================

    const getStatusClass = (status) => {

        switch (status) {

            case "SELECTED":
                return "status-selected";

            case "REJECTED":
                return "status-rejected";

            case "SHORTLISTED":
                return "status-shortlisted";

            default:
                return "status-applied";
        }
    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <main style={styles.center}>

                <h2>
                    Loading Applications...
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

        <main style={styles.page}>

            <div style={styles.container}>


                {/* ========================================
                    HEADER
                ======================================== */}

                <header style={styles.header}>

                    <div>

                        <span style={styles.label}>
                            ADMIN PANEL
                        </span>

                        <h1 style={styles.title}>
                            Manage Applications
                        </h1>

                        <p style={styles.subtitle}>
                            Review student applications and update
                            their application status.
                        </p>

                    </div>


                    <button
                        type="button"
                        style={styles.backButton}
                        onClick={() =>
                            navigate("/admin/dashboard")
                        }
                    >
                        ← Admin Dashboard
                    </button>

                </header>


                {/* ========================================
                    ERROR
                ======================================== */}

                {error && (

                    <div style={styles.error}>
                        ❌ {error}
                    </div>

                )}


                {/* ========================================
                    APPLICATION LIST
                ======================================== */}

                <section style={styles.card}>

                    <div style={styles.sectionHeader}>

                        <h2>
                            All Applications
                        </h2>

                        <span>
                            {applications.length} applications
                        </span>

                    </div>


                    {applications.length === 0 ? (

                        <div style={styles.empty}>

                            <h3>
                                No applications found
                            </h3>

                            <p>
                                Students have not applied for
                                any jobs yet.
                            </p>

                        </div>

                    ) : (

                        <div style={styles.tableWrapper}>

                            <table style={styles.table}>

                                <thead>

                                    <tr>

                                        <th style={styles.th}>
                                            Student
                                        </th>

                                        <th style={styles.th}>
                                            Email
                                        </th>

                                        <th style={styles.th}>
                                            Job
                                        </th>

                                        <th style={styles.th}>
                                            Company
                                        </th>

                                        <th style={styles.th}>
                                            CGPA
                                        </th>

                                        <th style={styles.th}>
                                            Status
                                        </th>

                                        <th style={styles.th}>
                                            Action
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {applications.map(
                                        (application) => (

                                            <tr
                                                key={
                                                    application.application_id
                                                }
                                            >

                                                <td style={styles.td}>

                                                    <strong>
                                                        {
                                                            application.student_name ||
                                                            application.name ||
                                                            "-"
                                                        }
                                                    </strong>

                                                </td>


                                                <td style={styles.td}>

                                                    {
                                                        application.email ||
                                                        "-"
                                                    }

                                                </td>


                                                <td style={styles.td}>

                                                    {
                                                        application.title ||
                                                        application.job_title ||
                                                        "-"
                                                    }

                                                </td>


                                                <td style={styles.td}>

                                                    {
                                                        application.company_name ||
                                                        "-"
                                                    }

                                                </td>


                                                <td style={styles.td}>

                                                    {
                                                        application.cgpa ??
                                                        "-"
                                                    }

                                                </td>


                                                <td style={styles.td}>

                                                    <span
                                                        className={
                                                            getStatusClass(
                                                                application.status
                                                            )
                                                        }
                                                        style={
                                                            styles.status
                                                        }
                                                    >
                                                        {
                                                            application.status ||
                                                            "APPLIED"
                                                        }
                                                    </span>

                                                </td>


                                                <td style={styles.td}>

                                                    <select
                                                        value={
                                                            application.status ||
                                                            "APPLIED"
                                                        }
                                                        disabled={
                                                            updatingId ===
                                                            application.application_id
                                                        }
                                                        onChange={(e) =>
                                                            updateStatus(
                                                                application.application_id,
                                                                e.target.value
                                                            )
                                                        }
                                                        style={
                                                            styles.select
                                                        }
                                                    >

                                                        <option value="APPLIED">
                                                            Applied
                                                        </option>

                                                        <option value="SHORTLISTED">
                                                            Shortlisted
                                                        </option>

                                                        <option value="SELECTED">
                                                            Selected
                                                        </option>

                                                        <option value="REJECTED">
                                                            Rejected
                                                        </option>

                                                    </select>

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


// ========================================
// STYLES
// ========================================

const styles = {

    page: {
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "50px 30px"
    },

    container: {
        maxWidth: "1250px",
        margin: "0 auto"
    },

    center: {
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "30px",
        marginBottom: "30px"
    },

    label: {
        fontSize: "13px",
        fontWeight: "700",
        color: "#6366f1",
        letterSpacing: "1.5px"
    },

    title: {
        margin: "8px 0",
        fontSize: "36px",
        color: "#111827"
    },

    subtitle: {
        margin: 0,
        color: "#6b7280"
    },

    backButton: {
        padding: "12px 18px",
        border: "1px solid #d1d5db",
        borderRadius: "8px",
        background: "#ffffff",
        cursor: "pointer",
        fontWeight: "600"
    },

    error: {
        padding: "14px 18px",
        marginBottom: "20px",
        borderRadius: "8px",
        background: "#fee2e2",
        color: "#991b1b"
    },

    card: {
        background: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "30px"
    },

    sectionHeader: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "25px"
    },

    tableWrapper: {
        overflowX: "auto"
    },

    table: {
        width: "100%",
        minWidth: "1000px",
        borderCollapse: "collapse"
    },

    th: {
        padding: "14px",
        textAlign: "left",
        background: "#f9fafb",
        color: "#374151",
        fontSize: "13px",
        borderBottom: "1px solid #e5e7eb"
    },

    td: {
        padding: "14px",
        textAlign: "left",
        color: "#4b5563",
        fontSize: "14px",
        borderBottom: "1px solid #e5e7eb"
    },

    status: {
        display: "inline-block",
        padding: "5px 9px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: "700"
    },

    select: {
        padding: "8px 10px",
        border: "1px solid #d1d5db",
        borderRadius: "6px",
        cursor: "pointer",
        background: "#ffffff"
    },

    empty: {
        textAlign: "center",
        padding: "50px 20px",
        color: "#6b7280"
    }
};


export default AdminApplications;