import { useState } from 'react';
import { HardHat, Megaphone } from 'lucide-react';
import { useWardStore } from '../../store/useWardStore';

export function PublishProjectsPage() {
  const feedItems = useWardStore((s) => s.feedItems);
  const publishFeedItem = useWardStore((s) => s.publishFeedItem);

  const [mode, setMode] = useState('announcement'); // 'announcement' | 'project'
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budgetOrMeta, setBudgetOrMeta] = useState('');
  const [progress, setProgress] = useState(25);

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
    publishFeedItem({ mode, title, description, budgetOrMeta, progress });
    setTitle('');
    setDescription('');
    setBudgetOrMeta('');
    setProgress(25);
  };

  return (
    <div className="space-y-4 p-4">
      {/* 1. Segmented Mode Toggle */}
      <div className="grid grid-cols-2 gap-1 rounded-[14px] bg-[#E2E8F0] p-1">
        <button
          type="button"
          onClick={() => setMode('announcement')}
          className={`flex items-center justify-center gap-1.5 rounded-[10px] py-2 text-xs font-bold transition ${
            mode === 'announcement'
              ? 'bg-white text-[#0E5631] shadow-xs'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <Megaphone className="h-3.5 w-3.5" />
          Announcement
        </button>
        <button
          type="button"
          onClick={() => setMode('project')}
          className={`flex items-center justify-center gap-1.5 rounded-[10px] py-2 text-xs font-bold transition ${
            mode === 'project'
              ? 'bg-white text-[#0E5631] shadow-xs'
              : 'text-[#475569] hover:text-[#0F172A]'
          }`}
        >
          <HardHat className="h-3.5 w-3.5" />
          Development Project
        </button>
      </div>

      {/* 2. Post Official Ward Announcement / Project Form Card */}
      <form
        onSubmit={handlePublish}
        className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-2xs"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[14px] font-extrabold text-[#0F172A]">
            {mode === 'announcement'
              ? 'Post Official Ward Announcement'
              : 'Publish Development Project'}
          </h2>
          <span className="rounded-full bg-[#E8F7EE] px-2.5 py-0.5 text-[10px] font-bold text-[#0E5631]">
            Ward 5 Feed
          </span>
        </div>

        <div>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              mode === 'announcement'
                ? 'e.g. Haritha Karma Sena Plastic Drive Schedule'
                : 'e.g. Anganwadi #14 Roof Renovation & Solar Backup'
            }
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E5631] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={
              mode === 'announcement'
                ? 'Enter full announcement details, venue & date...'
                : 'Enter scope of work, contractor/agency, and milestone timeline...'
            }
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2.5 text-xs font-medium text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E5631] focus:bg-white focus:outline-none"
          />
        </div>

        {mode === 'project' && (
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={budgetOrMeta}
              onChange={(e) => setBudgetOrMeta(e.target.value)}
              placeholder="Fund / Budget (e.g. ₹4.50 Lakhs)"
              className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E5631] focus:bg-white focus:outline-none"
            />
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2">
              <span className="text-[11px] font-bold text-[#475569]">Progress</span>
              <input
                type="number"
                min={0}
                max={100}
                value={progress}
                onChange={(e) => setProgress(Math.min(100, Math.max(0, Number(e.target.value))))}
                className="w-12 bg-transparent text-right text-xs font-extrabold text-[#0E5631] focus:outline-none"
              />
              <span className="text-[11px] font-bold text-[#0E5631]">%</span>
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full rounded-[12px] bg-[#16A34A] py-2.5 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#15803D] active:scale-[0.99]"
        >
          Publish to Citizen Ward Feed
        </button>
      </form>

      {/* 3. Published Feed Cards */}
      <section className="space-y-3">
        {feedItems.map((item) => {
          const isProject = item.type === 'Development Project';
          return (
            <article
              key={item.id}
              className={`rounded-2xl border bg-white p-4 shadow-2xs ${
                isProject ? 'border-[#A7F3D0]' : 'border-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    isProject
                      ? 'bg-[#0E5631] text-white'
                      : 'bg-[#E8F7EE] text-[#0E5631]'
                  }`}
                >
                  {item.badge}
                </span>
                {isProject && item.progress !== null ? (
                  <span className="text-[11px] font-extrabold text-[#16A34A]">
                    {item.progress}% Complete
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-[#94A3B8]">{item.date}</span>
                )}
              </div>

              <h3 className="mt-2 text-[13px] font-extrabold leading-snug text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1 text-[11px] font-medium leading-relaxed text-[#475569]">
                {item.description}
              </p>

              {isProject && item.progress !== null && (
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div
                    className="h-full rounded-full bg-[#16A34A]"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              )}

              <p className="mt-2.5 text-[10px] font-bold text-[#64748B]">{item.footer}</p>
            </article>
          );
        })}
      </section>
    </div>
  );
}
