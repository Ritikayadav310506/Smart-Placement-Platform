const pool = require("../config/db");


// ========================================
// GET ALL COMPANIES
// ========================================

const getAllCompanies = async () => {

    const [rows] = await pool.execute(
        `SELECT
            company_id,
            company_name,
            description,
            website,
            location,
            created_at
         FROM companies
         ORDER BY created_at DESC`
    );

    return rows;
};


// ========================================
// GET COMPANY BY ID
// ========================================

const getCompanyById = async (companyId) => {

    const [rows] = await pool.execute(
        `SELECT
            company_id,
            company_name,
            description,
            website,
            location,
            created_at
         FROM companies
         WHERE company_id = ?`,
        [companyId]
    );

    return rows[0];
};


// ========================================
// CREATE COMPANY
// ========================================

const createCompany = async (
    companyName,
    description,
    website,
    location
) => {

    const [result] = await pool.execute(
        `INSERT INTO companies
        (
            company_name,
            description,
            website,
            location
        )
        VALUES (?, ?, ?, ?)`,
        [
            companyName,
            description,
            website,
            location
        ]
    );

    return result.insertId;
};


// ========================================
// DELETE COMPANY
// ========================================

const deleteCompany = async (companyId) => {

    const [result] = await pool.execute(
        `DELETE FROM companies
         WHERE company_id = ?`,
        [companyId]
    );

    return result.affectedRows;
};


// ========================================
// EXPORT FUNCTIONS
// ========================================

module.exports = {
    getAllCompanies,
    getCompanyById,
    createCompany,
    deleteCompany
};