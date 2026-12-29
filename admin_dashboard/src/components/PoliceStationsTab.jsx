import React from 'react';

export default function PoliceStationsTab({
  stations,
  flagModalStation,
  setFlagModalStation,
  flagReason,
  setFlagReason,
  handleFlagStation,
  showAddStationModal,
  setShowAddStationModal,
  newStation,
  setNewStation,
  handleCreateStation
}) {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold sc-text">Police Station Directory</h2>
          <p className="text-xs sc-muted">Verified police station pins plotted on the command map</p>
        </div>
        <button
          onClick={() => setShowAddStationModal(true)}
          className="px-3.5 py-1.5 sc-marple-btn rounded-xl text-xs font-semibold"
        >
          + Add Police Station
        </button>
      </div>

      <div className="sc-card rounded-2xl overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="sc-thead uppercase text-[10px]">
            <tr>
              <th className="p-3.5">Station Name</th>
              <th className="p-3.5">City / Code</th>
              <th className="p-3.5">Address</th>
              <th className="p-3.5">Phone</th>
              <th className="p-3.5">Status</th>
              <th className="p-3.5">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--sc-border)]">
            {stations.map((st) => (
              <tr key={st._id || st.stationId} className="sc-row-hover">
                <td className="p-3.5 font-bold sc-text">{st.name}</td>
                <td className="p-3.5 sc-muted">
                  {st.localityCode} • {st.city}
                </td>
                <td className="p-3.5 sc-text-2 max-w-xs truncate">{st.address}</td>
                <td className="p-3.5 font-mono text-[#CA2851] font-semibold">{st.phone}</td>
                <td className="p-3.5">
                  {st.isFlaggedOutdated ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFE3B3]/75 text-amber-900 border border-[#FFB173]">
                      Flagged Outdated
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Verified
                    </span>
                  )}
                </td>
                <td className="p-3.5">
                  <button
                    onClick={() => setFlagModalStation(st)}
                    className="px-2.5 py-1 sc-btn-soft rounded-lg text-[10px] font-semibold"
                  >
                    {st.isFlaggedOutdated ? 'Unflag' : 'Flag Outdated'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {flagModalStation && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-sm font-bold sc-text">
              {flagModalStation.isFlaggedOutdated
                ? 'Clear Outdated Flag'
                : 'Flag Station Outdated'}
            </h3>
            <p className="text-xs sc-muted">{flagModalStation.name}</p>
            <div>
              <label className="text-xs sc-muted">Reason</label>
              <input
                type="text"
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
                className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setFlagModalStation(null)}
                className="px-3.5 py-1.5 sc-btn-soft text-xs rounded-xl font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleFlagStation}
                className="px-3.5 py-1.5 bg-[#FFB173] hover:opacity-90 text-xs text-[#1A1115] rounded-xl font-bold"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddStationModal && (
        <div className="fixed inset-0 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="sc-card rounded-2xl p-6 max-w-md w-full space-y-4">
            <h3 className="text-sm font-bold sc-text">Add Police Station</h3>
            <form onSubmit={handleCreateStation} className="space-y-3">
              <div>
                <label className="text-xs sc-muted">Station Name</label>
                <input
                  type="text"
                  required
                  value={newStation.name}
                  onChange={(e) => setNewStation({ ...newStation, name: e.target.value })}
                  className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs sc-muted">City</label>
                  <input
                    type="text"
                    required
                    value={newStation.city}
                    onChange={(e) => setNewStation({ ...newStation, city: e.target.value })}
                    className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs sc-muted">Phone</label>
                  <input
                    type="text"
                    required
                    value={newStation.phone}
                    onChange={(e) => setNewStation({ ...newStation, phone: e.target.value })}
                    className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs sc-muted">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={newStation.latitude}
                    onChange={(e) =>
                      setNewStation({ ...newStation, latitude: parseFloat(e.target.value) })
                    }
                    className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs sc-muted">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    required
                    value={newStation.longitude}
                    onChange={(e) =>
                      setNewStation({ ...newStation, longitude: parseFloat(e.target.value) })
                    }
                    className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs sc-muted">Address</label>
                <input
                  type="text"
                  required
                  value={newStation.address}
                  onChange={(e) => setNewStation({ ...newStation, address: e.target.value })}
                  className="w-full mt-1 px-3 py-2 sc-input rounded-xl text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddStationModal(false)}
                  className="px-3.5 py-1.5 sc-btn-soft text-xs rounded-xl font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 sc-marple-btn text-xs rounded-xl font-semibold"
                >
                  Save Station
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
