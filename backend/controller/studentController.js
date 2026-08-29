const pool = require("../config/db");

// ========================================
// GET LOGGED-IN STUDENT PROFILE
// ========================================
const getStudentProfile = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const [rows] = await pool.execute(
            `SELECT
                u.user_id,
                u.name,
                u.email,
                u.role,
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
             WHERE u.user_id = ?`,
            [userId]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Student profile fetched successfully",
            student: rows[0]
        });

    } catch (error) {
        console.error("Get student profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch student profile",
            error: error.message
        });
    }
};


// ========================================
// UPDATE LOGGED-IN STUDENT PROFILE
// ========================================
const updateStudentProfile = async (req, res) => {
    try {
        const userId = req.user.user_id;

        const {
            phone,
            college,
            branch,
            cgpa,
            graduation_year,
            backlogs,
            github_url,
            linkedin_url
        } = req.body;


        // ========================================
        // CHECK STUDENT EXISTS
        // ========================================

        const [studentRows] = await pool.execute(
            `SELECT student_id
             FROM students
             WHERE user_id = ?`,
            [userId]
        );

        if (studentRows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found"
            });
        }


        // ========================================
        // UPDATE PROFILE
        // ========================================

        await pool.execute(
            `UPDATE students
             SET
                phone = ?,
                college = ?,
                branch = ?,
                cgpa = ?,
                graduation_year = ?,
                backlogs = ?,
                github_url = ?,
                linkedin_url = ?
             WHERE user_id = ?`,
            [
                phone || null,
                college || null,
                branch || null,
                cgpa !== undefined && cgpa !== "" ? cgpa : null,
                graduation_year || null,
                backlogs !== undefined && backlogs !== "" ? backlogs : null,
                github_url || null,
                linkedin_url || null,
                userId
            ]
        );


        // ========================================
        // FETCH UPDATED PROFILE
        // ========================================

        const [updatedRows] = await pool.execute(
            `SELECT
                u.user_id,
                u.name,
                u.email,
                u.role,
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
             WHERE u.user_id = ?`,
            [userId]
        );


        // ========================================
        // SUCCESS RESPONSE
        // ========================================

        return res.status(200).json({
            success: true,
            message: "Student profile updated successfully",
            student: updatedRows[0]
        });

    } catch (error) {
        console.error("Update student profile error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to update student profile",
            error: error.message
        });
    }
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    getStudentProfile,
    updateStudentProfile
};