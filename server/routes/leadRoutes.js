const express = require("express");
const router = express.Router();

const { createLead, getLeads, updateLeadStatus } = require("../controllers/leadController");
const { createLeadRules, updateStatusRules } = require("../middleware/validateLead");
const preventDuplicateLead = require("../middleware/preventDuplicate");
const { requireAuth } = require("../middleware/requireAuth");

// POST /api/leads — public, this is the lead capture form
router.post("/", createLeadRules, preventDuplicateLead, createLead);

// GET /api/leads — admin only
router.get("/", requireAuth, getLeads);

// PATCH /api/leads/:id/status — admin only
router.patch("/:id/status", requireAuth, updateStatusRules, updateLeadStatus);

module.exports = router;
