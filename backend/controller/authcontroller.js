const bcrypt = require("bcryptjs");

const {
    findUserByEmail,
    createUser,
    createStudent
} = require("../models/userModel");

const registerStudent = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            phone,
            college,
            branch,
            cgpa,
            graduation_year,
            backlogs,
            github_url,
            linkedin_url
        } = req.body;

        // Validate required fields
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        // Check if email already exists
        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const userId = await createUser(
            name,
            email,
            hashedPassword,
            "STUDENT"
        );

        // Create student profile
        await createStudent(
            userId,
            phone || null,
            college || null,
            branch || null,
            cgpa || null,
            graduation_year || null,
            backlogs ?? 0,
            github_url || null,
            linkedin_url || null
        );

        return res.status(201).json({
            success: true,
            message: "Student registered successfully",
            user_id: userId
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Registration failed",
            error: error.message
        });
    }
};

module.exports = {
    registerStudent
};