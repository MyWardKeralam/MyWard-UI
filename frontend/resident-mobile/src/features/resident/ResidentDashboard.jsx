import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ResidentAvatar } from '../../components/ward/ResidentAvatar';
import {
  RESIDENT_COLORS,
  RESIDENT_LABELS,
  RESIDENT_STATUS_META,
  WARD_MEMBER_DETAILS,
} from '../../data/residentDashboardData';
import { useAuthStore } from '../../store/useAuthStore';
import { useLanguageStore } from '../../store/useLanguageStore';
import { useResidentDashboardStore } from '../../store/useResidentDashboardStore';
import { ComplaintsView } from './ComplaintsView';
import { FeedView } from './FeedView';
import { FileComplaintView } from './FileComplaintView';
import { HomeView } from './HomeView';
import { ProfileView } from './ProfileView';

export function ResidentDashboard() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  const {
    activeTab,
    setActiveTab,
    complaintScope,
    setComplaintScope,
    issueStatusFilter,
    setIssueStatusFilter,
    feedFilter,
    setFeedFilter,
    issues,
    feedItems,
    alerts,
    supportedFeedIds,
    selectedIssueId,
    openIssueModal,
    closeIssueModal,
    alertsModalOpen,
    openAlertsModal,
    closeAlertsModal,
    userModalOpen,
    openUserModal,
    closeUserModal,
    showToast,
    markAllAlertsRead,
    phoneNumber,
    updatePhoneNumber,
    pushEnabled,
    togglePush,
    toggleFeedSupport,
    submitComplaint,
    toastMessage,
    clearToast,
  } = useResidentDashboardStore();

  const t = RESIDENT_LABELS[language] || RESIDENT_LABELS.en;
  const [phoneInput, setPhoneInput] = useState(phoneNumber);

  useEffect(() => {
    setPhoneInput(phoneNumber);
  }, [phoneNumber]);

  const userName = user?.name || 'Mohammed Adnan';
  const wardNumber = String(user?.wardNumber || '5');
  const houseName = user?.houseName || '5/412, Puthenpurayil House';
  const residentId = user?.voterId || 'KGP-W5-0412';

  const unreadAlertsCount = alerts.filter((a) => a.unread).length;
  const selectedIssue =
    issues.find((i) => i.id === selectedIssueId) || null;

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(clearToast, 3200);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  const headerMeta = (() => {
    switch (activeTab) {
      case 'issues':
        return {
          showBack: true,
          title: t.complaintsDeskTitle,
          subtitle: `${issues.length} ${t.totalIssuesSub}`,
        };
      case 'feed':
        return {
          showBack: true,
          title: t.feedTitle,
          subtitle: t.feedSubtitle,
        };
      case 'file':
        return {
          showBack: true,
          title: t.fileTitle,
          subtitle: t.fileSubtitle,
        };
      case 'profile':
        return {
          showBack: true,
          title: t.profileTitle,
          subtitle: t.wardMemberSubtitle,
        };
      default:
        return {
          showBack: false,
          title: t.appTitle,
          subtitle: t.panchayatSubtitle,
        };
    }
  })();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.shell}>
        {/* Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {headerMeta.showBack && (
              <Pressable
                onPress={() => setActiveTab('home')}
                style={styles.backBtn}
                accessibilityLabel="Back to Home"
              >
                <Ionicons
                  name="chevron-back"
                  size={20}
                  color={RESIDENT_COLORS.textPrimary}
                />
              </Pressable>
            )}
            <View style={styles.headerTitleCol}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {headerMeta.title}
              </Text>
              <Text style={styles.headerSubtitle} numberOfLines={1}>
                {headerMeta.subtitle}
              </Text>
            </View>
          </View>

          <View style={styles.headerRight}>
            <Pressable
              onPress={openAlertsModal}
              style={styles.bellBtn}
              accessibilityLabel="Notifications"
            >
              <Ionicons
                name="notifications-outline"
                size={19}
                color={RESIDENT_COLORS.textPrimary}
              />
              {unreadAlertsCount > 0 && (
                <View style={styles.bellBadge}>
                  <Text style={styles.bellBadgeText}>{unreadAlertsCount}</Text>
                </View>
              )}
            </Pressable>

            <Pressable
              onPress={openUserModal}
              accessibilityLabel="User Details"
            >
              <ResidentAvatar size={36} />
            </Pressable>
          </View>
        </View>

        {/* Scrollable Screen Content */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'home' && (
            <HomeView
              t={t}
              language={language}
              wardNumber={wardNumber}
              wardMember={WARD_MEMBER_DETAILS}
              feedItems={feedItems}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'feed' && (
            <FeedView
              t={t}
              feedItems={feedItems}
              feedFilter={feedFilter}
              supportedFeedIds={supportedFeedIds}
              onChangeFeedFilter={setFeedFilter}
              onToggleSupport={toggleFeedSupport}
            />
          )}

          {activeTab === 'file' && (
            <FileComplaintView
              t={t}
              language={language}
              onSubmitComplaint={submitComplaint}
            />
          )}

          {activeTab === 'issues' && (
            <ComplaintsView
              t={t}
              issues={issues}
              complaintScope={complaintScope}
              onChangeScope={setComplaintScope}
              statusFilter={issueStatusFilter}
              onChangeStatusFilter={setIssueStatusFilter}
              onOpenIssue={openIssueModal}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              t={t}
              language={language}
              onSetLanguage={setLanguage}
              wardNumber={wardNumber}
              wardMember={WARD_MEMBER_DETAILS}
              pushEnabled={pushEnabled}
              onTogglePush={togglePush}
              onContactMember={() =>
                showToast(`Ward Member ${WARD_MEMBER_DETAILS.name}: ${WARD_MEMBER_DETAILS.phone}`)
              }
            />
          )}
        </ScrollView>

        {/* Toast Banner */}
        {toastMessage && (
          <View style={styles.toast}>
            <Ionicons name="checkmark-circle" size={16} color="#BBF7D0" />
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        )}

        {/* 5-Item Bottom Navigation Bar */}
        <View style={styles.bottomNav}>
          <Pressable
            onPress={() => setActiveTab('home')}
            style={styles.navItem}
          >
            <Ionicons
              name={activeTab === 'home' ? 'home' : 'home-outline'}
              size={21}
              color={
                activeTab === 'home'
                  ? RESIDENT_COLORS.primary
                  : RESIDENT_COLORS.textMuted
              }
            />
            <Text
              style={[
                styles.navLabel,
                activeTab === 'home' && styles.navLabelActive,
              ]}
            >
              {t.navHome}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('feed')}
            style={styles.navItem}
          >
            <Ionicons
              name={activeTab === 'feed' ? 'newspaper' : 'newspaper-outline'}
              size={21}
              color={
                activeTab === 'feed'
                  ? RESIDENT_COLORS.primary
                  : RESIDENT_COLORS.textMuted
              }
            />
            <Text
              style={[
                styles.navLabel,
                activeTab === 'feed' && styles.navLabelActive,
              ]}
            >
              {t.navFeed}
            </Text>
          </Pressable>

          {/* Elevated Center + FAB */}
          <Pressable
            onPress={() => setActiveTab('file')}
            style={styles.fabWrap}
            accessibilityLabel={t.navFile}
          >
            <View style={styles.fabCircle}>
              <Ionicons name="add" size={26} color="#FFFFFF" />
            </View>
            <Text
              style={[
                styles.navLabel,
                activeTab === 'file' && styles.navLabelActive,
              ]}
            >
              {t.navFile}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('issues')}
            style={styles.navItem}
          >
            <Ionicons
              name={activeTab === 'issues' ? 'clipboard' : 'clipboard-outline'}
              size={21}
              color={
                activeTab === 'issues'
                  ? RESIDENT_COLORS.primary
                  : RESIDENT_COLORS.textMuted
              }
            />
            <Text
              style={[
                styles.navLabel,
                activeTab === 'issues' && styles.navLabelActive,
              ]}
            >
              {t.navIssues}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setActiveTab('profile')}
            style={styles.navItem}
          >
            <Ionicons
              name={activeTab === 'profile' ? 'person' : 'person-outline'}
              size={21}
              color={
                activeTab === 'profile'
                  ? RESIDENT_COLORS.primary
                  : RESIDENT_COLORS.textMuted
              }
            />
            <Text
              style={[
                styles.navLabel,
                activeTab === 'profile' && styles.navLabelActive,
              ]}
            >
              {t.navProfile}
            </Text>
          </Pressable>
        </View>
      </View>

      {/* Ticket Tracking Modal */}
      <Modal
        visible={Boolean(selectedIssue)}
        transparent
        animationType="slide"
        onRequestClose={closeIssueModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            {selectedIssue && (
              <>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>{t.ticketDetailsTitle}</Text>
                  <Pressable onPress={closeIssueModal} style={styles.closeIconBtn}>
                    <Ionicons
                      name="close"
                      size={20}
                      color={RESIDENT_COLORS.textSecondary}
                    />
                  </Pressable>
                </View>

                <View style={styles.modalIdRow}>
                  <Text style={styles.modalIssueId}>#{selectedIssue.id}</Text>
                  <View
                    style={[
                      styles.modalStatusPill,
                      {
                        backgroundColor: (
                          RESIDENT_STATUS_META[selectedIssue.status] ||
                          RESIDENT_STATUS_META.Pending
                        ).bg,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.modalStatusText,
                        {
                          color: (
                            RESIDENT_STATUS_META[selectedIssue.status] ||
                            RESIDENT_STATUS_META.Pending
                          ).color,
                        },
                      ]}
                    >
                      {selectedIssue.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.modalIssueTitle}>{selectedIssue.title}</Text>
                <Text style={styles.modalIssueDesc}>
                  {selectedIssue.description}
                </Text>

                <View style={styles.modalProgressBox}>
                  <View style={styles.modalProgressHeader}>
                    <Text style={styles.modalNoteTitle}>
                      {t.authorityNoteLabel}
                    </Text>
                    <Text style={styles.modalProgressPct}>
                      {selectedIssue.progress}%
                    </Text>
                  </View>
                  <View style={styles.modalProgressTrack}>
                    <View
                      style={[
                        styles.modalProgressFill,
                        { width: `${selectedIssue.progress}%` },
                      ]}
                    />
                  </View>
                  <Text style={styles.modalNoteBody}>
                    {selectedIssue.authorityNote}
                  </Text>
                </View>

                <Pressable
                  onPress={closeIssueModal}
                  style={styles.modalDoneBtn}
                >
                  <Text style={styles.modalDoneText}>{t.close}</Text>
                </Pressable>
              </>
            )}
          </View>
        </View>
      </Modal>

      {/* Notifications Modal */}
      <Modal
        visible={alertsModalOpen}
        transparent
        animationType="fade"
        onRequestClose={closeAlertsModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.notificationsTitle}</Text>
              <Pressable onPress={markAllAlertsRead}>
                <Text style={styles.markReadLink}>{t.markAllRead}</Text>
              </Pressable>
            </View>

            <View style={styles.alertList}>
              {alerts.map((alert) => (
                <View
                  key={alert.id}
                  style={[
                    styles.alertRow,
                    alert.unread && styles.alertRowUnread,
                  ]}
                >
                  <View style={styles.alertRowTop}>
                    <Text style={styles.alertTitle}>{alert.title}</Text>
                    <Text style={styles.alertTime}>{alert.time}</Text>
                  </View>
                  <Text style={styles.alertBody}>{alert.body}</Text>
                </View>
              ))}
            </View>

            <Pressable onPress={closeAlertsModal} style={styles.modalDoneBtn}>
              <Text style={styles.modalDoneText}>{t.close}</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* User Details Popup Modal (Top-right user icon) */}
      <Modal
        visible={userModalOpen}
        transparent
        animationType="slide"
        onRequestClose={closeUserModal}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{t.userDetailsTitle}</Text>
              <Pressable onPress={closeUserModal} style={styles.closeIconBtn}>
                <Ionicons
                  name="close"
                  size={20}
                  color={RESIDENT_COLORS.textSecondary}
                />
              </Pressable>
            </View>

            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.userModalScroll}
            >
              <View style={styles.userHeroBox}>
                <View style={styles.userHeroTop}>
                  <Text style={styles.userHeroLabel}>{t.digitalIdTitle}</Text>
                  <View style={styles.userVerifiedPill}>
                    <Text style={styles.userVerifiedText}>{t.verifiedCitizen}</Text>
                  </View>
                </View>
                <View style={styles.userHeroRow}>
                  <View style={styles.userAvatarRing}>
                    <ResidentAvatar size={54} />
                  </View>
                  <View style={styles.userHeroInfo}>
                    <Text style={styles.userHeroName}>{userName}</Text>
                    <Text style={styles.userHeroSub}>
                      {t.wardLabel} {wardNumber} • {houseName}
                    </Text>
                    <Text style={styles.userHeroId}>
                      {t.residentIdPrefix} {residentId}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.userFieldGroup}>
                <Text style={styles.userFieldLabel}>{t.fullNameLabel}</Text>
                <View style={styles.userReadonlyBox}>
                  <Text style={styles.userReadonlyText}>{userName}</Text>
                  <Ionicons
                    name="lock-closed-outline"
                    size={14}
                    color={RESIDENT_COLORS.textMuted}
                  />
                </View>
              </View>

              <View style={styles.userFieldGroup}>
                <Text style={styles.userFieldLabel}>{t.houseAddressLabel}</Text>
                <View style={styles.userReadonlyBox}>
                  <Text style={styles.userReadonlyText}>{houseName}</Text>
                  <Ionicons
                    name="lock-closed-outline"
                    size={14}
                    color={RESIDENT_COLORS.textMuted}
                  />
                </View>
              </View>

              <View style={styles.userFieldGroup}>
                <Text style={styles.userFieldLabel}>{t.phoneLabel}</Text>
                <View style={styles.userPhoneRow}>
                  <TextInput
                    value={phoneInput}
                    onChangeText={setPhoneInput}
                    keyboardType="phone-pad"
                    style={styles.userPhoneInput}
                  />
                  <Pressable
                    onPress={() => updatePhoneNumber(phoneInput)}
                    style={styles.userSavePhoneBtn}
                  >
                    <Text style={styles.userSavePhoneText}>Save</Text>
                  </Pressable>
                </View>
              </View>

              <Pressable
                onPress={() => {
                  closeUserModal();
                  logout();
                }}
                style={styles.userLogoutBtn}
              >
                <Ionicons
                  name="log-out-outline"
                  size={17}
                  color={RESIDENT_COLORS.dangerRose}
                />
                <Text style={styles.userLogoutText}>{t.signOutBtn}</Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: RESIDENT_COLORS.background,
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    backgroundColor: RESIDENT_COLORS.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: RESIDENT_COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: RESIDENT_COLORS.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
    paddingRight: 8,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitleCol: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  headerSubtitle: {
    fontSize: 11.5,
    fontWeight: '600',
    color: RESIDENT_COLORS.textSecondary,
    marginTop: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  bellBtn: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 17,
    height: 17,
    borderRadius: 999,
    backgroundColor: RESIDENT_COLORS.dangerRose,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  bellBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 28,
  },
  toast: {
    position: 'absolute',
    bottom: 84,
    left: 16,
    right: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#0F172A',
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    backgroundColor: RESIDENT_COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: RESIDENT_COLORS.border,
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 6,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    paddingVertical: 2,
  },
  navLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textMuted,
  },
  navLabelActive: {
    color: RESIDENT_COLORS.primary,
  },
  fabWrap: {
    flex: 1,
    alignItems: 'center',
    marginTop: -22,
    gap: 3,
  },
  fabCircle: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: RESIDENT_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
    justifyContent: 'flex-end',
    padding: 12,
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    gap: 12,
    maxWidth: 440,
    width: '100%',
    alignSelf: 'center',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  closeIconBtn: {
    padding: 4,
  },
  modalIdRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  modalIssueId: {
    fontSize: 13,
    fontWeight: '800',
    color: RESIDENT_COLORS.primary,
  },
  modalStatusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  modalStatusText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  modalIssueTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  modalIssueDesc: {
    fontSize: 13,
    color: RESIDENT_COLORS.textSecondary,
    lineHeight: 19,
  },
  modalProgressBox: {
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 8,
  },
  modalProgressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalNoteTitle: {
    fontSize: 12,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  modalProgressPct: {
    fontSize: 12,
    fontWeight: '800',
    color: RESIDENT_COLORS.primary,
  },
  modalProgressTrack: {
    height: 7,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  modalProgressFill: {
    height: '100%',
    backgroundColor: RESIDENT_COLORS.primary,
    borderRadius: 999,
  },
  modalNoteBody: {
    fontSize: 12.5,
    color: RESIDENT_COLORS.textSecondary,
    lineHeight: 18,
  },
  modalDoneBtn: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  modalDoneText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  markReadLink: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.primary,
  },
  alertList: {
    gap: 8,
  },
  alertRow: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 4,
  },
  alertRowUnread: {
    backgroundColor: RESIDENT_COLORS.mintTint,
    borderColor: RESIDENT_COLORS.mintBorder,
  },
  alertRowTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  alertTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  alertTime: {
    fontSize: 11,
    color: RESIDENT_COLORS.textMuted,
    fontWeight: '600',
  },
  alertBody: {
    fontSize: 12,
    color: RESIDENT_COLORS.textSecondary,
    lineHeight: 17,
  },
  userModalScroll: {
    gap: 12,
  },
  userHeroBox: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 16,
    padding: 14,
    gap: 10,
  },
  userHeroTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userHeroLabel: {
    color: '#BBF7D0',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  userVerifiedPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  userVerifiedText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '700',
  },
  userHeroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  userAvatarRing: {
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userHeroInfo: {
    flex: 1,
    gap: 2,
  },
  userHeroName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  userHeroSub: {
    color: '#DCFCE7',
    fontSize: 12,
    fontWeight: '600',
  },
  userHeroId: {
    color: '#BBF7D0',
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  userFieldGroup: {
    gap: 4,
  },
  userFieldLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  userReadonlyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  userReadonlyText: {
    fontSize: 13,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  userPhoneRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  userPhoneInput: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: RESIDENT_COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 11,
    paddingVertical: 8,
    fontSize: 13.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
  },
  userSavePhoneBtn: {
    backgroundColor: RESIDENT_COLORS.primary,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  userSavePhoneText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  userLogoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: RESIDENT_COLORS.dangerRoseBg,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.dangerRoseBorder,
    borderRadius: 12,
    paddingVertical: 12,
    marginTop: 4,
  },
  userLogoutText: {
    color: RESIDENT_COLORS.dangerRose,
    fontSize: 13.5,
    fontWeight: '800',
  },
});
