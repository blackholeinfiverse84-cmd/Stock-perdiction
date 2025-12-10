// Auth controller - Using Supabase for authentication
// These endpoints are kept for API compatibility but auth is handled by Supabase on frontend

// Register new user
exports.register = async (req, res) => {
    res.status(200).json({ 
        success: true,
        message: 'Please use Supabase authentication on the frontend.'
    });
};

// Login user
exports.login = async (req, res) => {
    res.status(200).json({ 
        success: true,
        message: 'Please use Supabase authentication on the frontend.'
    });
};

// Verify token (for protected routes)
exports.verifyToken = async (req, res) => {
    res.status(200).json({ 
        success: true,
        message: 'Token verification handled by Supabase on frontend.'
    });
};

