import { useState } from 'react';
import { ArrowRight, Camera, ThumbsUp } from 'lucide-react';
import { ISSUE_STATUS_META } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';

const FILTER_TABS = ['All', 'Under Review', 'In Progress', 'Resolved', 'Blocked', 'Rejected'];

export function IssuesDeskPage() {
  const issues = useWardStore((s) => s.issues);
  const openIssueModal = useWardStore((s) => s.openIssueModal);
  const [statusFilter, setStatusFilter] = useState('All');

  const counts = {
    All: issues.length,
    'Under Review': issues.filter((i) => i.status === 'Under Review').length,
    'In Progress': issues.filter((i) => i.status === 'In Progress').length,
    Resolved: issues.filter((i) => i.status === 'Resolved').length,
    Blocked: issues.filter((i) => i.status === 'Blocked').length,
    Rejected: issues.filter((i) => i.status === 'Rejected').length,
  };

  const kpiCards = [
    {
      key: 'All',
      label: 'No. of Issues',
      count: counts.All,
      style: 'bg-white border-[#E2E8F0] text-[#0F172A]',
      labelColor: 'text-[#64748B]',
    },
    {
      key: 'Under Review',
      label: 'Under Review',
      count: counts['Under Review'],
      style: 'bg-[#FFFBEB] border-[#FDE68A] text-[#B45309]',
      labelColor: 'text-[#92400E]',
    },
    {
      key: 'In Progress',
      label: 'In Progress',
      count: counts['In Progress'],
      style: 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0369A1]',
      labelColor: 'text-[#075985]',
    },
    {
      key: 'Resolved',
      label: 'Resolved',
      count: counts.Resolved,
      style: 'bg-[#E8F7EE] border-[#BBF7D0] text-[#0E5631]',
      labelColor: 'text-[#15803D]',
    },
    {
      key: 'Blocked',
      label: 'Blocked',
      count: counts.Blocked,
      style: 'bg-[#F8FAFC] border-[#CBD5E1] text-[#334155]',
      labelColor: 'text-[#475569]',
    },
    {
      key: 'Rejected',
      label: 'Rejected',
      count: counts.Rejected,
      style: 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]',
      labelColor: 'text-[#9F1239]',
    },
  ];

  const visibleIssues =
    statusFilter === 'All' ? issues : issues.filter((i) => i.status === statusFilter);

  const getPrimaryCtaLabel = (status) => {
    if (status === 'Under Review') return 'Accept Issue';
    if (status === 'In Progress') return 'Resolve (Photo)';
    return 'Update Status';
  };

  return (
    <div className="space-y-3.5 p-4">
      {/* 1. 6-Card Status KPI Grid (3x2) */}
      <section className="grid grid-cols-3 gap-2">
        {kpiCards.map((card) => {
          const isSelected = statusFilter === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setStatusFilter(card.key)}
              className={`rounded-[12px] border p-2.5 text-left transition active:scale-[0.98] ${card.style} ${
                isSelected ? 'ring-2 ring-[#0E5631]/30' : ''
              }`}
            >
              <div className="text-[18px] font-extrabold leading-none">{card.count}</div>
              <div className={`mt-1 text-[10px] font-bold leading-tight ${card.labelColor}`}>
                {card.label}
              </div>
            </button>
          );
        })}
      </section>

      {/* 2. Filter Chip Bar */}
      <section className="flex flex-wrap gap-1.5">
        {FILTER_TABS.map((tab) => {
          const active = statusFilter === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                active
                  ? 'bg-[#0E5631] text-white shadow-2xs'
                  : 'border border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          );
        })}
      </section>

      {/* 3. Issue Cards */}
      <section className="space-y-3">
        {visibleIssues.map((issue) => {
          const meta = ISSUE_STATUS_META[issue.status] || ISSUE_STATUS_META['Under Review'];
          return (
            <article
              key={issue.id}
              className="rounded-2xl border border-[#E2E8F0] bg-white p-3.5 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-md bg-[#E8F7EE] px-2 py-0.5 text-[10px] font-extrabold text-[#0E5631]">
                    #{issue.id}
                  </span>
                  <span className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[10px] font-bold text-[#475569]">
                    {issue.category}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${meta.bg} ${meta.border} ${meta.text}`}
                >
                  {issue.status}
                </span>
              </div>

              <h3 className="mt-2 text-[13px] font-extrabold leading-snug text-[#0F172A]">
                {issue.title}
              </h3>
              <p className="mt-1 text-[11px] font-medium text-[#64748B]">
                Raised by {issue.raisedBy} • {issue.date}
              </p>

              {/* Progress Bar */}
              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                <div
                  className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                  style={{ width: `${issue.progress}%` }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#475569]">
                  <ThumbsUp className="h-3.5 w-3.5 text-[#16A34A]" />
                  {issue.supportCount} citizens support
                </span>

                <button
                  type="button"
                  onClick={() => openIssueModal(issue.id)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#0E5631] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#15803D] active:scale-95"
                >
                  {issue.status === 'In Progress' && <Camera className="h-3.5 w-3.5" />}
                  <span>{getPrimaryCtaLabel(issue.status)}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          );
        })}

        {visibleIssues.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-6 text-center">
            <p className="text-xs font-semibold text-[#64748B]">
              No issues currently in &ldquo;{statusFilter}&rdquo; status.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
