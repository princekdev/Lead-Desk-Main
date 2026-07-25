import { useCallback, useEffect, useState } from "react";
import { fetchLeads, updateLeadStatus } from "../services/leadService";

/**
 * Manages fetching, searching, and updating leads for the admin
 * dashboard. Search is debounced client-side to avoid firing a
 * request on every keystroke.
 */
export const useLeads = () => {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sessionExpired, setSessionExpired] = useState(false);

  const loadLeads = useCallback(async (term = "") => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchLeads(term);
      setLeads(res.data || []);
    } catch (err) {
      if (err.response?.status === 401) {
        setSessionExpired(true);
      } else {
        setError(
          err.response?.data?.message ||
            "Could not load leads. Check your connection and try again."
        );
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounce search input by 350ms
  useEffect(() => {
    const timeout = setTimeout(() => {
      loadLeads(search);
    }, 350);
    return () => clearTimeout(timeout);
  }, [search, loadLeads]);

  const changeStatus = useCallback(async (id, status) => {
    // Optimistic update for instant feedback
    setLeads((prev) =>
      prev.map((lead) => (lead._id === id ? { ...lead, status } : lead))
    );
    try {
      await updateLeadStatus(id, status);
      return { success: true };
    } catch (err) {
      if (err.response?.status === 401) {
        setSessionExpired(true);
        return { success: false, message: "Your session has expired. Please log in again." };
      }
      // Revert on failure by reloading from source of truth
      await loadLeads(search);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update status",
      };
    }
  }, [loadLeads, search]);

  const stats = {
    total: leads.length,
    new: leads.filter((l) => l.status === "New").length,
    contacted: leads.filter((l) => l.status === "Contacted").length,
    closed: leads.filter((l) => l.status === "Closed").length,
  };

  return {
    leads,
    stats,
    search,
    setSearch,
    loading,
    error,
    sessionExpired,
    reload: () => loadLeads(search),
    changeStatus,
  };
};
