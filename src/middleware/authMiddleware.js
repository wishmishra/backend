const jwt = require('jsonwebtoken');
const db = require('../config/db');
const SECRET_KEY = process.env.JWT_SECRET || "your_jwt_secret";

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) {
    return res.status(401).json({ error: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);

    
    const [rows] = await db.query("SELECT token_version FROM users WHERE id = ?", [decoded.userId]);
    if (rows.length === 0) {
      return res.status(401).json({ error: "User not found" });
    }

    if (rows[0].token_version !== decoded.tokenVersion) {
      return res.status(401).json({ error: "Token is no longer valid, please log in again" });
    }

    req.user = decoded; // now available in routes
    next();
  } catch (err) {
    console.error("JWT error:", err);
    res.status(403).json({ error: "Invalid or expired token" });
  }
};

module.exports = authenticateToken;
