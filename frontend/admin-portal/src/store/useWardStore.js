import { create } from 'zustand';
import {
  INITIAL_ALERTS,
  INITIAL_FEED_ITEMS,
  INITIAL_VERIFICATIONS,
  INITIAL_WARD_ISSUES,
  INITIAL_WARD_USERS,
} from '../data/wardMemberData';

export const useWardStore = create((set) => ({
  activeTab: 'home', // 'home' | 'issues' | 'publish' | 'verify' | 'profile'
  language: 'en', // 'en' | 'ml'
  pushEnabled: true,
  smsEnabled: true,

  issues: INITIAL_WARD_ISSUES,
  verifications: INITIAL_VERIFICATIONS,
  feedItems: INITIAL_FEED_ITEMS,
  users: INITIAL_WARD_USERS,
  alerts: INITIAL_ALERTS,

  // Modals & transient UI state
  selectedIssueId: null,
  usersModalFilter: null, // null | 'all' | 'active'
  alertsModalOpen: false,
  toastMessage: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  toggleLanguage: () =>
    set((state) => ({
      language: state.language === 'en' ? 'ml' : 'en',
      toastMessage:
        state.language === 'en'
          ? 'ഭാഷ മലയാളത്തിലേക്ക് മാറ്റി'
          : 'Portal language switched to English',
    })),
  togglePush: () => set((state) => ({ pushEnabled: !state.pushEnabled })),
  toggleSms: () => set((state) => ({ smsEnabled: !state.smsEnabled })),

  openIssueModal: (issueId) => set({ selectedIssueId: issueId }),
  closeIssueModal: () => set({ selectedIssueId: null }),

  openUsersModal: (filter = 'all') => set({ usersModalFilter: filter }),
  closeUsersModal: () => set({ usersModalFilter: null }),

  openAlertsModal: () => set({ alertsModalOpen: true }),
  closeAlertsModal: () =>
    set((state) => ({
      alertsModalOpen: false,
      alerts: state.alerts.map((a) => ({ ...a, unread: false })),
    })),

  showToast: (message) => set({ toastMessage: message }),
  clearToast: () => set({ toastMessage: null }),

  updateIssueStatus: (issueId, newStatus, resolutionNote = '', photoName = '') =>
    set((state) => {
      const progressMap = {
        'Under Review': 25,
        'In Progress': 75,
        Resolved: 100,
        Blocked: 40,
        Rejected: 100,
      };
      return {
        issues: state.issues.map((issue) =>
          issue.id === issueId
            ? {
                ...issue,
                status: newStatus,
                progress: progressMap[newStatus] ?? issue.progress,
                resolutionNote: resolutionNote || issue.resolutionNote,
                photoName: photoName || issue.photoName,
              }
            : issue,
        ),
        selectedIssueId: null,
        toastMessage: `Issue #${issueId} updated to ${newStatus}`,
      };
    }),

  decideVerification: (verificationId, decision) =>
    set((state) => {
      const target = state.verifications.find((v) => v.id === verificationId);
      return {
        verifications: state.verifications.map((v) =>
          v.id === verificationId ? { ...v, status: decision } : v,
        ),
        toastMessage: target
          ? `${target.name} marked as ${decision}`
          : `Verification ${decision}`,
      };
    }),

  publishFeedItem: ({ mode, title, description, budgetOrMeta, progress, imageUrl }) =>
    set((state) => {
      const newItem = {
        id: `FEED-${Date.now()}`,
        type: mode === 'project' ? 'Development Project' : 'Announcement',
        badge: mode === 'project' ? 'Development Project' : 'Ward 5 Notice',
        progress: mode === 'project' ? Number(progress ?? 15) : null,
        title: title.trim(),
        description: description.trim(),
        imageUrl: imageUrl || null,
        footer:
          budgetOrMeta?.trim() ||
          (mode === 'project'
            ? 'Annual Plan Fund 2026-27 • Ward 5'
            : 'Ward 5 Official Notice • Published by Smt. Suma Nair'),
        date: 'Just now',
      };
      return {
        feedItems: [newItem, ...state.feedItems],
        toastMessage:
          mode === 'project'
            ? 'Development project published to Citizen Ward Feed'
            : 'Announcement published to Citizen Ward Feed',
      };
    }),
}));
