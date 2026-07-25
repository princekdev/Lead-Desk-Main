const { body, param, validationResult } = require("express-validator");
const { BUDGET_OPTIONS, STATUS_OPTIONS } = require("../models/Lead");

/**
 * Collects express-validator results and returns a 400 response
 * with field-level messages if any validation failed.
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

// Rules for creating a new lead — never trust the client, re-validate everything.
const createLeadRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 3 })
    .withMessage("Name must be at least 3 characters")
    .isLength({ max: 100 })
    .withMessage("Name cannot exceed 100 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please provide a valid email address")
    .normalizeEmail(),

  body("budget")
    .trim()
    .notEmpty()
    .withMessage("Budget range is required")
    .isIn(BUDGET_OPTIONS)
    .withMessage("Please select a valid budget range"),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ min: 15 })
    .withMessage("Message must be at least 15 characters")
    .isLength({ max: 2000 })
    .withMessage("Message cannot exceed 2000 characters"),

  handleValidationErrors,
];

// Rules for updating only the status field of an existing lead
const updateStatusRules = [
  param("id").isMongoId().withMessage("Invalid lead id"),
  body("status")
    .trim()
    .notEmpty()
    .withMessage("Status is required")
    .isIn(STATUS_OPTIONS)
    .withMessage("Status must be one of: New, Contacted, Closed"),
  handleValidationErrors,
];

module.exports = { createLeadRules, updateStatusRules };
