import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function RecruiterProfile() {

    const navigate = useNavigate();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    // ========================================
    // FETCH RECRUITER PROFILE
    // ========================================

    useEffect(() => {

        const fetchProfile = async () => {

            try {

                const token =
                    localStorage.getItem("token");

                if (!token) {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:5000/api/recruiter/profile",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );

                // ========================================
                // SUCCESS
                // ========================================

                if (response.data.success) {

                    setProfile(
                        response.data.profile
                    );

                }

            } catch (err) {

                console.error(
                    "Recruiter profile error:",
                    err
                );

                // ========================================
                // UNAUTHORIZED
                // ========================================

                if (err.response?.status === 401) {

                    localStorage.removeItem("token");

                    navigate("/login");

                    return;
                }

                // ========================================
                // FORBIDDEN
                // ========================================

                if (err.response?.status === 403) {

                    setError(
                        "Recruiter access required."
                    );

                    return;
                }

                setError(
                    err.response?.data?.message ||
                    "Failed to load recruiter profile"
                );

            } finally {

                setLoading(false);

            }
        };

        fetchProfile();

    }, [navigate]);


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <div style={styles.center}>

                <h2>
                    Loading Profile...
                </h2>

            </div>
        );

    }


    // ========================================
    // ERROR
    // ========================================

    if (error) {

        return (
            <div style={styles.center}>

                <h2>
                    Something went wrong
                </h2>

                <p>
                    {error}
                </p>

                <button
                    onClick={() =>
                        navigate("/recruiter")
                    }
                >
                    Back to Dashboard
                </button>

            </div>
        );

    }


    // ========================================
    // PROFILE PAGE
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
                            RECRUITER PANEL
                        </span>

                        <h1>
                            Recruiter Profile
                        </h1>

                        <p>
                            Your recruiter account information.
                        </p>

                    </div>

                    <button
                        onClick={() =>
                            navigate("/recruiter")
                        }
                        style={styles.back}
                    >
                        ← Dashboard
                    </button>

                </header>


                {/* ========================================
                    PROFILE CARD
                ======================================== */}

                <section style={styles.card}>

                    <div style={styles.avatar}>
                        👤
                    </div>

                    <h2>
                        {profile?.name || "Recruiter"}
                    </h2>

                    <p style={styles.email}>
                        {profile?.email || "-"}
                    </p>


                    {/* ========================================
                        PROFILE INFORMATION
                    ======================================== */}

                    <div style={styles.info}>

                        <div style={styles.infoItem}>

                            <span>
                                Recruiter ID
                            </span>

                            <strong>
                                {profile?.recruiter_id || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                Company
                            </span>

                            <strong>
                                {profile?.company_name || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                Company ID
                            </span>

                            <strong>
                                {profile?.company_id || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                User ID
                            </span>

                            <strong>
                                {profile?.user_id || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                Designation
                            </span>

                            <strong>
                                {profile?.designation || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                Company Location
                            </span>

                            <strong>
                                {profile?.company_location || "-"}
                            </strong>

                        </div>


                        <div style={styles.infoItem}>

                            <span>
                                Website
                            </span>

                            <strong>
                                {profile?.website || "-"}
                            </strong>

                        </div>

                    </div>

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
        background: "#f5f7fb",
        padding: "40px 20px"
    },

    container: {
        maxWidth: "900px",
        margin: "auto"
    },

    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "30px",
        gap: "20px"
    },

    label: {
        color: "#2563eb",
        fontSize: "12px",
        fontWeight: "700",
        letterSpacing: "2px"
    },

    back: {
        border: "none",
        background: "#111827",
        color: "white",
        padding: "12px 20px",
        borderRadius: "8px",
        cursor: "pointer"
    },

    card: {
        background: "white",
        padding: "40px",
        borderRadius: "16px",
        textAlign: "center",
        boxShadow:
            "0 5px 20px rgba(0,0,0,0.06)"
    },

    avatar: {
        width: "80px",
        height: "80px",
        margin: "auto",
        borderRadius: "50%",
        background: "#dbeafe",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "35px"
    },

    email: {
        color: "#6b7280"
    },

    info: {
        marginTop: "30px",
        display: "grid",
        gridTemplateColumns:
            "repeat(auto-fit,minmax(200px,1fr))",
        gap: "20px",
        textAlign: "left"
    },

    infoItem: {
        padding: "15px",
        background: "#f9fafb",
        borderRadius: "10px"
    },

    center: {
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px"
    }
};

export default RecruiterProfile;