import { BellRing, Globe, MessageSquare } from 'lucide-react';
import { WARD_MEMBER_PROFILE } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';
import { MemberAvatar } from '../../components/layout/MemberAvatar';

export function ProfileSettingsPage() {
  const language = useWardStore((s) => s.language);
  const toggleLanguage = useWardStore((s) => s.toggleLanguage);
  const pushEnabled = useWardStore((s) => s.pushEnabled);
  const togglePush = useWardStore((s) => s.togglePush);
  const smsEnabled = useWardStore((s) => s.smsEnabled);
  const toggleSms = useWardStore((s) => s.toggleSms);

  return (
    <div className="space-y-4 p-4">
      {/* 1. Official Representative Card */}
      <section className="ward-hero-gradient rounded-[18px] p-4 text-white shadow-md">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-[#FDE68A]">
            Official Elected Representative • {WARD_MEMBER_PROFILE.panchayat}
          </span>
          <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-extrabold text-white">
            Ward {WARD_MEMBER_PROFILE.wardNumber}
          </span>
        </div>

        <div className="mt-3.5 flex items-center gap-3.5">
          <div className="shrink-0 rounded-[16px] border-2 border-[#FCD34D] p-0.5">
            <MemberAvatar className="h-[60px] w-[60px]" rounded="rounded-[13px]" />
          </div>
          <div className="min-w-0">
            <h2 className="truncate text-[17px] font-extrabold leading-tight">
              {language === 'ml' ? WARD_MEMBER_PROFILE.nameMl : WARD_MEMBER_PROFILE.name}
            </h2>
            <p className="mt-0.5 text-[11px] font-medium text-[#D1FAE5]">
              {language === 'ml' ? WARD_MEMBER_PROFILE.committeeMl : WARD_MEMBER_PROFILE.committee}
            </p>
            <span className="mt-2 inline-block rounded-md bg-black/30 px-2 py-0.5 text-[10px] font-extrabold tracking-wide text-[#FDE68A]">
              OFFICIAL ID: {WARD_MEMBER_PROFILE.officialId}
            </span>
          </div>
        </div>
      </section>

      {/* 2. Settings Card */}
      <section className="divide-y divide-[#F1F5F9] rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs">
        <div className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E8F7EE] text-[#0E5631]">
              <Globe className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#0F172A]">Portal Language / ഭാഷ</p>
              <p className="text-[11px] font-medium text-[#64748B]">
                Current: {language === 'en' ? 'English' : 'മലയാളം'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleLanguage}
            className="shrink-0 rounded-xl bg-[#0E5631] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#15803D] active:scale-95"
          >
            English / മലയാളം
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F0F9FF] text-[#0369A1]">
              <BellRing className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#0F172A]">Push Notifications Enabled</p>
              <p className="text-[11px] font-medium text-[#64748B]">
                Receive real-time alerts for new issues &amp; approvals
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={pushEnabled}
            onClick={togglePush}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              pushEnabled ? 'bg-[#16A34A]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                pushEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706]">
              <MessageSquare className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#0F172A]">
                Instant SMS on Urgent Citizen Issues
              </p>
              <p className="text-[11px] font-medium text-[#64748B]">
                Notify {WARD_MEMBER_PROFILE.phone} immediately
              </p>
            </div>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={smsEnabled}
            onClick={toggleSms}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              smsEnabled ? 'bg-[#16A34A]' : 'bg-slate-300'
            }`}
          >
            <span
              className={`block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                smsEnabled ? 'translate-x-5.5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </section>
    </div>
  );
}
