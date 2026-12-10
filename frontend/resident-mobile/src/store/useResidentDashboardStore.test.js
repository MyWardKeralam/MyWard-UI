import { beforeEach, describe, expect, it } from 'vitest';
import { useResidentDashboardStore } from './useResidentDashboardStore';

describe('useResidentDashboardStore', () => {
  beforeEach(() => {
    useResidentDashboardStore.setState({
      activeTab: 'home',
      complaintScope: 'mine',
      issueStatusFilter: 'All',
      feedFilter: 'All Updates',
      supportedFeedIds: [],
      toastMessage: null,
    });
  });

  it('rejects complaint submission with fewer than 2 photos', () => {
    const before = useResidentDashboardStore.getState().issues.length;
    const result = useResidentDashboardStore.getState().submitComplaint({
      category: 'Streetlight',
      title: 'Broken LED street light',
      description: 'Flickering near School Rd',
      location: 'Puthenpurayil Junction, Ward 5',
      photos: [{ id: 'p1' }, null, null],
    });
    expect(result).toBeNull();
    expect(useResidentDashboardStore.getState().issues.length).toBe(before);
  });

  it('submits a valid complaint with 2+ photos and navigates to issues', () => {
    const before = useResidentDashboardStore.getState().issues.length;
    const created = useResidentDashboardStore.getState().submitComplaint({
      category: 'Streetlight',
      title: 'Broken LED street light near Govt School Rd',
      description: '45W streetlight pole #WP-5/118 flickering',
      location: 'Puthenpurayil Junction, Ward 5',
      photos: [{ id: 'p1' }, { id: 'p2' }, null],
    });
    expect(created).not.toBeNull();
    expect(created.status).toBe('Pending');
    expect(useResidentDashboardStore.getState().issues.length).toBe(before + 1);
    expect(useResidentDashboardStore.getState().activeTab).toBe('issues');
  });

  it('toggles support count on feed items', () => {
    const targetId = 'FEED-01';
    const before = useResidentDashboardStore
      .getState()
      .feedItems.find((f) => f.id === targetId).supports;

    useResidentDashboardStore.getState().toggleFeedSupport(targetId);
    const afterUp = useResidentDashboardStore
      .getState()
      .feedItems.find((f) => f.id === targetId).supports;
    expect(afterUp).toBe(before + 1);

    useResidentDashboardStore.getState().toggleFeedSupport(targetId);
    const afterDown = useResidentDashboardStore
      .getState()
      .feedItems.find((f) => f.id === targetId).supports;
    expect(afterDown).toBe(before);
  });

  it('updates phone number when valid', () => {
    const ok = useResidentDashboardStore
      .getState()
      .updatePhoneNumber('+91 98470 11223');
    expect(ok).toBe(true);
    expect(useResidentDashboardStore.getState().phoneNumber).toBe(
      '+91 98470 11223'
    );
  });
});
