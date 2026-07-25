const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const { COOKIE_NAME } = require("../middleware/requireAuth");

const isProduction = process.env.NODE_ENV === "production";

// Shared cookie options. sameSite/secure need "none"/true in production
// so the cookie survives a cross-site Vercel <-> Render deployment.
const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  path: "/",
};

const generateToken = (adminId) =>
  jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// @desc    Log in an admin and set an HTTP-only auth cookie
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Explicitly select password since the schema excludes it by default
    const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select("+password");

    // Use the same generic message whether the email or password is wrong,
    // so we don't reveal which one was incorrect.
    if (!admin) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = generateToken(admin._id);
    res.cookie(COOKIE_NAME, token, cookieOptions);

    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear the auth cookie
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res, next) => {
  try {
    res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: undefined });
    res.status(200).json({ success: true, message: "Logged out successfully" });
  } catch (error) {
    next(error);
  }
};

// @desc    Return the currently authenticated admin
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    // req.admin is attached by the requireAuth middleware
    res.status(200).json({
      success: true,
      data: { id: req.admin._id, name: req.admin.name, email: req.admin.email },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { login, logout, getMe };
