const Lead = require("../models/Lead");

const DUPLICATE_WINDOW_MS = 30 * 1000; // 30 seconds

/**
 * Blocks a lead submission if the same email sent the same message
 * within the last 30 seconds. Guards against accidental double
 * clicks / double form submits, not a full anti-spam solution.
 */
const preventDuplicateLead = async (req, res, next) => {
  try {
    const { email, message } = req.body;
    if (!email || !message) return next();

    const recentDuplicate = await Lead.findOne({
      email: String(email).trim().toLowerCase(),
      message: String(message).trim(),
      createdAt: { $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS) },
    });

    if (recentDuplicate) {
      return res.status(409).json({
        success: false,
        message: "This lead was already submitted moments ago. Please wait before resubmitting.",
      });
    }

    next();
  } catch (error) {
    next(error);
  }
};

module.exports = preventDuplicateLead;
