import { ClipboardCheck, Home, Megaphone, UserCheck, UserCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';

export function BottomNav() {
  const activeTab = useWardStore((s) => s.activeTab);
  const setActiveTab = useWardStore((s) => s.setActiveTab);
  const language = useWardStore((s) => s.language);
  const issues = useWardStore((s) => s.issues);
  const verifications = useWardStore((s) => s.verifications);

  const t = TRANSLATIONS[language];
  const openIssuesCount = issues.filter(
    (i) => i.status === 'Under Review' || i.status === 'In Progress',
  ).length;
  const pendingVerifyCount = verifications.filter((v) => v.status === 'Pending').length;

  const navItems = [
    { id: 'home', label: t.navHome, icon: Home },
    { id: 'issues', label: t.navIssues, icon: ClipboardCheck, badge: openIssuesCount },
    { id: 'publish', label: t.navPublish, icon: Megaphone, elevated: true },
    { id: 'verify', label: t.navVerify, icon: UserCheck, badge: pendingVerifyCount },
    { id: 'profile', label: t.navProfile, icon: UserCircle2 },
  ];

  return (
    <nav
      aria-label="Ward Member Navigation"
      className="sticky bottom-0 z-30 shrink-0 border-t border-[#E2E8F0] bg-white pt-2 pb-3"
    >
      <div className="mx-auto grid w-full max-w-[480px] grid-cols-5 items-center gap-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          if (item.elevated) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex min-h-[46px] flex-col items-center justify-center gap-0.5 rounded-[14px] px-1 py-1.5 text-[10px] font-bold text-white shadow-sm transition active:scale-95 ${
                  isActive ? 'bg-[#15803D] ring-2 ring-[#BBF7D0]' : 'bg-[#0E5631] hover:bg-[#15803D]'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                <span className="leading-none">{item.label}</span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 rounded-xl py-1 transition active:scale-95 ${
                isActive ? 'text-[#16A34A]' : 'text-[#64748B] hover:text-[#334155]'
              }`}
            >
              <div className="relative">
                <Icon className="h-[19px] w-[19px]" strokeWidth={isActive ? 2.4 : 2} />
                {item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 flex h-3.5 min-w-3.5 items-center justify-center rounded-full bg-[#0E5631] px-1 text-[8px] font-extrabold text-white">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] leading-none ${isActive ? 'font-bold' : 'font-semibold'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
