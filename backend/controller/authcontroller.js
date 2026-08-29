const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
    findUserByEmail,
    createUser,
    createStudent
} = require("../models/userModel");


// ===============================
// STUDENT REGISTRATION
// ===============================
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


// ===============================
// USER LOGIN
// ===============================
const loginUser = async (req, res) => {
    try {
        const {
            email,
            password
        } = req.body;

        // Validate required fields
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        // Find user by email
        const user = await findUserByEmail(email);

        // User not found
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Compare entered password with hashed password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        // Password incorrect
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Create JWT token
        const token = jwt.sign(
            {
                user_id: user.user_id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        // Login successful
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                user_id: user.user_id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed",
            error: error.message
        });
    }
};


// ===============================
// EXPORT CONTROLLERS
// ===============================
module.exports = {
    registerStudent,
    loginUser
};