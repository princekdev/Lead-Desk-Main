import React, { useState } from "react";
import { STATUS_OPTIONS } from "../utils/validateLeadForm";
import { useToast } from "../hooks/useToast";

const StatusDropdown = ({ leadId, status, onChange }) => {
  const [updating, setUpdating] = useState(false);
  const { showToast } = useToast();

  const handleChange = async (e) => {
    const newStatus = e.target.value;
    if (newStatus === status) return;
    setUpdating(true);
    const result = await onChange(leadId, newStatus);
    setUpdating(false);
    if (result?.success) {
      showToast(`Status updated to ${newStatus}`, "success");
    } else {
      showToast(result?.message || "Could not update status", "error");
    }
  };

  return (
    <select
      value={status}
      onChange={handleChange}
      disabled={updating}
      className="rounded-lg border border-ink/10 bg-white px-2.5 py-1.5 text-xs font-medium text-ink transition focus:border-indigo focus:ring-2 focus:ring-indigo/20 disabled:opacity-50"
    >
      {STATUS_OPTIONS.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  );
};

export default StatusDropdown;
