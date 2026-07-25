const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

const COOKIE_NAME = "leaddesk_token";

/**
 * Verifies the JWT stored in the HTTP-only cookie. If valid, attaches
 * the authenticated admin (minus password) to req.admin and continues.
 * Otherwise responds 401 so the frontend can redirect to /login.
 */
const requireAuth = async (req, res, next) => {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Not authenticated. Please log in.",
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      const message =
        err.name === "TokenExpiredError"
          ? "Your session has expired. Please log in again."
          : "Invalid authentication token. Please log in again.";
      return res.status(401).json({ success: false, message });
    }

    const admin = await Admin.findById(decoded.id);
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Account no longer exists. Please log in again.",
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { requireAuth, COOKIE_NAME };
