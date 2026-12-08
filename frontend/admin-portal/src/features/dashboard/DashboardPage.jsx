import {
  AlertCircle,
  ChevronRight,
  ClipboardCheck,
  Megaphone,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  ISSUE_STATUS_META,
  TRANSLATIONS,
  WARD_MEMBER_PROFILE,
} from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';
import { MemberAvatar } from '../../components/layout/MemberAvatar';

export function DashboardPage() {
  const language = useWardStore((s) => s.language);
  const issues = useWardStore((s) => s.issues);
  const verifications = useWardStore((s) => s.verifications);
  const setActiveTab = useWardStore((s) => s.setActiveTab);
  const openUsersModal = useWardStore((s) => s.openUsersModal);
  const openIssueModal = useWardStore((s) => s.openIssueModal);

  const t = TRANSLATIONS[language];
  const activeIssuesCount = issues.filter(
    (i) => i.status === 'Under Review' || i.status === 'In Progress',
  ).length;
  const pendingApprovalCount = verifications.filter((v) => v.status === 'Pending').length;

  const priorityIssue =
    issues.find((i) => i.status === 'In Progress') ||
    issues.find((i) => i.status === 'Under Review') ||
    issues[0];
  const priorityVerification =
    verifications.find((v) => v.status === 'Pending') || verifications[0];

  const issueMeta = priorityIssue
    ? ISSUE_STATUS_META[priorityIssue.status] || ISSUE_STATUS_META['Under Review']
    : null;

  return (
    <div className="space-y-4 p-4">
      {/* 1. Official Ward Hero Card */}
      <section className="ward-hero-gradient rounded-[18px] p-4 text-white shadow-md">
        <div className="flex items-center gap-3.5">
          <div className="shrink-0 rounded-full border-[3px] border-[#FCD34D] p-0.5">
            <MemberAvatar className="h-[60px] w-[60px]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-[#FDE68A]">
              {language === 'ml' ? WARD_MEMBER_PROFILE.roleTitleMl : WARD_MEMBER_PROFILE.roleTitle}
            </span>
            <h2 className="mt-1 truncate text-[17px] font-extrabold leading-tight tracking-tight">
              {t.welcome}
            </h2>
            <p className="mt-0.5 truncate text-[12px] font-medium text-[#D1FAE5]">
              {t.wardSub}
            </p>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('issues')}
            className="rounded-xl bg-white/12 px-3 py-2.5 text-left transition hover:bg-white/20 active:scale-[0.98]"
          >
            <div className="text-[20px] font-extrabold leading-none text-white">
              {activeIssuesCount}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#D1FAE5]">{t.activeIssues}</div>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('verify')}
            className="rounded-xl border border-[#FCD34D]/35 bg-[#FBBF24]/20 px-3 py-2.5 text-left transition hover:bg-[#FBBF24]/30 active:scale-[0.98]"
          >
            <div className="text-[20px] font-extrabold leading-none text-[#FDE68A]">
              {pendingApprovalCount}
            </div>
            <div className="mt-1 text-[11px] font-semibold text-[#FEF3C7]">{t.userApproval}</div>
          </button>
        </div>
      </section>

      {/* 2. Ward User Stats Row */}
      <section className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => openUsersModal('all')}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 text-left shadow-2xs transition hover:border-[#CBD5E1] active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-extrabold leading-none text-[#0F172A]">
              {WARD_MEMBER_PROFILE.totalUsersInWard.toLocaleString()}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#0E5631]">
              <Users className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </div>
          <p className="mt-2 text-[12px] font-bold text-[#1E293B]">{t.totalUsers}</p>
          <p className="mt-0.5 text-[10px] font-bold text-[#16A34A]">{t.tapAllUsers}</p>
        </button>

        <button
          type="button"
          onClick={() => openUsersModal('active')}
          className="rounded-2xl border border-[#BBF7D0] bg-[#E8F7EE] p-3.5 text-left shadow-2xs transition hover:border-[#86EFAC] active:scale-[0.98]"
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-extrabold leading-none text-[#0E5631]">
              {WARD_MEMBER_PROFILE.usingMyWardApp.toLocaleString()}
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-[#16A34A] shadow-2xs">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </div>
          <p className="mt-2 text-[12px] font-bold text-[#0F172A]">{t.usingApp}</p>
          <p className="mt-0.5 text-[10px] font-bold text-[#15803D]">{t.tapActiveUsers}</p>
        </button>
      </section>

      {/* 3. Member Command Desk */}
      <section>
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-[14px] font-extrabold text-[#0F172A]">{t.commandDesk}</h3>
          <span className="rounded-full bg-[#E8F7EE] px-2.5 py-0.5 text-[10px] font-bold text-[#0E5631]">
            {t.wardAuthority}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setActiveTab('issues')}
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-2.5 text-center shadow-2xs transition hover:border-[#CBD5E1] active:scale-[0.97]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1F2] text-[#E11D48]">
              <ClipboardCheck className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="text-[11px] font-bold leading-tight text-[#1E293B]">
              {t.updateIssueStatus}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('verify')}
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-2.5 text-center shadow-2xs transition hover:border-[#CBD5E1] active:scale-[0.97]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#16A34A]">
              <UserCheck className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="text-[11px] font-bold leading-tight text-[#1E293B]">
              {t.approveCitizen}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('publish')}
            className="flex min-h-[104px] flex-col items-center justify-center gap-2 rounded-[16px] border border-[#E2E8F0] bg-white p-2.5 text-center shadow-2xs transition hover:border-[#CBD5E1] active:scale-[0.97]"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
              <Megaphone className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <span className="text-[11px] font-bold leading-tight text-[#1E293B]">
              {t.announceProjects}
            </span>
          </button>
        </div>
      </section>

      {/* 4. Action Required Today */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-extrabold text-[#0F172A]">{t.actionRequired}</h3>
          <button
            type="button"
            onClick={() => setActiveTab('issues')}
            className="text-[12px] font-bold text-[#16A34A] hover:text-[#0E5631]"
          >
            {t.allIssues}
          </button>
        </div>

        {priorityIssue && issueMeta && (
          <button
            type="button"
            onClick={() => openIssueModal(priorityIssue.id)}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3.5 text-left shadow-2xs transition hover:border-[#CBD5E1] active:scale-[0.99]"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-md bg-[#E8F7EE] px-2 py-0.5 text-[10px] font-extrabold text-[#0E5631]">
                  #{priorityIssue.id}
                </span>
                <span
                  className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${issueMeta.bg} ${issueMeta.border} ${issueMeta.text}`}
                >
                  {priorityIssue.status}
                </span>
              </div>
              <p className="mt-1.5 line-clamp-2 text-[13px] font-bold text-[#0F172A]">
                {priorityIssue.title}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                Raised by {priorityIssue.raisedBy} • Tap to move status
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F5F9] text-[#334155]">
              <ChevronRight className="h-4 w-4" />
            </span>
          </button>
        )}

        {priorityVerification && (
          <button
            type="button"
            onClick={() => setActiveTab('verify')}
            className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#FDE68A] bg-white p-3.5 text-left shadow-2xs transition hover:bg-[#FFFBEB]/40 active:scale-[0.99]"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                  <AlertCircle className="h-3 w-3" />
                  {priorityVerification.badge}
                </span>
              </div>
              <p className="mt-1.5 truncate text-[13px] font-bold text-[#0F172A]">
                {priorityVerification.name} ({priorityVerification.house})
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                {priorityVerification.proofType} • Tap to review &amp; approve
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309]">
              <ChevronRight className="h-4 w-4" />
            </span>
          </button>
        )}
      </section>
    </div>
  );
}
