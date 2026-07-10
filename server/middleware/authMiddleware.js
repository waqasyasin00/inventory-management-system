const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 🛡️ Middleware to protect routes against unauthenticated requests
exports.protect = async (req, res, next) => {
    let token;

    // Check incoming headers authorization signatures
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract token from Bearer <token> structure
            token = req.headers.authorization.split(' ')[1];

            // Verify JWT Token signature integrity
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Fetch target user mappings from cluster and inject into request context
            req.user = await User.findById(decoded.id);
            
            if (!req.user) {
                return res.status(401).json({ success: false, message: 'No user found with this active token reference' });
            }

            next(); // Pass control to the next endpoint handler safely
        } catch (error) {
            return res.status(401).json({ success: false, message: 'Not authorized, token verification failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, missing session token coordinates' });
    }
};

// 👑 Middleware for Role-Based Access Control (RBAC)
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: `User role [${req.user.role}] is unauthorized to access this operational coordinate` 
            });
        }
        next();
    };
};