import { BellRing, ChevronRight, X } from 'lucide-react';
import { useWardStore } from '../../store/useWardStore';

export function AlertsModal() {
  const alertsModalOpen = useWardStore((s) => s.alertsModalOpen);
  const closeAlertsModal = useWardStore((s) => s.closeAlertsModal);
  const alerts = useWardStore((s) => s.alerts);
  const setActiveTab = useWardStore((s) => s.setActiveTab);

  if (!alertsModalOpen) return null;

  const handleOpenAlert = (targetTab) => {
    closeAlertsModal();
    setActiveTab(targetTab);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4">
      <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F7EE] text-[#0E5631]">
              <BellRing className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-[15px] font-extrabold text-[#0F172A]">Ward 5 Priority Alerts</h3>
              <p className="text-[11px] font-medium text-[#64748B]">Real-time Authority Feed</p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeAlertsModal}
            aria-label="Close alerts"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {alerts.map((alert) => (
            <button
              key={alert.id}
              type="button"
              onClick={() => handleOpenAlert(alert.targetTab)}
              className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3 text-left transition hover:bg-slate-50 ${
                alert.unread
                  ? 'border-[#BBF7D0] bg-[#E8F7EE]/50'
                  : 'border-[#E2E8F0] bg-white'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-extrabold text-[#0F172A]">{alert.title}</span>
                  {alert.unread && (
                    <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                  )}
                </div>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">{alert.message}</p>
                <p className="mt-1 text-[10px] font-semibold text-[#94A3B8]">{alert.time}</p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-[#64748B]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
