const express = require("express");

const {
    registerStudent
} = require("../controller/authcontroller");

const router = express.Router();

router.post("/register", registerStudent);

module.exports = router;
