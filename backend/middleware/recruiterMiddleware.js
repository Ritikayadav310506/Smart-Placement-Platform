// ========================================
// RECRUITER MIDDLEWARE
// ========================================

const recruiterMiddleware = (req, res, next) => {

    try {

        // authMiddleware ke baad req.user available hona chahiye
        if (!req.user) {

            return res.status(401).json({
                success: false,
                message: "Authentication required"
            });

        }

        // Role check
        if (req.user.role !== "RECRUITER") {

            return res.status(403).json({
                success: false,
                message: "Recruiter access required"
            });

        }

        next();

    } catch (error) {

        console.error(
            "Recruiter middleware error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Authorization failed"
        });
    }
};


module.exports = recruiterMiddleware;