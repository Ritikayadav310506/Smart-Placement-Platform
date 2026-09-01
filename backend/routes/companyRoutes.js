const express = require("express");

const {
    getCompanies,
    getCompany,
    addCompany,
    removeCompany
} = require("../controller/companyController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();


// ========================================
// GET ALL COMPANIES
// GET /api/companies
// ========================================

router.get(
    "/",
    authMiddleware,
    adminMiddleware,
    getCompanies
);


// ========================================
// GET COMPANY BY ID
// GET /api/companies/:companyId
// ========================================

router.get(
    "/:companyId",
    authMiddleware,
    adminMiddleware,
    getCompany
);


// ========================================
// CREATE COMPANY
// POST /api/companies
// ========================================

router.post(
    "/",
    authMiddleware,
    adminMiddleware,
    addCompany
);


// ========================================
// DELETE COMPANY
// DELETE /api/companies/:companyId
// ========================================

router.delete(
    "/:companyId",
    authMiddleware,
    adminMiddleware,
    removeCompany
);


module.exports = router;