import React from 'react';
import { REPORT_STATUS_STYLES, QUICK_ACTION_PRESETS } from '../utils/constants';

export default function ReportsTab({
  filteredReports,
  reportStatusFilter,
  setReportStatusFilter,
  reportSearch,
  setReportSearch,
  onRefresh,
  handleQuickVerifyReport,
  openReportActionModal,
  actionModalReport,
  setActionModalReport,
  actionStatus,
  setActionStatus,
  actionTakenText,
  setActionTakenText,
  actionNotesText,
  setActionNotesText,
  submittingReportAction,
  handleSubmitReportAction
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">
            Citizen Incident Reports &amp; Action Console
          </h2>
          <p className="text-xs sc-muted">
            Verify reports once, start investigation, or resolve problems — actions immediately
            sync to the Citizen Mobile App
          </p>
        </div>
        <button
          onClick={onRefresh}
          className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
        >
          🔄 Refresh Reports
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            'ALL',
            'REPORTED',
            'COMMUNITY_VERIFIED',
            'UNDER_REVIEW',
            'RESOLVED',
            'DISMISSED'
          ].map((st) => (
            <button
              key={st}
              onClick={() => setReportStatusFilter(st)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition ${
                reportStatusFilter === st ? 'sc-marple-btn' : 'sc-btn-soft'
              }`}
            >
              {st === 'COMMUNITY_VERIFIED' ? 'VERIFIED' : st.replace(/_/g, ' ')}
            </button>
          ))}
        </div>
        <input
          type="text"
          value={reportSearch}
          onChange={(e) => setReportSearch(e.target.value)}
          placeholder="Search reports by locality or text..."
          className="px-3.5 py-1.5 sc-input rounded-xl text-xs w-64"
        />
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px] tracking-wider">
            <tr>
              <th className="p-3.5">Category &amp; Locality</th>
              <th className="p-3.5">Incident Description</th>
              <th className="p-3.5">Severity</th>
              <th className="p-3.5">Status &amp; Verifications</th>
              <th className="p-3.5">Authority Action / Notes</th>
              <th className="p-3.5">Controls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {filteredReports.map((r) => {
              const isAlreadyVerified = [
                'COMMUNITY_VERIFIED',
                'UNDER_REVIEW',
                'RESOLVED'
              ].includes(r.reportStatus);
              const isResolved = r.reportStatus === 'RESOLVED';

              return (
                <tr key={r._id} className="sc-row-hover">
                  <td className="p-3.5 align-top">
                    <p className="font-bold sc-text">{r.category}</p>
                    <p className="text-[11px] text-[#CA2851] font-medium">
                      {r.locality?.name || 'N/A'}
                    </p>
                    <p className="text-[10px] sc-muted mt-0.5">
                      {new Date(r.createdAt).toLocaleDateString()}
                    </p>
                  </td>
                  <td className="p-3.5 align-top sc-text-2 max-w-xs">
                    <p className="line-clamp-2">{r.sanitizedDescription || r.description}</p>
                    {r.latitude != null && r.longitude != null && (
                      <a
                        href={`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block text-[10px] text-emerald-700 font-semibold hover:underline mt-1"
                      >
                        📍 View Coords ›
                      </a>
                    )}
                  </td>
                  <td className="p-3.5 align-top">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.severity === 'CRITICAL'
                          ? 'bg-rose-50 text-[#CA2851] border border-[#FF6766]'
                          : r.severity === 'HIGH'
                          ? 'bg-[#FFE3B3]/70 text-amber-900 border border-[#FFB173]'
                          : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                    >
                      {r.severity || 'MEDIUM'}
                    </span>
                  </td>
                  <td className="p-3.5 align-top space-y-1">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        REPORT_STATUS_STYLES[r.reportStatus] || REPORT_STATUS_STYLES.REPORTED
                      }`}
                    >
                      {(r.reportStatus || r.status || 'REPORTED').replace(/_/g, ' ')}
                    </span>
                    <p className="text-[10px] sc-muted">
                      ✓ {r.verifiedBy?.length || r.verificationCount || 0} verification(s)
                    </p>
                  </td>
                  <td className="p-3.5 align-top max-w-xs">
                    {r.actionTaken ? (
                      <div>
                        <p className="text-[11px] font-semibold text-emerald-700">
                          {r.actionTaken}
                        </p>
                        {r.resolutionNotes && (
                          <p className="text-[10px] sc-muted mt-0.5">{r.resolutionNotes}</p>
                        )}
                        {r.reviewedBy?.fullName && (
                          <p className="text-[10px] text-[#CA2851] mt-0.5">
                            By {r.reviewedBy.fullName} ({r.reviewedBy.role})
                          </p>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] sc-muted italic">Pending review</span>
                    )}
                  </td>
                  <td className="p-3.5 align-top">
                    <div className="flex flex-wrap gap-1.5">
                      {isAlreadyVerified ? (
                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-default">
                          ✓ Verified
                        </span>
                      ) : (
                        <button
                          onClick={() => handleQuickVerifyReport(r)}
                          className="px-2.5 py-1 bg-[#FFB173] hover:opacity-90 text-[#1A1115] rounded-lg text-[10px] font-bold"
                        >
                          Verify
                        </button>
                      )}

                      <button
                        onClick={() =>
                          openReportActionModal(
                            r,
                            isResolved
                              ? 'RESOLVED'
                              : r.reportStatus === 'REPORTED'
                              ? 'UNDER_REVIEW'
                              : 'RESOLVED'
                          )
                        }
                        className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                      >
                        {isResolved ? 'Update Resolution' : 'Action / Resolve'}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filteredReports.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center sc-muted">
                  No reports match this filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {actionModalReport && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl p-6 max-w-lg w-full space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-base font-bold sc-text">
                  Take Authority Action / Resolve Problem
                </h3>
                <p className="text-xs sc-muted mt-0.5">
                  {actionModalReport.category} • {actionModalReport.locality?.name || 'Locality'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActionModalReport(null)}
                className="sc-muted hover:text-[#CA2851] text-lg font-bold"
              >
                ×
              </button>
            </div>

            <div className="p-3 sc-card-soft rounded-xl text-xs sc-text-2">
              {actionModalReport.sanitizedDescription || actionModalReport.description}
            </div>

            <form onSubmit={handleSubmitReportAction} className="space-y-3">
              <div>
                <label className="text-xs font-semibold sc-text-2 block mb-1">
                  New Report Status (visible on Citizen Mobile App)
                </label>
                <select
                  value={actionStatus}
                  onChange={(e) => {
                    const val = e.target.value;
                    setActionStatus(val);
                    setActionTakenText(QUICK_ACTION_PRESETS[val] || '');
                  }}
                  className="w-full px-3 py-2 sc-input rounded-xl text-xs"
                >
                  <option value="COMMUNITY_VERIFIED">VERIFIED (Confirmed Report)</option>
                  <option value="UNDER_REVIEW">UNDER REVIEW (Police / Team Inspecting)</option>
                  <option value="RESOLVED">RESOLVED (Problem Solved / Hazard Cleared)</option>
                  <option value="DISMISSED">DISMISSED (Closed / No Hazard)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold sc-text-2 block mb-1">
                  Official Action Taken (headline shown on Mobile App)
                </label>
                <input
                  type="text"
                  required
                  value={actionTakenText}
                  onChange={(e) => setActionTakenText(e.target.value)}
                  placeholder="e.g. Patrol unit dispatched & broken streetlight repaired"
                  className="w-full px-3 py-2 sc-input rounded-xl text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold sc-text-2 block mb-1">
                  Detailed Resolution Notes (optional)
                </label>
                <textarea
                  rows={3}
                  value={actionNotesText}
                  onChange={(e) => setActionNotesText(e.target.value)}
                  placeholder="Enter resolution summary or citizen instructions..."
                  className="w-full px-3 py-2 sc-input rounded-xl text-xs"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActionModalReport(null)}
                  className="px-4 py-2 sc-btn-soft text-xs rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReportAction}
                  className="px-4 py-2 sc-marple-btn text-xs rounded-xl font-semibold disabled:opacity-50"
                >
                  {submittingReportAction ? 'Saving Action...' : 'Publish Status & Action'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
