const {
    getAllCompanies,
    getCompanyById,
    createCompany,
    deleteCompany
} = require("../models/companyModel");


// ========================================
// GET ALL COMPANIES
// ========================================

const getCompanies = async (req, res) => {
    try {

        const companies = await getAllCompanies();

        return res.status(200).json({
            success: true,
            count: companies.length,
            companies
        });

    } catch (error) {

        console.error("Get companies error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch companies",
            error: error.message
        });
    }
};


// ========================================
// GET COMPANY BY ID
// ========================================

const getCompany = async (req, res) => {
    try {

        const { companyId } = req.params;

        const company = await getCompanyById(companyId);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        return res.status(200).json({
            success: true,
            company
        });

    } catch (error) {

        console.error("Get company error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch company",
            error: error.message
        });
    }
};


// ========================================
// CREATE COMPANY
// ========================================

const addCompany = async (req, res) => {
    try {

        const {
            company_name,
            description,
            website,
            location
        } = req.body;


        // Validate company name
        if (
            !company_name ||
            company_name.trim() === ""
        ) {
            return res.status(400).json({
                success: false,
                message: "Company name is required"
            });
        }


        const cleanedName = company_name.trim();

        const cleanedDescription =
            description?.trim() || null;

        const cleanedWebsite =
            website?.trim() || null;

        const cleanedLocation =
            location?.trim() || null;


        // Check duplicate company
        const existingCompanies =
            await getAllCompanies();

        const alreadyExists =
            existingCompanies.some(
                company =>
                    company.company_name.toLowerCase() ===
                    cleanedName.toLowerCase()
            );


        if (alreadyExists) {
            return res.status(409).json({
                success: false,
                message: "Company already exists"
            });
        }


        // Create company
        const companyId = await createCompany(
            cleanedName,
            cleanedDescription,
            cleanedWebsite,
            cleanedLocation
        );


        return res.status(201).json({
            success: true,
            message: "Company created successfully",
            company_id: companyId
        });

    } catch (error) {

        console.error("Create company error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to create company",
            error: error.message
        });
    }
};


// ========================================
// DELETE COMPANY
// ========================================

const removeCompany = async (req, res) => {
    try {

        const { companyId } = req.params;


        // Check company
        const company =
            await getCompanyById(companyId);


        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }


        // Delete company
        const deletedRows =
            await deleteCompany(companyId);


        if (deletedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }


        return res.status(200).json({
            success: true,
            message: "Company deleted successfully"
        });

    } catch (error) {

        console.error("Delete company error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete company",
            error: error.message
        });
    }
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    getCompanies,
    getCompany,
    addCompany,
    removeCompany
};