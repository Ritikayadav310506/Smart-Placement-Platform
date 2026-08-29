const express = require("express");

const {
    registerStudent,
    loginUser
} = require("../controller/authcontroller");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerStudent);
router.post("/login", loginUser);

// Protected test route
router.get("/profile", authMiddleware, (req, res) => {
    res.json({
        success: true,
        message: "You are authenticated!",
        user: req.user
    });
});

module.exports = router;