export const LOGO_URL = `${import.meta.env.BASE_URL}safecircle-logo.png`;

export const TABS = [
  { id: 'overview', label: 'Live City Map & Dashboard', icon: '🗺️' },
  { id: 'sos_monitoring', label: 'SOS Emergency Alerts', icon: '🚨' },
  { id: 'emergency_convos', label: 'Emergency Threads', icon: '📡' },
  { id: 'reports', label: 'Incident Reports & Actions', icon: '📝' },
  { id: 'clusters', label: 'Incident Clusters', icon: '🔍' },
  { id: 'users', label: 'Users & Verification', icon: '👥' },
  { id: 'notices', label: 'Safety Bulletins', icon: '📢' },
  { id: 'chat_moderation', label: 'Chat Moderation', icon: '💬' },
  { id: 'police_stations', label: 'Police Stations', icon: '🚓' },
  { id: 'audit_logs', label: 'Audit Logs', icon: '📜' }
];

export const REPORT_STATUS_STYLES = {
  REPORTED: 'bg-slate-100 text-slate-800 border border-slate-300',
  COMMUNITY_VERIFIED: 'bg-sky-50 text-sky-800 border border-sky-200',
  UNDER_REVIEW: 'bg-[#FFE3B3]/60 text-amber-900 border border-[#FFB173]',
  RESOLVED: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  DISMISSED: 'bg-rose-50 text-[#CA2851] border border-rose-200'
};

export const QUICK_ACTION_PRESETS = {
  COMMUNITY_VERIFIED: 'Confirmed incident report & alerted local ward patrol',
  UNDER_REVIEW: 'Police & Moderator inspection initiated at reported site',
  RESOLVED: 'Problem resolved and hazard cleared by response team',
  DISMISSED: 'Reviewed and closed — no active hazard present'
};

export const ACTIVE_SOS_STATUSES = [
  'ACTIVE',
  'RESPONDER_ACKNOWLEDGED',
  'ASSISTANCE_IN_PROGRESS'
];

export function isActiveSosStatus(status) {
  return ACTIVE_SOS_STATUSES.includes(status);
}

export function getSosSenderName(s) {
  return (
    s?.sender?.fullName ||
    s?.senderName ||
    s?.sender?.email ||
    (s?._id ? `Citizen #${String(s._id).slice(-4)}` : 'Citizen')
  );
}

export function formatAuditSummary(log) {
  if (log.details) return log.details;
  const meta = log.metadata || {};
  if (meta.newStatus) {
    const base = `Status: ${meta.previousStatus || '?'} → ${meta.newStatus}`;
    const action = meta.actionTaken ? ` • Action: ${meta.actionTaken}` : '';
    const notes = meta.notes ? ` (${meta.notes})` : '';
    return `${base}${action}${notes}`;
  }
  if (meta.targetUserEmail) {
    return `${meta.targetUserEmail}: ${meta.previousStatus || ''} → ${meta.newStatus || ''}`;
  }
  if (meta.durationMinutes !== undefined) {
    return `Restricted ${meta.durationMinutes}m — ${meta.reason || ''}`;
  }
  return Object.keys(meta).length ? JSON.stringify(meta) : log.resourceType || 'System Event';
}
