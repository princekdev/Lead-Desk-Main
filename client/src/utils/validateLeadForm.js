const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const BUDGET_OPTIONS = [
  "Under $500",
  "$500-1000",
  "$1000-5000",
  "Above $5000",
];

export const STATUS_OPTIONS = ["New", "Contacted", "Closed"];

/**
 * Validates the lead form fields on the client, mirroring (but not
 * replacing) the server-side validation. Returns an object keyed by
 * field name; an empty object means the form is valid.
 */
export const validateLeadForm = (values) => {
  const errors = {};

  const name = values.name?.trim() || "";
  if (!name) {
    errors.name = "Name is required";
  } else if (name.length < 3) {
    errors.name = "Name must be at least 3 characters";
  }

  const email = values.email?.trim() || "";
  if (!email) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!values.budget) {
    errors.budget = "Please select a budget range";
  }

  const message = values.message?.trim() || "";
  if (!message) {
    errors.message = "Message is required";
  } else if (message.length < 15) {
    errors.message = "Message must be at least 15 characters";
  }

  return errors;
};
