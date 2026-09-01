const pool = require("../config/db");

// =====================================================
// GET ALL STUDENTS
// =====================================================

const getAllStudents = async (req, res) => {
    try {

        const [students] = await pool.query(`
            SELECT
                s.student_id,
                u.user_id,
                u.name,
                u.email,
                u.role,
                u.created_at,

                s.phone,
                s.college,
                s.branch,
                s.cgpa,
                s.graduation_year,
                s.backlogs,
                s.github_url,
                s.linkedin_url,
                s.resume_url

            FROM students s

            INNER JOIN users u
                ON s.user_id = u.user_id

            WHERE u.role = 'STUDENT'

            ORDER BY s.student_id DESC
        `);

        res.status(200).json({
            success: true,
            count: students.length,
            students
        });

    } catch (error) {

        console.error("Get students error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch students.",
            error: error.message
        });

    }
};


// =====================================================
// GET SINGLE STUDENT
// =====================================================

const getStudentById = async (req, res) => {

    const { id } = req.params;

    try {

        const [students] = await pool.query(`
            SELECT
                s.student_id,
                u.user_id,
                u.name,
                u.email,
                u.role,
                u.created_at,

                s.phone,
                s.college,
                s.branch,
                s.cgpa,
                s.graduation_year,
                s.backlogs,
                s.github_url,
                s.linkedin_url,
                s.resume_url

            FROM students s

            INNER JOIN users u
                ON s.user_id = u.user_id

            WHERE s.student_id = ?
              AND u.role = 'STUDENT'
        `, [id]);

        if (students.length === 0) {

            return res.status(404).json({
                success: false,
                message: "Student not found."
            });

        }

        res.status(200).json({
            success: true,
            student: students[0]
        });

    } catch (error) {

        console.error("Get student error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch student.",
            error: error.message
        });

    }
};


// =====================================================
// DELETE STUDENT
// =====================================================

const deleteStudent = async (req, res) => {

    const { id } = req.params;

    const connection = await pool.getConnection();

    try {

        await connection.beginTransaction();

        // Find the user_id connected with this student
        const [students] = await connection.query(
            `
            SELECT user_id
            FROM students
            WHERE student_id = ?
            `,
            [id]
        );

        if (students.length === 0) {

            await connection.rollback();

            return res.status(404).json({
                success: false,
                message: "Student not found."
            });

        }

        const userId = students[0].user_id;


        // Delete student profile
        await connection.query(
            `
            DELETE FROM students
            WHERE student_id = ?
            `,
            [id]
        );


        // Delete user account
        await connection.query(
            `
            DELETE FROM users
            WHERE user_id = ?
              AND role = 'STUDENT'
            `,
            [userId]
        );


        await connection.commit();

        res.status(200).json({
            success: true,
            message: "Student deleted successfully."
        });

    } catch (error) {

        await connection.rollback();

        console.error("Delete student error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete student.",
            error: error.message
        });

    } finally {

        connection.release();

    }
};


// =====================================================
// EXPORT
// =====================================================

module.exports = {
    getAllStudents,
    getStudentById,
    deleteStudent
};