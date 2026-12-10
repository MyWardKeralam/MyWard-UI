import { create } from 'zustand';
import {
  INITIAL_RESIDENT_ALERTS,
  INITIAL_RESIDENT_ISSUES,
  INITIAL_WARD_FEED,
  ISSUE_CATEGORIES,
} from '../data/residentDashboardData';

export const useResidentDashboardStore = create((set, get) => ({
  activeTab: 'home',
  complaintScope: 'mine',
  issueStatusFilter: 'All',
  feedFilter: 'All Updates',

  issues: INITIAL_RESIDENT_ISSUES,
  feedItems: INITIAL_WARD_FEED,
  alerts: INITIAL_RESIDENT_ALERTS,
  supportedFeedIds: [],

  selectedIssueId: null,
  alertsModalOpen: false,
  userModalOpen: false,

  phoneNumber: '+91 98470 54321',
  pushEnabled: true,
  toastMessage: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  setComplaintScope: (scope) => set({ complaintScope: scope }),
  setIssueStatusFilter: (filter) => set({ issueStatusFilter: filter }),
  setFeedFilter: (filter) => set({ feedFilter: filter }),

  openIssueModal: (id) => set({ selectedIssueId: id }),
  closeIssueModal: () => set({ selectedIssueId: null }),

  openAlertsModal: () => set({ alertsModalOpen: true }),
  closeAlertsModal: () => set({ alertsModalOpen: false }),

  openUserModal: () => set({ userModalOpen: true }),
  closeUserModal: () => set({ userModalOpen: false }),
  showToast: (message) => set({ toastMessage: message }),
  markAllAlertsRead: () =>
    set((state) => ({
      alerts: state.alerts.map((a) => ({ ...a, unread: false })),
    })),

  togglePush: () => set((state) => ({ pushEnabled: !state.pushEnabled })),

  updatePhoneNumber: (nextPhone) => {
    const trimmed = String(nextPhone || '').trim();
    if (trimmed.length < 10) {
      set({ toastMessage: 'Enter a valid 10-digit phone number' });
      return false;
    }
    set({
      phoneNumber: trimmed,
      toastMessage: 'Phone number updated in Ward 5 registry',
    });
    return true;
  },

  toggleFeedSupport: (feedId) => {
    const { supportedFeedIds } = get();
    const alreadySupported = supportedFeedIds.includes(feedId);
    set((state) => ({
      supportedFeedIds: alreadySupported
        ? state.supportedFeedIds.filter((id) => id !== feedId)
        : [...state.supportedFeedIds, feedId],
      feedItems: state.feedItems.map((item) =>
        item.id === feedId
          ? {
              ...item,
              supports: Math.max(0, item.supports + (alreadySupported ? -1 : 1)),
            }
          : item
      ),
    }));
  },

  submitComplaint: ({ category, title, description, location, photos }) => {
    const validPhotos = (photos || []).filter(Boolean);
    if (!title?.trim()) {
      set({ toastMessage: 'Please enter a complaint title' });
      return null;
    }
    if (!location?.trim()) {
      set({ toastMessage: 'Please pin or enter a Ward 5 location' });
      return null;
    }
    if (validPhotos.length < 2) {
      set({ toastMessage: 'Attach at least 2 site photos to submit' });
      return null;
    }

    const catMeta =
      ISSUE_CATEGORIES.find((c) => c.id === category) || ISSUE_CATEGORIES[0];
    const nextNum = 108 + get().issues.length;
    const newId = `KGP-2026-${nextNum}`;

    const newIssue = {
      id: newId,
      title: title.trim(),
      shortTitle:
        title.trim().length > 34
          ? `${title.trim().slice(0, 32)}…`
          : title.trim(),
      category: catMeta.id,
      location: location.trim(),
      date: '08 Dec 2026',
      status: 'Pending',
      description:
        description?.trim() || 'Submitted via MyWard Citizen Dashboard.',
      isMine: true,
      icon: catMeta.iconFallback || catMeta.icon,
      iconColor: catMeta.color,
      iconBg: catMeta.bg,
      progress: 15,
      authorityNote: 'Received by Ward 5 Desk. Pending initial inspection.',
      photosCount: validPhotos.length,
    };

    set((state) => ({
      issues: [newIssue, ...state.issues],
      activeTab: 'issues',
      complaintScope: 'mine',
      issueStatusFilter: 'All',
      toastMessage: `Complaint #${newId} submitted to Ward 5 Desk`,
    }));

    return newIssue;
  },

  clearToast: () => set({ toastMessage: null }),
}));
