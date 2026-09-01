const pool = require("../config/db");


// ========================================
// GET ALL STUDENTS
// ========================================

const getAllStudents = async () => {

    const [rows] = await pool.execute(`
        SELECT
            u.user_id,
            u.name,
            u.email,
            u.role,

            s.student_id,
            s.phone,
            s.college,
            s.branch,
            s.cgpa,
            s.graduation_year,
            s.backlogs,
            s.github_url,
            s.linkedin_url

        FROM users u

        INNER JOIN students s
            ON u.user_id = s.user_id

        WHERE u.role = 'STUDENT'

        ORDER BY u.user_id DESC
    `);

    return rows;
};


// ========================================
// GET STUDENT BY ID
// ========================================

const getStudentById = async (studentId) => {

    const [rows] = await pool.execute(`
        SELECT
            u.user_id,
            u.name,
            u.email,
            u.role,

            s.student_id,
            s.phone,
            s.college,
            s.branch,
            s.cgpa,
            s.graduation_year,
            s.backlogs,
            s.github_url,
            s.linkedin_url

        FROM users u

        INNER JOIN students s
            ON u.user_id = s.user_id

        WHERE s.student_id = ?
        AND u.role = 'STUDENT'
    `, [studentId]);

    return rows[0];
};


// ========================================
// DELETE STUDENT
// ========================================

const deleteStudent = async (studentId) => {

    const connection = await pool.getConnection();

    try {

        await connection.beginTransaction();


        // Find user ID first

        const [studentRows] = await connection.execute(
            `
            SELECT user_id
            FROM students
            WHERE student_id = ?
            `,
            [studentId]
        );


        if (studentRows.length === 0) {
            await connection.rollback();
            return false;
        }


        const userId = studentRows[0].user_id;


        // Delete student profile

        await connection.execute(
            `
            DELETE FROM students
            WHERE student_id = ?
            `,
            [studentId]
        );


        // Delete user account

        await connection.execute(
            `
            DELETE FROM users
            WHERE user_id = ?
            AND role = 'STUDENT'
            `,
            [userId]
        );


        await connection.commit();

        return true;

    } catch (error) {

        await connection.rollback();

        throw error;

    } finally {

        connection.release();

    }
};


// ========================================
// COUNT STUDENTS
// ========================================

const countStudents = async () => {

    const [rows] = await pool.execute(`
        SELECT COUNT(*) AS total
        FROM users
        WHERE role = 'STUDENT'
    `);

    return rows[0].total;
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    getAllStudents,
    getStudentById,
    deleteStudent,
    countStudents
};