const pool = require("../config/db");

const findUserByEmail = async (email) => {
    const [rows] = await pool.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
};

const createUser = async (name, email, password, role) => {
    const [result] = await pool.execute(
        `INSERT INTO users (name, email, password, role)
         VALUES (?, ?, ?, ?)`,
        [name, email, password, role]
    );

    return result.insertId;
};

const createStudent = async (
    userId,
    phone,
    college,
    branch,
    cgpa,
    graduationYear,
    backlogs,
    githubUrl,
    linkedinUrl
) => {
    const [result] = await pool.execute(
        `INSERT INTO students
        (user_id, phone, college, branch, cgpa, graduation_year, backlogs, github_url, linkedin_url)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            userId,
            phone,
            college,
            branch,
            cgpa,
            graduationYear,
            backlogs,
            githubUrl,
            linkedinUrl
        ]
    );

    return result.insertId;
};

module.exports = {
    findUserByEmail,
    createUser,
    createStudent
};