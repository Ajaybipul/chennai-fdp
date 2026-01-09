const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    // 1️⃣ Read from cookie
    const tokenFromCookie = req.cookies?.token;

    // 2️⃣ Optional: fallback to header if you still support it
    const tokenFromHeader = req.header('auth-token');

    const token = tokenFromCookie || tokenFromHeader;

    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided' });
    }

    const verified = jwt.verify(token, process.env.JWT_SECRET);

    if (!verified || !verified.id) {
      return res.status(401).json({ message: 'Access denied. Invalid token payload' });
    }

    req.user = verified; // { id, iat, exp, ... }

    next();
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: 'Access denied. Invalid token payload' });
  }
};
