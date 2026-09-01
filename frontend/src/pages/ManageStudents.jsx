import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./ManageStudents.css";


function ManageStudents() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedStudent, setSelectedStudent] = useState(null);


    // ========================================
    // TOKEN
    // ========================================

    const getToken = () => {
        return localStorage.getItem("token");
    };


    // ========================================
    // FETCH STUDENTS
    // ========================================

    const fetchStudents = async () => {

        try {

            setLoading(true);
            setError("");

            const token = getToken();

            if (!token) {
                navigate("/login");
                return;
            }


            const response = await axios.get(
                "http://localhost:5000/api/admin/students",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            if (response.data.success) {

                setStudents(
                    response.data.students || []
                );

            } else {

                setError(
                    response.data.message ||
                    "Failed to fetch students"
                );
            }


        } catch (err) {

            console.error(
                "Fetch students error:",
                err
            );


            if (err.response?.status === 401) {

                localStorage.removeItem("token");
                localStorage.removeItem("user");
                localStorage.removeItem("role");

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
                "Failed to fetch students"
            );


        } finally {

            setLoading(false);

        }
    };


    // ========================================
    // INITIAL LOAD
    // ========================================

    useEffect(() => {

        fetchStudents();

    }, []);


    // ========================================
    // DELETE STUDENT
    // ========================================

    const handleDelete = async (studentId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );


        if (!confirmDelete) {
            return;
        }


        try {

            setError("");
            setSuccess("");

            const token = getToken();


            await axios.delete(
                `http://localhost:5000/api/admin/students/${studentId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );


            setSuccess(
                "Student deleted successfully."
            );


            setSelectedStudent(null);

            await fetchStudents();


        } catch (err) {

            console.error(
                "Delete student error:",
                err
            );


            setError(
                err.response?.data?.message ||
                "Failed to delete student."
            );
        }
    };


    // ========================================
    // VIEW STUDENT
    // ========================================

    const handleView = (student) => {

        setError("");
        setSuccess("");

        setSelectedStudent(student);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };


    // ========================================
    // LOADING
    // ========================================

    if (loading) {

        return (
            <div className="manage-students-loading">

                <h2>
                    Loading Students...
                </h2>

                <p>
                    Please wait.
                </p>

            </div>
        );
    }


    // ========================================
    // PAGE
    // ========================================

    return (

        <main className="manage-students-page">

            <div className="manage-students-container">


                {/* ========================================
                    HEADER
                ======================================== */}

                <header className="manage-students-header">

                    <div>

                        <span>
                            ADMIN PANEL
                        </span>

                        <h1>
                            Manage Students
                        </h1>

                        <p>
                            View and manage registered students.
                        </p>

                    </div>


                    <button
                        type="button"
                        className="back-admin-btn"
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

                    <div className="students-success">

                        ✅ {success}

                    </div>

                )}


                {/* ========================================
                    ERROR
                ======================================== */}

                {error && (

                    <div className="students-error">

                        ❌ {error}

                    </div>

                )}


                {/* ========================================
                    STUDENT DETAILS
                ======================================== */}

                {selectedStudent && (

                    <section className="student-details-card">

                        <div className="student-details-header">

                            <div>

                                <span>
                                    STUDENT PROFILE
                                </span>

                                <h2>
                                    {selectedStudent.name}
                                </h2>

                            </div>


                            <button
                                type="button"
                                className="close-details-btn"
                                onClick={() =>
                                    setSelectedStudent(null)
                                }
                            >
                                ✕
                            </button>

                        </div>


                        <div className="student-details-grid">


                            <div>
                                <strong>
                                    Email
                                </strong>

                                <p>
                                    {selectedStudent.email || "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    Phone
                                </strong>

                                <p>
                                    {selectedStudent.phone || "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    College
                                </strong>

                                <p>
                                    {selectedStudent.college || "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    Branch
                                </strong>

                                <p>
                                    {selectedStudent.branch || "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    CGPA
                                </strong>

                                <p>
                                    {selectedStudent.cgpa ?? "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    Backlogs
                                </strong>

                                <p>
                                    {selectedStudent.backlogs ?? "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    Graduation Year
                                </strong>

                                <p>
                                    {selectedStudent.graduation_year || "-"}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    Student ID
                                </strong>

                                <p>
                                    {selectedStudent.student_id}
                                </p>
                            </div>


                            <div>
                                <strong>
                                    GitHub
                                </strong>

                                <p>
                                    {selectedStudent.github_url
                                        ? (
                                            <a
                                                href={selectedStudent.github_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View GitHub
                                            </a>
                                        )
                                        : "-"
                                    }
                                </p>
                            </div>


                            <div>
                                <strong>
                                    LinkedIn
                                </strong>

                                <p>
                                    {selectedStudent.linkedin_url
                                        ? (
                                            <a
                                                href={selectedStudent.linkedin_url}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View LinkedIn
                                            </a>
                                        )
                                        : "-"
                                    }
                                </p>
                            </div>

                        </div>

                    </section>
                )}


                {/* ========================================
                    STUDENTS LIST
                ======================================== */}

                <section className="students-list-card">


                    <div className="students-list-header">

                        <div>

                            <h2>
                                Registered Students
                            </h2>

                            <p>
                                {students.length} student
                                {students.length !== 1
                                    ? "s"
                                    : ""}
                            </p>

                        </div>

                    </div>


                    {students.length === 0 ? (

                        <div className="no-students">

                            <div className="no-students-icon">
                                👨‍🎓
                            </div>

                            <h3>
                                No students found
                            </h3>

                            <p>
                                No student accounts are registered yet.
                            </p>

                        </div>

                    ) : (

                        <div className="students-table-wrapper">

                            <table className="students-table">

                                <thead>

                                    <tr>

                                        <th>
                                            Student
                                        </th>

                                        <th>
                                            Email
                                        </th>

                                        <th>
                                            College
                                        </th>

                                        <th>
                                            Branch
                                        </th>

                                        <th>
                                            CGPA
                                        </th>

                                        <th>
                                            Backlogs
                                        </th>

                                        <th>
                                            Graduation
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {students.map((student) => (

                                        <tr
                                            key={student.student_id}
                                        >

                                            <td>

                                                <strong>
                                                    {student.name}
                                                </strong>

                                            </td>


                                            <td>
                                                {student.email}
                                            </td>


                                            <td>
                                                {student.college || "-"}
                                            </td>


                                            <td>
                                                {student.branch || "-"}
                                            </td>


                                            <td>
                                                {student.cgpa ?? "-"}
                                            </td>


                                            <td>
                                                {student.backlogs ?? "-"}
                                            </td>


                                            <td>
                                                {student.graduation_year || "-"}
                                            </td>


                                            <td>

                                                <div className="student-actions">

                                                    <button
                                                        type="button"
                                                        className="view-student-btn"
                                                        onClick={() =>
                                                            handleView(student)
                                                        }
                                                    >
                                                        View
                                                    </button>


                                                    <button
                                                        type="button"
                                                        className="delete-student-btn"
                                                        onClick={() =>
                                                            handleDelete(
                                                                student.student_id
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


export default ManageStudents;