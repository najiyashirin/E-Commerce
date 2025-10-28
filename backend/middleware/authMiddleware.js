// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');

// Load the secret from environment variables
const JWT_SECRET = process.env.JWT_SECRET; 

const protect = (req, res, next) => {
    let token;

    // Check for "Bearer <token>" in the Authorization header
    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header (removes 'Bearer ')
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(token, JWT_SECRET);

            // Attach user data from the token payload to the request
            req.user = decoded; 

            next(); // Proceed to the next middleware or controller function
        } catch (error) {
            console.error('JWT verification error:', error.message);
            // Token is invalid, expired, or signature is bad
            return res.status(401).json({ message: 'Not authorized, token failed or expired' });
        }
    }

    if (!token) {
        // No token provided in the header
        return res.status(401).json({ message: 'Not authorized, no token provided' });
    }
};

module.exports = { protect };