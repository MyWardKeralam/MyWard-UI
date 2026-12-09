import { beforeEach, describe, expect, it } from 'vitest';
import { useWardAuthorityStore } from './useWardAuthorityStore';

describe('useWardAuthorityStore', () => {
  beforeEach(() => {
    useWardAuthorityStore.setState({
      activeTab: 'home',
      toastMessage: null,
    });
  });

  it('updates issue status and progress', () => {
    useWardAuthorityStore
      .getState()
      .updateIssueStatus('KGP-2026-107', 'Resolved', 'Leakage fixed', 'proof.jpg');
    const issue = useWardAuthorityStore
      .getState()
      .issues.find((i) => i.id === 'KGP-2026-107');
    expect(issue.status).toBe('Resolved');
    expect(issue.progress).toBe(100);
    expect(issue.photoName).toBe('proof.jpg');
  });

  it('approves a pending verification request', () => {
    useWardAuthorityStore.getState().decideVerification('VER-501', 'Approved');
    const req = useWardAuthorityStore
      .getState()
      .verifications.find((v) => v.id === 'VER-501');
    expect(req.status).toBe('Approved');
  });

  it('publishes an announcement to the feed', () => {
    const before = useWardAuthorityStore.getState().feedItems.length;
    useWardAuthorityStore.getState().publishFeedItem({
      mode: 'announcement',
      title: 'Ward 5 Medical Camp',
      description: 'Sunday 9 AM at LP School',
    });
    expect(useWardAuthorityStore.getState().feedItems.length).toBe(before + 1);
  });
});
