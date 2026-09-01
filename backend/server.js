const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const pool = require("./config/db");
const authRoutes = require("./routes/authroutes");
const studentRoutes = require("./routes/studentRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const skillRoutes = require("./routes/skillRoutes");
const adminRoutes = require("./routes/adminRoutes");
const companyRoutes = require("./routes/companyRoutes");
const adminStudentRoutes = require("./routes/adminStudentRoutes");
const recruiterRoutes = require("./routes/recruiterRoutes");
console.log("STUDENT ROUTES LOADED");
console.log("SKILL ROUTES LOADED");
console.log("ADMIN ROUTES LOADED");
console.log("ADMIN STUDENT ROUTES LOADED");

const app = express();


app.use(cors());
app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/companies", companyRoutes);
app.use("/api/admin/students", adminStudentRoutes);
app.use("/api/recruiter", recruiterRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Smart Placement Platform API is running!");
});

// Database test route
app.get("/api/test-db", async (req, res) => {
    console.log("API DB CHECK:");
    console.log("USER:", process.env.DB_USER);
    console.log("PASSWORD:", process.env.DB_PASSWORD ? "LOADED" : "NOT LOADED");
    console.log("DATABASE:", process.env.DB_NAME);

    try {
        const [rows] = await pool.query("SELECT 1 AS result");

        res.json({
            success: true,
            message: "Database connected successfully!",
            data: rows
        });
    } 
    catch (error) {
        console.error("Database connection error:", error);

        res.status(500).json({
            success: false,
            message: "Database connection failed!",
            error: error.message
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Smart Placement Platform API is running on port ${PORT}`);
});