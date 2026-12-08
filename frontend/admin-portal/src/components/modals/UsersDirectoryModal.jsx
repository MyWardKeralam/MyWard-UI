import { useState } from 'react';
import { Phone, Search, ShieldCheck, Users, X } from 'lucide-react';
import { WARD_MEMBER_PROFILE } from '../../data/wardMemberData';
import { useWardStore } from '../../store/useWardStore';

export function UsersDirectoryModal() {
  const usersModalFilter = useWardStore((s) => s.usersModalFilter);
  const closeUsersModal = useWardStore((s) => s.closeUsersModal);
  const users = useWardStore((s) => s.users);

  const [query, setQuery] = useState('');
  const [filterMode, setFilterMode] = useState(usersModalFilter || 'all');

  if (!usersModalFilter) return null;

  const activeFilter = filterMode;
  const filteredUsers = users.filter((u) => {
    const matchesTab = activeFilter === 'active' ? u.appActive : true;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.house.toLowerCase().includes(q) ||
      u.phone.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 sm:items-center sm:p-4">
      <div className="flex max-h-[85vh] w-full max-w-md flex-col rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="text-[16px] font-extrabold text-[#0F172A]">Ward 5 Citizen Directory</h3>
            <p className="text-xs font-medium text-[#64748B]">
              {WARD_MEMBER_PROFILE.totalUsersInWard.toLocaleString()} total residents •{' '}
              {WARD_MEMBER_PROFILE.usingMyWardApp.toLocaleString()} on MyWard App
            </p>
          </div>
          <button
            type="button"
            onClick={closeUsersModal}
            aria-label="Close users directory"
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl bg-[#E2E8F0] p-1">
          <button
            type="button"
            onClick={() => setFilterMode('all')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
              activeFilter === 'all' ? 'bg-white text-[#0E5631] shadow-xs' : 'text-[#475569]'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            All Ward Users
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('active')}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-bold transition ${
              activeFilter === 'active' ? 'bg-white text-[#0E5631] shadow-xs' : 'text-[#475569]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Using MyWard App
          </button>
        </div>

        <div className="relative mt-3">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, house no, or phone..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#0E5631] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="ward-scroll mt-3 flex-1 space-y-2 overflow-y-auto pr-0.5">
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3"
            >
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-[#0F172A]">{user.name}</p>
                <p className="truncate text-[11px] font-medium text-[#64748B]">{user.house}</p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#475569]">
                  <Phone className="h-3 w-3 text-[#0E5631]" />
                  {user.phone}
                </p>
              </div>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  user.appActive
                    ? 'bg-[#E8F7EE] text-[#0E5631]'
                    : 'bg-slate-100 text-[#64748B]'
                }`}
              >
                {user.appActive ? 'App Active' : 'Offline'}
              </span>
            </div>
          ))}
          {filteredUsers.length === 0 && (
            <p className="py-8 text-center text-xs font-medium text-[#64748B]">
              No matching residents found in Ward 5.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
