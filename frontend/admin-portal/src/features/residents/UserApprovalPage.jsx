import { useState } from 'react';
import { Check, FileText, X } from 'lucide-react';
import { useWardStore } from '../../store/useWardStore';

export function UserApprovalPage() {
  const verifications = useWardStore((s) => s.verifications);
  const decideVerification = useWardStore((s) => s.decideVerification);
  const [tab, setTab] = useState('Pending'); // 'Pending' | 'Approved' | 'Rejected'

  const counts = {
    Pending: verifications.filter((v) => v.status === 'Pending').length,
    Approved: verifications.filter((v) => v.status === 'Approved').length,
    Rejected: verifications.filter((v) => v.status === 'Rejected').length,
  };

  const visibleList = verifications.filter((v) => v.status === tab);

  return (
    <div className="space-y-3.5 p-4">
      {/* 1. Header Row */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[14px] font-extrabold text-[#0F172A]">
          Non-Electoral Roll &amp; New Residents
        </h2>
        <span className="shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-[10px] font-extrabold text-[#B45309]">
          Ward 5
        </span>
      </div>

      {/* 2. 3-Tab Segmented Filter */}
      <div className="grid grid-cols-3 gap-1 rounded-[14px] bg-[#E2E8F0] p-1">
        {['Pending', 'Approved', 'Rejected'].map((statusTab) => {
          const active = tab === statusTab;
          return (
            <button
              key={statusTab}
              type="button"
              onClick={() => setTab(statusTab)}
              className={`rounded-[10px] py-1.5 text-[11px] font-bold transition ${
                active
                  ? 'bg-white text-[#0E5631] shadow-xs'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {statusTab} ({counts[statusTab]})
            </button>
          );
        })}
      </div>

      {/* 3. Verification Request Cards */}
      <section className="space-y-3">
        {visibleList.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-2xs"
          >
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-full bg-[#0E5631] text-xs font-extrabold text-white">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-[13px] font-extrabold text-[#0F172A]">
                    {item.name}
                  </h3>
                  <p className="truncate text-[11px] font-semibold text-[#475569]">{item.house}</p>
                  <p className="truncate text-[10px] font-medium text-[#64748B]">
                    {item.phone} • {item.timestamp}
                  </p>
                </div>
              </div>

              <span
                className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  item.status === 'Pending'
                    ? 'bg-[#FEF3C7] text-[#B45309]'
                    : item.status === 'Approved'
                      ? 'bg-[#E8F7EE] text-[#0E5631]'
                      : 'bg-[#FFF1F2] text-[#BE123C]'
                }`}
              >
                {item.status}
              </span>
            </div>

            {/* Proof Box */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1E293B]">
                <FileText className="h-3.5 w-3.5 text-[#0E5631]" />
                Proof: {item.proofType}
              </span>
              <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#0E5631] ring-1 ring-[#E2E8F0]">
                {item.documentId}
              </span>
            </div>

            <p className="mt-2.5 text-[11px] font-medium leading-relaxed text-[#475569]">
              {item.note}
            </p>

            {item.status === 'Pending' && (
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => decideVerification(item.id, 'Rejected')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#FECDD3] bg-[#FFF1F2] py-2 text-xs font-bold text-[#BE123C] transition hover:bg-[#FFE4E6] active:scale-[0.98]"
                >
                  <X className="h-3.5 w-3.5" />
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => decideVerification(item.id, 'Approved')}
                  className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#16A34A] py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#15803D] active:scale-[0.98]"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve Citizen
                </button>
              </div>
            )}
          </article>
        ))}

        {visibleList.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center">
            <p className="text-xs font-semibold text-[#64748B]">
              No {tab.toLowerCase()} verification requests in Ward 5.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
