import React from "react";

/**
 * Generic labeled form field. Renders a <select> when `options` is
 * provided, a <textarea> when `type="textarea"`, otherwise a text input.
 */
const FormField = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  options,
  rows = 4,
}) => {
  const sharedProps = {
    id: name,
    name,
    value,
    onChange,
    onBlur,
    className: `input-field ${error ? "input-error" : ""}`,
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${name}-error` : undefined,
  };

  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-ink/80">
        {label}
      </label>

      {options ? (
        <select {...sharedProps}>
          <option value="">Select a budget range</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea {...sharedProps} rows={rows} placeholder={placeholder} />
      ) : (
        <input {...sharedProps} type={type} placeholder={placeholder} />
      )}

      {error && (
        <p id={`${name}-error`} className="field-error-text">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
