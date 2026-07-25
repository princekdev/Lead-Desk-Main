import api from "./api";

/**
 * Submits a new lead from the public lead form.
 */
export const createLead = async (leadData) => {
  const response = await api.post("/leads", leadData);
  return response.data;
};

/**
 * Fetches all leads, optionally filtered by a search term
 * matching name or email.
 */
export const fetchLeads = async (search = "") => {
  const response = await api.get("/leads", {
    params: search ? { search } : {},
  });
  return response.data;
};

/**
 * Updates the status of a single lead.
 */
export const updateLeadStatus = async (id, status) => {
  const response = await api.patch(`/leads/${id}/status`, { status });
  return response.data;
};
