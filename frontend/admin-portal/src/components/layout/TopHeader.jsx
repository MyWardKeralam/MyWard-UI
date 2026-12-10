import { Bell } from 'lucide-react';
import { TRANSLATIONS } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';
import { MemberAvatar } from './MemberAvatar';

export function TopHeader() {
  const language = useWardStore((s) => s.language);
  const alerts = useWardStore((s) => s.alerts);
  const openAlertsModal = useWardStore((s) => s.openAlertsModal);
  const setActiveTab = useWardStore((s) => s.setActiveTab);

  const t = TRANSLATIONS[language];
  const unreadCount = alerts.filter((a) => a.unread).length;

  return (
    <header className="ward-header-gradient sticky top-0 z-30 shrink-0 border-b border-[#0E5631]/10 pt-2.5 pb-3">
      <div className="mx-auto flex w-full max-w-[480px] items-center justify-between gap-3 px-4">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <h1 className="truncate text-[15px] font-extrabold tracking-[-0.02em] text-[#0F172A]">
              {t.headerTitle}
            </h1>
            <span className="inline-flex shrink-0 items-center rounded-[6px] bg-[#0E5631] px-1.5 py-0.5 text-[9px] font-extrabold tracking-wide text-white">
              {t.memberBadge}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[12px] font-medium text-[#475569]">
            {t.headerSubtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={openAlertsModal}
            aria-label="Open notifications"
            className="relative flex h-[38px] w-[38px] items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#1E293B] shadow-xs transition hover:bg-slate-50 active:scale-95"
          >
            <Bell className="h-[18px] w-[18px]" strokeWidth={2.1} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E11D48] px-1 text-[9px] font-extrabold text-white ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            aria-label="Open profile and settings"
            className="rounded-full border-2 border-[#0E5631] p-0 transition hover:opacity-90 active:scale-95"
          >
            <MemberAvatar className="h-[34px] w-[34px]" />
          </button>
        </div>
      </div>
    </header>
  );
}
