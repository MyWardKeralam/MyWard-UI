import { describe, it, expect, beforeEach } from 'vitest';
import { useWardStore } from './useWardStore';

describe('useWardStore', () => {
  beforeEach(() => {
    useWardStore.setState({
      activeTab: 'home',
      language: 'en',
      toastMessage: null,
    });
  });

  it('updates issue status and progress when resolved', () => {
    useWardStore.getState().updateIssueStatus('KGP-2026-107', 'Resolved', 'Pipe joint sealed', 'fix.jpg');
    const updated = useWardStore.getState().issues.find((i) => i.id === 'KGP-2026-107');
    expect(updated.status).toBe('Resolved');
    expect(updated.progress).toBe(100);
    expect(updated.photoName).toBe('fix.jpg');
  });

  it('approves a pending citizen verification', () => {
    useWardStore.getState().decideVerification('VER-501', 'Approved');
    const updated = useWardStore.getState().verifications.find((v) => v.id === 'VER-501');
    expect(updated.status).toBe('Approved');
  });

  it('publishes a new announcement to the ward feed', () => {
    const initialCount = useWardStore.getState().feedItems.length;
    useWardStore.getState().publishFeedItem({
      mode: 'announcement',
      title: 'Ward 5 Cleanliness Drive',
      description: 'Saturday 8 AM at Puthenpurayil Junction.',
    });
    const items = useWardStore.getState().feedItems;
    expect(items.length).toBe(initialCount + 1);
    expect(items[0].title).toBe('Ward 5 Cleanliness Drive');
  });

  it('toggles language between English and Malayalam', () => {
    expect(useWardStore.getState().language).toBe('en');
    useWardStore.getState().toggleLanguage();
    expect(useWardStore.getState().language).toBe('ml');
  });
});
