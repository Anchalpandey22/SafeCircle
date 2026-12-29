import React from 'react';
import { api } from '../api';

export default function UsersTab({
  pendingKycCount,
  kycFilter,
  setKycFilter,
  kycSubmissions,
  selectedKyc,
  setSelectedKyc,
  kycReviewNotes,
  setKycReviewNotes,
  submittingKycReview,
  handleReviewKyc,
  userVerificationFilter,
  setUserVerificationFilter,
  userSearch,
  setUserSearch,
  usersList,
  onRefresh,
  handleInspectUser,
  loadingUserDetails,
  selectedUserDetails,
  setSelectedUserDetails,
  handleToggleUserVerification,
  handleLiftRestriction,
  selectedUserToRestrict,
  setSelectedUserToRestrict,
  restrictMinutes,
  setRestrictMinutes,
  restrictReason,
  setRestrictReason,
  handleRestrict,
  setError
}) {
  return (
    <div className="space-y-5">
      {/* VIDEO KYC POLICE REVIEW QUEUE */}
      <div className="sc-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <h2 className="text-lg font-bold sc-text flex items-center gap-2">
              🎥 Police Video KYC Queue
              {pendingKycCount > 0 && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#CA2851] text-white">
                  {pendingKycCount} Pending Review
                </span>
              )}
            </h2>
            <p className="text-xs sc-muted">
              Watch citizen video recordings, verify their ID &amp; spoken KYC code, and approve or
              reject verification
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={kycFilter}
              onChange={(e) => setKycFilter(e.target.value)}
              className="px-3 py-1.5 sc-input rounded-xl text-xs font-medium"
            >
              <option value="PENDING">Pending Video KYC</option>
              <option value="APPROVED">Approved KYC</option>
              <option value="REJECTED">Rejected KYC</option>
              <option value="ALL">All Submissions</option>
            </select>
            <button
              onClick={onRefresh}
              className="px-3.5 py-1.5 sc-btn-soft rounded-xl text-xs font-semibold"
            >
              Refresh
            </button>
          </div>
        </div>

        {kycSubmissions.length === 0 ? (
          <div className="p-6 text-center rounded-xl sc-card-soft text-xs sc-muted">
            No {kycFilter === 'ALL' ? '' : kycFilter.toLowerCase()} Video KYC submissions right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {kycSubmissions.map((kyc) => (
              <div
                key={kyc._id}
                className="sc-card-soft rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-sm sc-text">{kyc.fullName}</p>
                      <p className="text-[11px] sc-muted font-mono">
                        {kyc.user?.email || 'Citizen'}
                      </p>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        kyc.status === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : kyc.status === 'REJECTED'
                          ? 'bg-rose-50 text-[#CA2851] border border-rose-200'
                          : 'bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]'
                      }`}
                    >
                      {kyc.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
                    <div>
                      <span className="sc-muted">Phone: </span>
                      <span className="font-semibold sc-text">{kyc.phone}</span>
                    </div>
                    <div>
                      <span className="sc-muted">KYC Code: </span>
                      <span className="font-bold text-[#CA2851] font-mono">
                        {kyc.verificationCode}
                      </span>
                    </div>
                    <div>
                      <span className="sc-muted">ID: </span>
                      <span className="font-semibold sc-text">
                        {kyc.idType} ({kyc.idNumberMasked})
                      </span>
                    </div>
                    <div>
                      <span className="sc-muted">Area: </span>
                      <span className="font-semibold sc-text">{kyc.locality?.name || 'N/A'}</span>
                    </div>
                  </div>

                  <p className="text-[11px] sc-text-2 line-clamp-2">
                    <span className="sc-muted">Address: </span>
                    {kyc.address}
                  </p>
                  <p className="text-[10px] sc-muted">
                    Submitted: {new Date(kyc.createdAt).toLocaleString()} • Storage:{' '}
                    <span className="font-bold sc-text">{kyc.storageProvider || 'MONGODB'}</span>
                  </p>
                </div>

                <button
                  onClick={() => {
                    setSelectedKyc(kyc);
                    setKycReviewNotes(kyc.reviewNotes || '');
                  }}
                  className="w-full py-2 sc-marple-btn rounded-xl text-xs font-semibold"
                >
                  🎥 Watch KYC Video &amp; Review
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-xl font-bold sc-text">Users, Citizen Verification &amp; Restrictions</h2>
          <p className="text-xs sc-muted">
            Approve verified citizens or restrict spam/abusive accounts
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            value={userVerificationFilter}
            onChange={(e) => setUserVerificationFilter(e.target.value)}
            className="px-3 py-1.5 sc-input rounded-xl text-xs"
          >
            <option value="ALL">All Statuses</option>
            <option value="UNVERIFIED">Unverified</option>
            <option value="PENDING">Pending Verification</option>
            <option value="VERIFIED">Verified</option>
          </select>
          <input
            type="text"
            placeholder="Search by name/email..."
            value={userSearch}
            onChange={(e) => setUserSearch(e.target.value)}
            className="px-3 py-1.5 sc-input rounded-xl text-xs"
          />
          <button
            onClick={onRefresh}
            className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
          >
            Search
          </button>
        </div>
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">User</th>
              <th className="p-3.5">Role</th>
              <th className="p-3.5">Verification</th>
              <th className="p-3.5">Messaging</th>
              <th className="p-3.5">Authority Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {usersList.map((u) => {
              const isRestricted =
                u.messagingRestrictedUntil && new Date(u.messagingRestrictedUntil) > new Date();
              const isVerified = u.verificationStatus === 'VERIFIED';

              return (
                <tr
                  key={u._id}
                  onClick={() => handleInspectUser(u._id)}
                  className="sc-row-hover cursor-pointer"
                >
                  <td className="p-3.5">
                    <p className="font-bold sc-text hover:text-[#CA2851] transition">
                      {u.fullName || u.name}
                    </p>
                    <p className="text-[10px] sc-muted font-mono">{u.email}</p>
                    <p className="text-[10px] text-[#CA2851] font-semibold mt-0.5">
                      {u.latestKycId
                        ? `🪪 ${u.latestKycId.idType} • Tap to view KYC details`
                        : 'Tap for profile details'}
                    </p>
                  </td>
                  <td className="p-3.5">
                    <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full sc-card-soft sc-text-2 font-semibold">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isVerified
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-[#FFE3B3]/70 text-amber-900 border border-[#FFB173]'
                      }`}
                    >
                      {u.verificationStatus || 'UNVERIFIED'}
                    </span>
                  </td>
                  <td className="p-3.5">
                    {isRestricted ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-[#CA2851] border border-[#FF6766]">
                        Restricted until{' '}
                        {new Date(u.messagingRestrictedUntil).toLocaleTimeString()}
                      </span>
                    ) : (
                      <span className="text-emerald-700 font-semibold text-[10px]">Active</span>
                    )}
                  </td>
                  <td className="p-3.5">
                    <div
                      className="flex flex-wrap gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        onClick={() => handleInspectUser(u._id)}
                        className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                      >
                        👤 Details &amp; KYC
                      </button>
                      {u.latestKycId && (
                        <button
                          onClick={async () => {
                            try {
                              const res = await api.getKycSubmissions({
                                status: 'ALL',
                                limit: 100
                              });
                              const match = (res?.submissions || []).find(
                                (k) =>
                                  String(k._id) ===
                                  String(u.latestKycId?._id || u.latestKycId)
                              );
                              if (match) {
                                setSelectedKyc(match);
                                setKycReviewNotes(match.reviewNotes || '');
                              } else {
                                setError('KYC recording could not be loaded.');
                              }
                            } catch (e) {
                              setError(e?.message || 'Failed to load KYC video');
                            }
                          }}
                          className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                        >
                          🎥 KYC Video
                        </button>
                      )}

                      {isVerified ? (
                        <button
                          onClick={() => handleToggleUserVerification(u, 'UNVERIFIED')}
                          className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                        >
                          Revoke Verify
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleUserVerification(u, 'VERIFIED')}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 rounded-lg text-[10px] text-white font-semibold"
                        >
                          ✓ Verify Citizen
                        </button>
                      )}

                      {isRestricted ? (
                        <button
                          onClick={() => handleLiftRestriction(u)}
                          className="px-2.5 py-1 sc-marple-btn rounded-lg text-[10px] font-semibold"
                        >
                          Lift Restriction
                        </button>
                      ) : (
                        <button
                          onClick={() => setSelectedUserToRestrict(u)}
                          className="px-2.5 py-1 bg-[#FFE3B3]/75 hover:bg-[#FFB173]/60 border border-[#FFB173] rounded-lg text-[10px] text-[#9E1B3D] font-bold"
                        >
                          Restrict
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
            {usersList.length === 0 && (
              <tr>
                <td colSpan="5" className="p-6 text-center sc-muted">
                  No users match this query.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Video KYC Inspection Modal */}
      {selectedKyc && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl p-6 max-w-3xl w-full max-h-[92vh] overflow-y-auto space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold sc-text">
                  🎥 Police Video KYC Inspection — {selectedKyc.fullName}
                </h3>
                <p className="text-xs sc-muted">
                  Verify citizen face, ID proof, residential details, and spoken challenge code
                  before approving
                </p>
              </div>
              <button
                onClick={() => setSelectedKyc(null)}
                className="px-2.5 py-1 sc-btn-soft rounded-lg text-xs font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left: Embedded Video Player + Uploaded Aadhaar/ID Photo */}
              <div className="space-y-3">
                <div className="rounded-xl overflow-hidden bg-black border border-[var(--sc-border)] flex flex-col items-center justify-center min-h-[220px]">
                  <video
                    key={selectedKyc._id}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[260px] object-contain bg-black"
                    src={api.getKycVideoUrl(selectedKyc)}
                  />
                </div>

                <div className="sc-card-soft rounded-xl p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold sc-text">
                      🪪 Uploaded {selectedKyc.idType || 'ID'} Document Photo
                    </span>
                    <a
                      href={api.getKycDocumentUrl(selectedKyc)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[11px] font-bold text-[#CA2851] hover:underline"
                    >
                      Full View ↗
                    </a>
                  </div>
                  <img
                    src={api.getKycDocumentUrl(selectedKyc)}
                    alt="Uploaded KYC ID Document"
                    className="w-full max-h-[190px] object-contain rounded-lg bg-white border border-[var(--sc-border)]"
                  />
                  <p className="text-[10px] sc-muted">
                    Media Storage:{' '}
                    <span className="font-bold sc-text">
                      {selectedKyc.storageProvider || 'MONGODB'}
                    </span>
                  </p>
                </div>
              </div>

              {/* Right: Citizen Submitted Details */}
              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-[#FFE3B3]/45 border border-[#FFB173]">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E1B3D]">
                    Expected Spoken Challenge Code in Video
                  </p>
                  <p className="text-2xl font-black font-mono tracking-widest text-[#CA2851] mt-1">
                    {selectedKyc.verificationCode}
                  </p>
                </div>

                <div className="sc-card-soft rounded-xl p-3.5 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="sc-muted">Full Name:</span>
                    <span className="font-bold sc-text">{selectedKyc.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="sc-muted">Email:</span>
                    <span className="font-mono sc-text">{selectedKyc.user?.email || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="sc-muted">Phone:</span>
                    <span className="font-bold sc-text">{selectedKyc.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="sc-muted">ID Proof:</span>
                    <span className="font-bold sc-text">
                      {selectedKyc.idType} • {selectedKyc.idNumberMasked}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="sc-muted">Locality:</span>
                    <span className="font-bold sc-text">{selectedKyc.locality?.name || 'N/A'}</span>
                  </div>
                  <div className="pt-1 border-t border-[var(--sc-border)]">
                    <span className="sc-muted block mb-0.5">Address:</span>
                    <span className="font-semibold sc-text">{selectedKyc.address}</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold sc-text-2 block mb-1">
                    Police Inspection Notes / Rejection Reason
                  </label>
                  <textarea
                    rows={2}
                    value={kycReviewNotes}
                    onChange={(e) => setKycReviewNotes(e.target.value)}
                    placeholder="e.g. Face & Aadhaar matched spoken code SC-XXXX (required if rejecting)"
                    className="w-full px-3 py-2 sc-input rounded-xl text-xs"
                  />
                </div>

                <div className="flex flex-wrap justify-end gap-2 pt-1">
                  <button
                    disabled={submittingKycReview}
                    onClick={() => handleReviewKyc('REJECTED')}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-50 text-[#CA2851] border border-[#FF6766] hover:bg-rose-100 disabled:opacity-50"
                  >
                    ✕ Reject KYC
                  </button>
                  <button
                    disabled={submittingKycReview}
                    onClick={() => handleReviewKyc('APPROVED')}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white disabled:opacity-50"
                  >
                    ✓ Approve &amp; Verify Citizen
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {loadingUserDetails && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl px-6 py-5 text-xs font-semibold sc-text">
            Loading citizen details &amp; recorded KYC...
          </div>
        </div>
      )}

      {selectedUserDetails && (
        <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 z-50">
          <div className="sc-card rounded-2xl p-5 sm:p-6 max-w-4xl w-full max-h-[92vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold sc-text flex flex-wrap items-center gap-2">
                  👤 {selectedUserDetails.user?.fullName || 'Citizen Profile'}
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      selectedUserDetails.user?.verificationStatus === 'VERIFIED'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]'
                    }`}
                  >
                    {selectedUserDetails.user?.verificationStatus || 'UNVERIFIED'}
                  </span>
                </h3>
                <p className="text-xs sc-muted">
                  {selectedUserDetails.user?.email} • Role: {selectedUserDetails.user?.role}
                </p>
              </div>
              <button
                onClick={() => setSelectedUserDetails(null)}
                className="px-2.5 py-1 sc-btn-soft rounded-lg text-xs font-bold"
              >
                ✕
              </button>
            </div>

            {/* Account & Activity Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">Locality</p>
                <p className="font-bold sc-text mt-0.5">
                  {selectedUserDetails.user?.locality?.name || 'Not assigned'}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">KYC Status</p>
                <p className="font-bold sc-text mt-0.5">
                  {selectedUserDetails.user?.kycStatus || 'NOT_SUBMITTED'}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">Incident Reports</p>
                <p className="font-bold sc-text mt-0.5">
                  {selectedUserDetails.activityStats?.reportsCount ?? 0}
                </p>
              </div>
              <div className="sc-card-soft rounded-xl p-3">
                <p className="text-[10px] sc-muted uppercase font-bold">SOS Alerts Triggered</p>
                <p className="font-bold text-[#CA2851] mt-0.5">
                  {selectedUserDetails.activityStats?.sosCount ?? 0}
                </p>
              </div>
            </div>

            {/* Recorded KYC Details */}
            {selectedUserDetails.latestKyc ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold sc-text">
                    🎥 Recorded Video KYC &amp; Submitted Document Details
                  </h4>
                  <span className="text-[11px] sc-muted">
                    Submitted:{' '}
                    {new Date(selectedUserDetails.latestKyc.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="rounded-xl overflow-hidden bg-black border border-[var(--sc-border)] flex items-center justify-center min-h-[210px]">
                      <video
                        key={selectedUserDetails.latestKyc._id}
                        controls
                        playsInline
                        className="w-full max-h-[250px] object-contain bg-black"
                        src={api.getKycVideoUrl(selectedUserDetails.latestKyc)}
                      />
                    </div>

                    <div className="sc-card-soft rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold sc-text">
                          🪪 Uploaded {selectedUserDetails.latestKyc.idType} Photo
                        </span>
                        <a
                          href={api.getKycDocumentUrl(selectedUserDetails.latestKyc)}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[11px] font-bold text-[#CA2851] hover:underline"
                        >
                          Open Full Image ↗
                        </a>
                      </div>
                      <img
                        src={api.getKycDocumentUrl(selectedUserDetails.latestKyc)}
                        alt="Uploaded KYC ID"
                        className="w-full max-h-[180px] object-contain rounded-lg bg-white border border-[var(--sc-border)]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-[#FFE3B3]/45 border border-[#FFB173]">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#9E1B3D]">
                        Spoken KYC Challenge Code
                      </p>
                      <p className="text-xl font-black font-mono tracking-widest text-[#CA2851] mt-0.5">
                        {selectedUserDetails.latestKyc.verificationCode}
                      </p>
                    </div>

                    <div className="sc-card-soft rounded-xl p-3.5 space-y-2">
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Full Legal Name:</span>
                        <span className="font-bold sc-text text-right">
                          {selectedUserDetails.latestKyc.fullName}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Mobile Number:</span>
                        <span className="font-bold sc-text">
                          {selectedUserDetails.latestKyc.phone}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">ID Proof &amp; Number:</span>
                        <span className="font-bold sc-text">
                          {selectedUserDetails.latestKyc.idType} •{' '}
                          {selectedUserDetails.latestKyc.idNumberMasked}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">KYC Locality:</span>
                        <span className="font-bold sc-text">
                          {selectedUserDetails.latestKyc.locality?.name || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between gap-2">
                        <span className="sc-muted">Media Storage:</span>
                        <span className="font-bold sc-text">
                          {selectedUserDetails.latestKyc.storageProvider || 'MONGODB'}
                        </span>
                      </div>
                      <div className="pt-1 border-t border-[var(--sc-border)]">
                        <span className="sc-muted block mb-0.5">Recorded Address:</span>
                        <span className="font-semibold sc-text">
                          {selectedUserDetails.latestKyc.address}
                        </span>
                      </div>
                      {selectedUserDetails.latestKyc.reviewNotes && (
                        <div className="pt-1 border-t border-[var(--sc-border)]">
                          <span className="sc-muted block mb-0.5">
                            Review Notes ({selectedUserDetails.latestKyc.status}):
                          </span>
                          <span className="font-semibold sc-text">
                            {selectedUserDetails.latestKyc.reviewNotes}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap justify-end gap-2">
                      <button
                        onClick={() => {
                          const k = selectedUserDetails.latestKyc;
                          setSelectedUserDetails(null);
                          setSelectedKyc({ ...k, user: selectedUserDetails.user });
                          setKycReviewNotes(k.reviewNotes || '');
                        }}
                        className="px-4 py-2 sc-marple-btn rounded-xl text-xs font-bold"
                      >
                        Approve / Reject This KYC →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="sc-card-soft rounded-xl p-5 text-center text-xs sc-muted">
                This citizen has not submitted a Video KYC recording or ID document yet.
              </div>
            )}
          </div>
        </div>
      )}

      {selectedUserToRestrict && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-sm font-bold sc-text">
              Restrict Messaging for {selectedUserToRestrict.fullName || selectedUserToRestrict.name}
            </h3>
            <div>
              <label className="text-xs sc-muted">Duration (Minutes)</label>
              <input
                type="number"
                value={restrictMinutes}
                onChange={(e) => setRestrictMinutes(Number(e.target.value))}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="text-xs sc-muted">Reason</label>
              <input
                type="text"
                value={restrictReason}
                onChange={(e) => setRestrictReason(e.target.value)}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setSelectedUserToRestrict(null)}
                className="px-3.5 py-1.5 sc-btn-soft text-xs rounded-xl font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleRestrict}
                className="px-3.5 py-1.5 sc-marple-btn text-xs rounded-xl font-semibold"
              >
                Confirm Restriction
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
