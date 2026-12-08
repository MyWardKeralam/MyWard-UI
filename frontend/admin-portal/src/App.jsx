import { Routes, Route, Navigate } from 'react-router-dom';
import { TopHeader } from './components/layout/TopHeader';
import { BottomNav } from './components/layout/BottomNav';
import { ToastBanner } from './components/common/ToastBanner';
import { IssueActionModal } from './components/modals/IssueActionModal';
import { UsersDirectoryModal } from './components/modals/UsersDirectoryModal';
import { AlertsModal } from './components/modals/AlertsModal';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { ProfileSettingsPage } from './features/dashboard/ProfileSettingsPage';
import { IssuesDeskPage } from './features/complaints/IssuesDeskPage';
import { PublishProjectsPage } from './features/ward-management/PublishProjectsPage';
import { UserApprovalPage } from './features/residents/UserApprovalPage';
import { useWardStore } from './store/useWardStore';

function WardMemberShell() {
  const activeTab = useWardStore((s) => s.activeTab);

  const renderScreen = () => {
    switch (activeTab) {
      case 'issues':
        return <IssuesDeskPage />;
      case 'publish':
        return <PublishProjectsPage />;
      case 'verify':
        return <UserApprovalPage />;
      case 'profile':
        return <ProfileSettingsPage />;
      case 'home':
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F6F9F7]">
      <TopHeader />
      <main className="mx-auto w-full max-w-[480px] flex-1 pb-4">
        {renderScreen()}
      </main>
      <BottomNav />

      <IssueActionModal />
      <UsersDirectoryModal />
      <AlertsModal />
      <ToastBanner />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<WardMemberShell />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
