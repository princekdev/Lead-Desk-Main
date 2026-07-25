import React from "react";
import StatusBadge from "./StatusBadge";
import StatusDropdown from "./StatusDropdown";

const formatDate = (isoString) =>
  new Date(isoString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const LeadTable = ({ leads, onStatusChange }) => {
  return (
    <>
      {/* Desktop / tablet table */}
      <div className="hidden overflow-x-auto rounded-2xl border border-ink/5 bg-white shadow-card md:block">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-ink/5 bg-ink/[0.02] text-xs uppercase tracking-wide text-ink/40">
              <th className="px-5 py-3.5 font-medium">Name</th>
              <th className="px-5 py-3.5 font-medium">Email</th>
              <th className="px-5 py-3.5 font-medium">Budget</th>
              <th className="px-5 py-3.5 font-medium">Message</th>
              <th className="px-5 py-3.5 font-medium">Status</th>
              <th className="px-5 py-3.5 font-medium">Date</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead._id} className="border-b border-ink/5 last:border-0 hover:bg-ink/[0.015]">
                <td className="px-5 py-4 font-medium text-ink">{lead.name}</td>
                <td className="px-5 py-4 text-ink/60">{lead.email}</td>
                <td className="px-5 py-4">
                  <span className="rounded-full bg-indigo/10 px-2.5 py-1 text-xs font-medium text-indigo">
                    {lead.budget}
                  </span>
                </td>
                <td className="max-w-xs px-5 py-4 text-ink/55">
                  <p className="line-clamp-2">{lead.message}</p>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-col gap-1.5">
                    <StatusBadge status={lead.status} />
                    <StatusDropdown leadId={lead._id} status={lead.status} onChange={onStatusChange} />
                  </div>
                </td>
                <td className="whitespace-nowrap px-5 py-4 text-ink/45">{formatDate(lead.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="flex flex-col gap-3 md:hidden">
        {leads.map((lead) => (
          <div key={lead._id} className="card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-semibold text-ink">{lead.name}</p>
                <p className="text-sm text-ink/55">{lead.email}</p>
              </div>
              <StatusBadge status={lead.status} />
            </div>

            <p className="mt-3 text-sm text-ink/60">{lead.message}</p>

            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="rounded-full bg-indigo/10 px-2.5 py-1 text-xs font-medium text-indigo">
                {lead.budget}
              </span>
              <span className="text-xs text-ink/40">{formatDate(lead.createdAt)}</span>
            </div>

            <div className="mt-3">
              <StatusDropdown leadId={lead._id} status={lead.status} onChange={onStatusChange} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default LeadTable;
