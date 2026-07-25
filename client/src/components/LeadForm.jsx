import React, { useState } from "react";
import FormField from "./FormField";
import { validateLeadForm, BUDGET_OPTIONS } from "../utils/validateLeadForm";
import { createLead } from "../services/leadService";
import { useToast } from "../hooks/useToast";

const initialValues = { name: "", email: "", budget: "", message: "" };

const LeadForm = ({ compact = false }) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { showToast } = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const fieldErrors = validateLeadForm(values);
    setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLeadForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await createLead(values);
      setSubmitted(true);
      setValues(initialValues);
      showToast("Lead submitted successfully!", "success");
    } catch (err) {
      const apiErrors = err.response?.data?.errors;
      if (apiErrors) {
        const mapped = {};
        apiErrors.forEach((e) => (mapped[e.field] = e.message));
        setErrors(mapped);
      }
      showToast(
        err.response?.data?.message || "Something went wrong. Please try again.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-signal/15 text-signal-dark">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="font-display text-lg font-semibold text-ink">
          Thanks — we've got it.
        </h3>
        <p className="max-w-sm text-sm text-ink/55">
          Your lead has been recorded. Our team will be in touch shortly based
          on the details you shared.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="btn-secondary mt-2 !border-ink/10 !bg-ink/5 !text-ink hover:!bg-ink/10"
        >
          Submit another lead
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={compact ? "space-y-4" : "space-y-5"}>
      <FormField
        label="Full Name"
        name="name"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.name}
        placeholder="Jane Doe"
      />
      <FormField
        label="Email Address"
        name="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.email}
        placeholder="jane@company.com"
      />
      <FormField
        label="Budget Range"
        name="budget"
        value={values.budget}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.budget}
        options={BUDGET_OPTIONS}
      />
      <FormField
        label="Message"
        name="message"
        type="textarea"
        value={values.message}
        onChange={handleChange}
        onBlur={handleBlur}
        error={errors.message}
        placeholder="Tell us a little about what you need..."
        rows={compact ? 3 : 4}
      />

      <button type="submit" disabled={submitting} className="btn-primary w-full !bg-indigo !text-white hover:!bg-indigo-dark">
        {submitting ? (
          <>
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Submitting...
          </>
        ) : (
          "Submit Lead"
        )}
      </button>
    </form>
  );
};

export default LeadForm;
