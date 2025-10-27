// middleware/verifyToken.js
const jwt = require('jsonwebtoken');
const SECRET_KEY = 'supersecretkey'; // Make sure this matches with what you use to sign

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  // Check if Bearer token is present
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const token = authHeader.split(' ')[1]; // Extract token after 'Bearer'

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.admin = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: 'Invalid or expired token' });
  }
}

module.exports = verifyToken;
