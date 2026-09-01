import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import "./AdminStudents.css";

function AdminStudents() {

    const navigate = useNavigate();

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search input and applied search
    const [searchInput, setSearchInput] = useState("");
    const [search, setSearch] = useState("");

    const [selectedStudent, setSelectedStudent] = useState(null);
    const [deletingId, setDeletingId] = useState(null);


    // =====================================================
    // FETCH STUDENTS
    // =====================================================

    const fetchStudents = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/api/admin/students",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (response.data.success) {

                setStudents(response.data.students || []);

            } else {

                setError(
                    response.data.message ||
                    "Unable to load students."
                );

            }

        } catch (err) {

            console.error("Fetch students error:", err);

            if (
                err.response?.status === 401 ||
                err.response?.status === 403
            ) {
                navigate("/login");
                return;
            }

            setError(
                err.response?.data?.message ||
                "Failed to load students."
            );

        } finally {

            setLoading(false);

        }
    };


    // =====================================================
    // INITIAL LOAD
    // =====================================================

    useEffect(() => {

        fetchStudents();

    }, []);


    // =====================================================
    // DELETE STUDENT
    // =====================================================

    const handleDelete = async (studentId) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmed) {
            return;
        }

        const token = localStorage.getItem("token");

        try {

            setDeletingId(studentId);

            await axios.delete(
                `http://localhost:5000/api/admin/students/${studentId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStudents((previousStudents) =>
                previousStudents.filter(
                    (student) =>
                        student.student_id !== studentId
                )
            );

            if (
                selectedStudent?.student_id === studentId
            ) {
                setSelectedStudent(null);
            }

        } catch (err) {

            console.error("Delete student error:", err);

            alert(
                err.response?.data?.message ||
                "Failed to delete student."
            );

        } finally {

            setDeletingId(null);

        }
    };


    // =====================================================
    // SEARCH
    // =====================================================

    const handleSearch = () => {

        setSearch(searchInput.trim());

    };


    // =====================================================
    // SEARCH WITH ENTER KEY
    // =====================================================

    const handleSearchKeyDown = (e) => {

        if (e.key === "Enter") {

            handleSearch();

        }

    };


    // =====================================================
    // CLEAR SEARCH
    // =====================================================

    const handleClearSearch = () => {

        setSearchInput("");
        setSearch("");

    };


    // =====================================================
    // FILTER STUDENTS
    // =====================================================

    const filteredStudents = students.filter((student) => {

        const searchText = search.toLowerCase();

        return (
            student.name?.toLowerCase().includes(searchText) ||
            student.email?.toLowerCase().includes(searchText) ||
            student.college?.toLowerCase().includes(searchText) ||
            student.branch?.toLowerCase().includes(searchText)
        );

    });


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <main className="admin-students-page">

                <div className="students-loading">

                    <div className="students-loader"></div>

                    <h2>
                        Loading Students...
                    </h2>

                    <p>
                        Please wait while we fetch student records.
                    </p>

                </div>

            </main>
        );
    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error) {

        return (
            <main className="admin-students-page">

                <div className="students-error">

                    <h2>
                        Something went wrong
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        onClick={fetchStudents}
                        className="retry-btn"
                    >
                        Try Again
                    </button>

                </div>

            </main>
        );
    }


    // =====================================================
    // MAIN UI
    // =====================================================

    return (

        <main className="admin-students-page">

            <div className="admin-students-container">


                {/* =================================================
                    HEADER
                ================================================= */}

                <header className="students-header">

                    <div>

                        <span className="students-label">
                            ADMINISTRATION
                        </span>

                        <h1>
                            Manage Students
                        </h1>

                        <p>
                            View and manage registered students.
                        </p>

                    </div>


                    <button
                        className="back-admin-btn"
                        onClick={() =>
                            navigate("/admin/dashboard")
                        }
                    >
                        ← Admin Dashboard
                    </button>

                </header>


                {/* =================================================
                    SEARCH + COUNT
                ================================================= */}

                <section className="students-toolbar">

                    <div className="student-count">

                        <strong>
                            {students.length}
                        </strong>

                        <span>
                            Registered Students
                        </span>

                    </div>


                    <div className="student-search">

                        <span className="search-icon">
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search by name, email, college or branch..."
                            value={searchInput}
                            onChange={(e) =>
                                setSearchInput(e.target.value)
                            }
                            onKeyDown={handleSearchKeyDown}
                        />

                        <button
                            type="button"
                            className="search-btn"
                            onClick={handleSearch}
                        >
                            Search
                        </button>

                        {search && (

                            <button
                                type="button"
                                className="clear-search-btn"
                                onClick={handleClearSearch}
                            >
                                Clear
                            </button>

                        )}

                    </div>

                </section>


                {/* =================================================
                    SEARCH RESULT INFO
                ================================================= */}

                {search && students.length > 0 && (

                    <div className="search-result-info">

                        Showing{" "}
                        <strong>
                            {filteredStudents.length}
                        </strong>{" "}
                        result
                        {filteredStudents.length !== 1 ? "s" : ""}
                        {" "}for{" "}
                        <strong>
                            "{search}"
                        </strong>

                    </div>

                )}


                {/* =================================================
                    NO STUDENTS / NO SEARCH RESULTS
                ================================================= */}

                {filteredStudents.length === 0 ? (

                    <section className="empty-students">

                        <div className="empty-student-icon">
                            👨‍🎓
                        </div>

                        <h2>

                            {students.length === 0
                                ? "No Students Registered"
                                : "No Students Found"
                            }

                        </h2>

                        <p>

                            {students.length === 0
                                ? "Registered students will appear here."
                                : "Try changing your search."
                            }

                        </p>

                        {search && (

                            <button
                                type="button"
                                className="clear-empty-search-btn"
                                onClick={handleClearSearch}
                            >
                                Clear Search
                            </button>

                        )}

                    </section>

                ) : (

                    /* =================================================
                       STUDENT TABLE
                    ================================================= */

                    <section className="students-table-card">

                        <div className="table-wrapper">

                            <table>

                                <thead>

                                    <tr>

                                        <th>
                                            Student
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
                                            Graduation
                                        </th>

                                        <th>
                                            Actions
                                        </th>

                                    </tr>

                                </thead>


                                <tbody>

                                    {filteredStudents.map(
                                        (student) => (

                                            <tr
                                                key={
                                                    student.student_id
                                                }
                                            >

                                                <td>

                                                    <div className="student-name">

                                                        <div className="student-avatar">

                                                            {student.name
                                                                ?.charAt(0)
                                                                ?.toUpperCase()}

                                                        </div>

                                                        <div>

                                                            <strong>
                                                                {student.name}
                                                            </strong>

                                                            <span>
                                                                {student.email}
                                                            </span>

                                                        </div>

                                                    </div>

                                                </td>


                                                <td>

                                                    {student.college ||
                                                        "Not provided"}

                                                </td>


                                                <td>

                                                    {student.branch ||
                                                        "Not provided"}

                                                </td>


                                                <td>

                                                    <span className="cgpa-badge">

                                                        {student.cgpa ??
                                                            "N/A"}

                                                    </span>

                                                </td>


                                                <td>

                                                    {student.graduation_year ||
                                                        "N/A"}

                                                </td>


                                                <td>

                                                    <div className="student-actions">

                                                        <button
                                                            className="view-btn"
                                                            onClick={() =>
                                                                setSelectedStudent(
                                                                    student
                                                                )
                                                            }
                                                        >
                                                            View
                                                        </button>


                                                        <button
                                                            className="delete-btn"
                                                            disabled={
                                                                deletingId ===
                                                                student.student_id
                                                            }
                                                            onClick={() =>
                                                                handleDelete(
                                                                    student.student_id
                                                                )
                                                            }
                                                        >

                                                            {deletingId ===
                                                            student.student_id
                                                                ? "Deleting..."
                                                                : "Delete"}

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )}

                                </tbody>

                            </table>

                        </div>

                    </section>

                )}


                {/* =================================================
                    STUDENT DETAILS MODAL
                ================================================= */}

                {selectedStudent && (

                    <div
                        className="student-modal-overlay"
                        onClick={() =>
                            setSelectedStudent(null)
                        }
                    >

                        <div
                            className="student-modal"
                            onClick={(e) =>
                                e.stopPropagation()
                            }
                        >

                            <div className="modal-header">

                                <div>

                                    <span>
                                        STUDENT PROFILE
                                    </span>

                                    <h2>
                                        {selectedStudent.name}
                                    </h2>

                                </div>

                                <button
                                    className="modal-close"
                                    onClick={() =>
                                        setSelectedStudent(null)
                                    }
                                >
                                    ×
                                </button>

                            </div>


                            <div className="student-details-grid">


                                <div className="detail-item">

                                    <span>
                                        Email
                                    </span>

                                    <strong>
                                        {selectedStudent.email}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        Phone
                                    </span>

                                    <strong>
                                        {selectedStudent.phone ||
                                            "Not provided"}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        College
                                    </span>

                                    <strong>
                                        {selectedStudent.college ||
                                            "Not provided"}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        Branch
                                    </span>

                                    <strong>
                                        {selectedStudent.branch ||
                                            "Not provided"}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        CGPA
                                    </span>

                                    <strong>
                                        {selectedStudent.cgpa ??
                                            "Not provided"}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        Graduation Year
                                    </span>

                                    <strong>
                                        {selectedStudent.graduation_year ||
                                            "Not provided"}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        Backlogs
                                    </span>

                                    <strong>
                                        {selectedStudent.backlogs ?? 0}
                                    </strong>

                                </div>


                                <div className="detail-item">

                                    <span>
                                        Account Created
                                    </span>

                                    <strong>
                                        {selectedStudent.created_at
                                            ? new Date(
                                                selectedStudent.created_at
                                            ).toLocaleDateString()
                                            : "N/A"}
                                    </strong>

                                </div>

                            </div>


                            <div className="student-links">

                                {selectedStudent.github_url && (

                                    <a
                                        href={
                                            selectedStudent.github_url
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        GitHub ↗
                                    </a>

                                )}


                                {selectedStudent.linkedin_url && (

                                    <a
                                        href={
                                            selectedStudent.linkedin_url
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        LinkedIn ↗
                                    </a>

                                )}


                                {selectedStudent.resume_url && (

                                    <a
                                        href={
                                            selectedStudent.resume_url
                                        }
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Resume ↗
                                    </a>

                                )}

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </main>
    );
}

export default AdminStudents;