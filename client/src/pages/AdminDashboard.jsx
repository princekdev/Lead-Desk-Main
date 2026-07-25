import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLeads } from "../hooks/useLeads";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import StatCard from "../components/StatCard";
import SearchBar from "../components/SearchBar";
import LeadTable from "../components/LeadTable";
import LoadingState from "../components/LoadingState";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

const icons = {
  total: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 9h8M8 13h5" strokeLinecap="round" />
    </svg>
  ),
  new: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 4v16m8-8H4" strokeLinecap="round" />
    </svg>
  ),
  contacted: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 11.5a8.38 8.38 0 01-9.36 8.32A8.5 8.5 0 013 12.5 8.38 8.38 0 0111.32 3a8.5 8.5 0 019.68 8.5z" strokeLinejoin="round" />
    </svg>
  ),
  closed: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

const AdminDashboard = () => {
  const { leads, stats, search, setSearch, loading, error, sessionExpired, reload, changeStatus } = useLeads();
  const { admin, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionExpired) {
      showToast("Your session has expired. Please log in again.", "error");
      navigate("/login", { replace: true });
    }
  }, [sessionExpired, navigate, showToast]);

  const handleLogout = async () => {
    await logout();
    showToast("Logged out successfully", "success");
    navigate("/login", { replace: true });
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs uppercase tracking-widest text-indigo">Admin</span>
          <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">Lead Dashboard</h1>
          <p className="text-sm text-ink/50">
            {admin ? `Signed in as ${admin.email}` : "Track and manage every inquiry that comes through LeadDesk Mini."}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="btn-secondary self-start !border-ink/10 !bg-ink/5 !text-ink hover:!bg-ink/10"
        >
          Log out
        </button>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard label="Total Leads" value={stats.total} accent="indigo" icon={icons.total} />
        <StatCard label="New" value={stats.new} accent="signal" icon={icons.new} />
        <StatCard label="Contacted" value={stats.contacted} accent="amber" icon={icons.contacted} />
        <StatCard label="Closed" value={stats.closed} accent="ink" icon={icons.closed} />
      </div>

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={search} onChange={setSearch} />
        <p className="text-xs text-ink/40">
          {loading ? "Refreshing..." : `${leads.length} result${leads.length === 1 ? "" : "s"}`}
        </p>
      </div>

      {loading ? (
        <LoadingState label="Loading leads..." />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : leads.length === 0 ? (
        <EmptyState
          title={search ? "No matching leads" : "No leads yet"}
          detail={
            search
              ? "Try a different name or email."
              : "Once someone submits the lead form, it will show up here."
          }
          actionLabel={search ? "Clear search" : undefined}
          onAction={() => setSearch("")}
        />
      ) : (
        <LeadTable leads={leads} onStatusChange={changeStatus} />
      )}
    </section>
  );
};

export default AdminDashboard;
