const express = require("express");

const {
    getMySkills,
    addMySkill,
    deleteMySkill
} = require("../controller/skillController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// GET MY SKILLS
// ========================================

router.get(
    "/",
    authMiddleware,
    getMySkills
);


// ========================================
// ADD MY SKILL
// ========================================

router.post(
    "/",
    authMiddleware,
    addMySkill
);


// ========================================
// DELETE MY SKILL
// ========================================

router.delete(
    "/:skillId",
    authMiddleware,
    deleteMySkill
);


module.exports = router;