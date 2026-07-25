const Lead = require("../models/Lead");

// @desc    Create a new lead
// @route   POST /api/leads
// @access  Public
const createLead = async (req, res, next) => {
  try {
    const { name, email, budget, message } = req.body;

    const lead = await Lead.create({ name, email, budget, message });

    res.status(201).json({
      success: true,
      message: "Thank you! Your submission has been received.",
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all leads (optionally filtered by search query)
// @route   GET /api/leads?search=term
// @access  Public (no auth in this version)
const getLeads = async (req, res, next) => {
  try {
    const { search } = req.query;

    let filter = {};
    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter = { $or: [{ name: regex }, { email: regex }] };
    }

    const leads = await Lead.find(filter).sort({ createdAt: -1 });

    const stats = {
      total: leads.length,
    };

    res.status(200).json({
      success: true,
      count: leads.length,
      data: leads,
      stats,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a lead's status
// @route   PATCH /api/leads/:id/status
// @access  Public (no auth in this version)
const updateLeadStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const lead = await Lead.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Lead status updated",
      data: lead,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createLead, getLeads, updateLeadStatus };
