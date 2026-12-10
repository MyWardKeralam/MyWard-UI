import { useEffect, useState } from 'react';
import { Camera, MapPin, ThumbsUp, X } from 'lucide-react';
import { ISSUE_STATUS_META } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';

const STATUS_OPTIONS = ['Under Review', 'In Progress', 'Resolved', 'Blocked', 'Rejected'];

export function IssueActionModal() {
  const selectedIssueId = useWardStore((s) => s.selectedIssueId);
  const issues = useWardStore((s) => s.issues);
  const closeIssueModal = useWardStore((s) => s.closeIssueModal);
  const updateIssueStatus = useWardStore((s) => s.updateIssueStatus);

  const issue = issues.find((i) => i.id === selectedIssueId);

  const [status, setStatus] = useState('In Progress');
  const [note, setNote] = useState('');
  const [photoName, setPhotoName] = useState('');

  useEffect(() => {
    if (issue) {
      setStatus(issue.status);
      setNote(issue.resolutionNote || '');
      setPhotoName(issue.photoName || '');
    }
  }, [issue]);

  if (!issue) return null;

  const meta = ISSUE_STATUS_META[issue.status] || ISSUE_STATUS_META['Under Review'];

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhotoName(file.name);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateIssueStatus(issue.id, status, note.trim(), photoName);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4">
      <div className="w-full max-w-md rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-[#E8F7EE] px-2 py-0.5 text-[11px] font-extrabold text-[#0E5631]">
                #{issue.id}
              </span>
              <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
                {issue.category}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.bg} ${meta.border} ${meta.text}`}
              >
                {issue.status}
              </span>
            </div>
            <h3 className="mt-2 text-[15px] font-extrabold text-[#0F172A]">{issue.title}</h3>
          </div>
          <button
            type="button"
            onClick={closeIssueModal}
            aria-label="Close modal"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 space-y-2 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 text-xs text-[#475569]">
          <p className="text-[#1E293B]">{issue.description}</p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-medium text-[#64748B]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#0E5631]" />
              {issue.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <ThumbsUp className="h-3.5 w-3.5 text-[#16A34A]" />
              {issue.supportCount} citizens support
            </span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
              Update Issue Status
            </label>
            <div className="flex flex-wrap gap-1.5">
              {STATUS_OPTIONS.map((opt) => {
                const active = status === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setStatus(opt)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                      active
                        ? 'bg-[#0E5631] text-white shadow-xs'
                        : 'border border-[#E2E8F0] bg-white text-[#475569] hover:bg-slate-50'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0F172A]">
              Authority Action / Resolution Note
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Enter inspection details, work order, or resolution summary..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E5631] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#0F172A]">
              Verification Photo Proof
            </label>
            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[#0E5631]/40 bg-[#E8F7EE]/60 px-3 py-2.5 text-xs font-semibold text-[#0E5631] hover:bg-[#E8F7EE]">
              <span className="inline-flex items-center gap-2 truncate">
                <Camera className="h-4 w-4 shrink-0" />
                {photoName ? `Attached: ${photoName}` : 'Attach completion / site photo'}
              </span>
              <span className="shrink-0 rounded-md bg-white px-2 py-0.5 text-[10px] font-bold text-[#0E5631] shadow-xs">
                Browse
              </span>
              <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={closeIssueModal}
              className="rounded-xl border border-[#E2E8F0] bg-white py-2.5 text-xs font-bold text-[#475569] hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#16A34A] py-2.5 text-xs font-bold text-white shadow-xs hover:bg-[#15803D]"
            >
              Save Status Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
