const express = require("express");
const router = express.Router();

const { login, logout, getMe } = require("../controllers/authController");
const { loginRules } = require("../middleware/validateAuth");
const { requireAuth } = require("../middleware/requireAuth");

// POST /api/auth/login
router.post("/login", loginRules, login);

// POST /api/auth/logout
router.post("/logout", requireAuth, logout);

// GET /api/auth/me
router.get("/me", requireAuth, getMe);

module.exports = router;
