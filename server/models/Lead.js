const mongoose = require("mongoose");

const BUDGET_OPTIONS = ["Under $500", "$500-1000", "$1000-5000", "Above $5000"];
const STATUS_OPTIONS = ["New", "Contacted", "Closed"];

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [3, "Name must be at least 3 characters"],
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      maxlength: [150, "Email cannot exceed 150 characters"],
    },
    budget: {
      type: String,
      required: [true, "Budget range is required"],
      enum: {
        values: BUDGET_OPTIONS,
        message: "Please select a valid budget range",
      },
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
      minlength: [15, "Message must be at least 15 characters"],
      maxlength: [2000, "Message cannot exceed 2000 characters"],
    },
    status: {
      type: String,
      enum: {
        values: STATUS_OPTIONS,
        message: "Please select a valid status",
      },
      default: "New",
    },
  },
  { timestamps: true }
);

// Speeds up admin dashboard search on name/email
leadSchema.index({ name: "text", email: "text" });

module.exports = mongoose.model("Lead", leadSchema);
module.exports.BUDGET_OPTIONS = BUDGET_OPTIONS;
module.exports.STATUS_OPTIONS = STATUS_OPTIONS;
