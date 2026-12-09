import React, { useEffect, useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { MemberAvatar } from '../../components/ward/MemberAvatar';
import { ISSUE_STATUS_META, WARD_LABELS } from '../../data/wardAuthorityData';
import { useAuthStore } from '../../store/useAuthStore';
import { useLanguageStore } from '../../store/useLanguageStore';
import { useWardAuthorityStore } from '../../store/useWardAuthorityStore';

const ISSUE_FILTER_TABS = [
  'All',
  'Under Review',
  'In Progress',
  'Resolved',
  'Blocked',
  'Rejected',
];

const ISSUE_STATUS_OPTIONS = [
  'Under Review',
  'In Progress',
  'Resolved',
  'Blocked',
  'Rejected',
];

export function AuthorityDashboard() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const language = useLanguageStore((s) => s.language);
  const toggleLanguage = useLanguageStore((s) => s.toggleLanguage);

  const {
    activeTab,
    setActiveTab,
    pushEnabled,
    togglePush,
    smsEnabled,
    toggleSms,
    issues,
    verifications,
    feedItems,
    users,
    alerts,
    selectedIssueId,
    openIssueModal,
    closeIssueModal,
    updateIssueStatus,
    decideVerification,
    publishFeedItem,
    usersModalFilter,
    openUsersModal,
    closeUsersModal,
    alertsModalOpen,
    openAlertsModal,
    closeAlertsModal,
    toastMessage,
    clearToast,
  } = useWardAuthorityStore();

  const t = WARD_LABELS[language] || WARD_LABELS.en;

  const memberName = user?.name || 'Smt. Suma Nair';
  const panchayatName = user?.panchayatName || 'ABC Grama Panchayat';
  const wardLabel = user?.wardNumberName || 'Ward 5';
  const officialId = user?.wardReservationCode || 'KGP-WM-05';
  const memberPhone = user?.phoneNumber || '+91 94471 22890';

  const activeIssuesCount = issues.filter(
    (i) => i.status === 'Under Review' || i.status === 'In Progress',
  ).length;
  const pendingVerifyCount = verifications.filter((v) => v.status === 'Pending').length;
  const unreadAlertsCount = alerts.filter((a) => a.unread).length;

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(clearToast, 3000);
    return () => clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.shell}>
        {/* Persistent Top Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.headerTitleRow}>
              <Text style={styles.headerTitle} numberOfLines={1}>
                {t.headerTitle}
              </Text>
              <View style={styles.memberBadge}>
                <Text style={styles.memberBadgeText}>{t.memberBadge}</Text>
              </View>
            </View>
            <Text style={styles.headerSubtitle} numberOfLines={1}>
              {panchayatName} • {wardLabel}
            </Text>
          </View>

          <View style={styles.headerRight}>
            <Pressable
              onPress={openAlertsModal}
              style={styles.bellBtn}
              accessibilityLabel="Notifications"
            >
              <Ionicons name="notifications-outline" size={19} color="#1E293B" />
              {unreadAlertsCount > 0 && (
                <View style={styles.bellBadge}>
                  <Text style={styles.bellBadgeText}>{unreadAlertsCount}</Text>
                </View>
              )}
            </Pressable>

            <Pressable
              onPress={() => setActiveTab('profile')}
              style={styles.avatarRing}
              accessibilityLabel="Profile"
            >
              <MemberAvatar size={34} />
            </Pressable>
          </View>
        </View>

        {/* Scrollable Content */}
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {activeTab === 'home' && (
            <HomeTab
              t={t}
              memberName={memberName}
              panchayatName={panchayatName}
              wardLabel={wardLabel}
              activeIssuesCount={activeIssuesCount}
              pendingVerifyCount={pendingVerifyCount}
              issues={issues}
              verifications={verifications}
              setActiveTab={setActiveTab}
              openUsersModal={openUsersModal}
              openIssueModal={openIssueModal}
            />
          )}

          {activeTab === 'issues' && (
            <IssuesTab issues={issues} openIssueModal={openIssueModal} />
          )}

          {activeTab === 'publish' && (
            <PublishTab
              feedItems={feedItems}
              publishFeedItem={publishFeedItem}
              memberName={memberName}
            />
          )}

          {activeTab === 'verify' && (
            <VerifyTab
              wardLabel={wardLabel}
              verifications={verifications}
              decideVerification={decideVerification}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileTab
              memberName={memberName}
              panchayatName={panchayatName}
              wardLabel={wardLabel}
              officialId={officialId}
              memberPhone={memberPhone}
              language={language}
              toggleLanguage={toggleLanguage}
              pushEnabled={pushEnabled}
              togglePush={togglePush}
              smsEnabled={smsEnabled}
              toggleSms={toggleSms}
              logout={logout}
            />
          )}
        </ScrollView>

        {/* Persistent Bottom Nav */}
        <View style={styles.bottomNav}>
          <NavButton
            label={t.navHome}
            icon="home-outline"
            activeIcon="home"
            active={activeTab === 'home'}
            onPress={() => setActiveTab('home')}
          />
          <NavButton
            label={t.navIssues}
            icon="clipboard-outline"
            activeIcon="clipboard"
            active={activeTab === 'issues'}
            badge={activeIssuesCount}
            onPress={() => setActiveTab('issues')}
          />
          <Pressable
            onPress={() => setActiveTab('publish')}
            style={[
              styles.publishNavBtn,
              activeTab === 'publish' && styles.publishNavBtnActive,
            ]}
          >
            <Ionicons name="megaphone-outline" size={18} color="#FFFFFF" />
            <Text style={styles.publishNavText}>{t.navPublish}</Text>
          </Pressable>
          <NavButton
            label={t.navVerify}
            icon="person-add-outline"
            activeIcon="person-add"
            active={activeTab === 'verify'}
            badge={pendingVerifyCount}
            onPress={() => setActiveTab('verify')}
          />
          <NavButton
            label={t.navProfile}
            icon="person-circle-outline"
            activeIcon="person-circle"
            active={activeTab === 'profile'}
            onPress={() => setActiveTab('profile')}
          />
        </View>

        {/* Toast */}
        {toastMessage ? (
          <View style={styles.toastWrapper} pointerEvents="box-none">
            <View style={styles.toast}>
              <Ionicons name="checkmark-circle" size={16} color="#93C5FD" />
              <Text style={styles.toastText}>{toastMessage}</Text>
            </View>
          </View>
        ) : null}
      </View>

      {/* Modals */}
      <IssueModal
        issue={issues.find((i) => i.id === selectedIssueId)}
        onClose={closeIssueModal}
        onSave={updateIssueStatus}
      />

      <UsersModal
        visible={Boolean(usersModalFilter)}
        initialFilter={usersModalFilter || 'all'}
        users={users}
        onClose={closeUsersModal}
      />

      <AlertsModal
        visible={alertsModalOpen}
        alerts={alerts}
        onClose={closeAlertsModal}
        onSelectAlert={(tab) => {
          closeAlertsModal();
          setActiveTab(tab);
        }}
      />
    </SafeAreaView>
  );
}

function NavButton({ label, icon, activeIcon, active, badge = 0, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.navItem}>
      <View style={styles.navIconWrap}>
        <Ionicons
          name={active ? activeIcon : icon}
          size={20}
          color={active ? '#0F2942' : '#64748B'}
        />
        {badge > 0 && (
          <View style={styles.navBadge}>
            <Text style={styles.navBadgeText}>{badge}</Text>
          </View>
        )}
      </View>
      <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
    </Pressable>
  );
}

function HomeTab({
  t,
  memberName,
  panchayatName,
  wardLabel,
  activeIssuesCount,
  pendingVerifyCount,
  issues,
  verifications,
  setActiveTab,
  openUsersModal,
  openIssueModal,
}) {
  const priorityIssue =
    issues.find((i) => i.status === 'In Progress') ||
    issues.find((i) => i.status === 'Under Review') ||
    issues[0];
  const priorityVerification =
    verifications.find((v) => v.status === 'Pending') || verifications[0];
  const issueMeta = priorityIssue
    ? ISSUE_STATUS_META[priorityIssue.status] || ISSUE_STATUS_META['Under Review']
    : null;

  return (
    <View style={styles.tabBody}>
      {/* Hero Card */}
      <View style={styles.heroCard}>
        <View style={styles.heroTop}>
          <View style={styles.heroAvatarRing}>
            <MemberAvatar size={60} />
          </View>
          <View style={styles.heroInfo}>
            <View style={styles.heroRolePill}>
              <Text style={styles.heroRoleText}>{t.electedRole}</Text>
            </View>
            <Text style={styles.heroName} numberOfLines={1}>
              {t.welcomePrefix} {memberName}
            </Text>
            <Text style={styles.heroSub} numberOfLines={1}>
              {wardLabel} • {panchayatName}
            </Text>
          </View>
        </View>

        <View style={styles.heroKpiRow}>
          <Pressable onPress={() => setActiveTab('issues')} style={styles.heroKpiBox}>
            <Text style={styles.heroKpiNum}>{activeIssuesCount}</Text>
            <Text style={styles.heroKpiLabel}>{t.activeIssues}</Text>
          </Pressable>

          <Pressable onPress={() => setActiveTab('verify')} style={styles.heroKpiBoxAmber}>
            <Text style={styles.heroKpiNumAmber}>{pendingVerifyCount}</Text>
            <Text style={styles.heroKpiLabelAmber}>{t.userApproval}</Text>
          </Pressable>
        </View>
      </View>

      {/* Ward User Stats Row */}
      <View style={styles.statsRow}>
        <Pressable onPress={() => openUsersModal('all')} style={styles.statCardWhite}>
          <View style={styles.statCardTop}>
            <Text style={styles.statNumber}>1,240</Text>
            <View style={styles.statIconSlate}>
              <Ionicons name="people-outline" size={17} color="#0F2942" />
            </View>
          </View>
          <Text style={styles.statTitle}>{t.totalUsers}</Text>
          <Text style={styles.statLink}>{t.tapAllUsers}</Text>
        </Pressable>

        <Pressable onPress={() => openUsersModal('active')} style={styles.statCardMint}>
          <View style={styles.statCardTop}>
            <Text style={[styles.statNumber, { color: '#0F2942' }]}>842</Text>
            <View style={styles.statIconWhite}>
              <Ionicons name="shield-checkmark-outline" size={17} color="#1E4E8C" />
            </View>
          </View>
          <Text style={styles.statTitle}>{t.usingApp}</Text>
          <Text style={[styles.statLink, { color: '#1E4E8C' }]}>{t.tapActiveUsers}</Text>
        </Pressable>
      </View>

      {/* Member Command Desk */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t.commandDesk}</Text>
        <View style={styles.authorityPill}>
          <Text style={styles.authorityPillText}>{t.wardAuthority}</Text>
        </View>
      </View>

      <View style={styles.commandRow}>
        <Pressable onPress={() => setActiveTab('issues')} style={styles.commandTile}>
          <View style={[styles.commandIconBox, { backgroundColor: '#FFF1F2' }]}>
            <Ionicons name="clipboard-outline" size={20} color="#E11D48" />
          </View>
          <Text style={styles.commandLabel}>{t.updateIssueStatus}</Text>
        </Pressable>

        <Pressable onPress={() => setActiveTab('verify')} style={styles.commandTile}>
          <View style={[styles.commandIconBox, { backgroundColor: '#F4F7FB' }]}>
            <Ionicons name="person-add-outline" size={20} color="#1E4E8C" />
          </View>
          <Text style={styles.commandLabel}>{t.approveCitizen}</Text>
        </Pressable>

        <Pressable onPress={() => setActiveTab('publish')} style={styles.commandTile}>
          <View style={[styles.commandIconBox, { backgroundColor: '#FFFBEB' }]}>
            <Ionicons name="megaphone-outline" size={20} color="#D97706" />
          </View>
          <Text style={styles.commandLabel}>{t.announceProjects}</Text>
        </Pressable>
      </View>

      {/* Action Required Today */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t.actionRequired}</Text>
        <Pressable onPress={() => setActiveTab('issues')}>
          <Text style={styles.sectionActionLink}>{t.allIssues}</Text>
        </Pressable>
      </View>

      {priorityIssue && issueMeta && (
        <Pressable
          onPress={() => openIssueModal(priorityIssue.id)}
          style={styles.actionCard}
        >
          <View style={styles.actionCardBody}>
            <View style={styles.badgeRow}>
              <View style={styles.idBadge}>
                <Text style={styles.idBadgeText}>#{priorityIssue.id}</Text>
              </View>
              <View
                style={[
                  styles.statusPill,
                  { backgroundColor: issueMeta.bg, borderColor: issueMeta.border },
                ]}
              >
                <Text style={[styles.statusPillText, { color: issueMeta.text }]}>
                  {priorityIssue.status}
                </Text>
              </View>
            </View>
            <Text style={styles.actionCardTitle}>{priorityIssue.title}</Text>
            <Text style={styles.actionCardMeta}>
              Raised by {priorityIssue.raisedBy} • Tap to move status
            </Text>
          </View>
          <View style={styles.chevronCircle}>
            <Ionicons name="chevron-forward" size={16} color="#334155" />
          </View>
        </Pressable>
      )}

      {priorityVerification && (
        <Pressable
          onPress={() => setActiveTab('verify')}
          style={[styles.actionCard, { borderColor: '#FDE68A' }]}
        >
          <View style={styles.actionCardBody}>
            <View style={styles.amberBadge}>
              <Ionicons name="alert-circle-outline" size={12} color="#B45309" />
              <Text style={styles.amberBadgeText}>{priorityVerification.badge}</Text>
            </View>
            <Text style={styles.actionCardTitle}>
              {priorityVerification.name} ({priorityVerification.house})
            </Text>
            <Text style={styles.actionCardMeta}>
              {priorityVerification.proofType} • Tap to review &amp; approve
            </Text>
          </View>
          <View style={[styles.chevronCircle, { backgroundColor: '#FEF3C7' }]}>
            <Ionicons name="chevron-forward" size={16} color="#B45309" />
          </View>
        </Pressable>
      )}
    </View>
  );
}

function IssuesTab({ issues, openIssueModal }) {
  const [filter, setFilter] = useState('All');

  const counts = {
    All: issues.length,
    'Under Review': issues.filter((i) => i.status === 'Under Review').length,
    'In Progress': issues.filter((i) => i.status === 'In Progress').length,
    Resolved: issues.filter((i) => i.status === 'Resolved').length,
    Blocked: issues.filter((i) => i.status === 'Blocked').length,
    Rejected: issues.filter((i) => i.status === 'Rejected').length,
  };

  const kpis = [
    { key: 'All', label: 'No. of Issues', bg: '#FFFFFF', border: '#E2E8F0', color: '#0F172A' },
    { key: 'Under Review', label: 'Under Review', bg: '#FFFBEB', border: '#FDE68A', color: '#B45309' },
    { key: 'In Progress', label: 'In Progress', bg: '#F0F9FF', border: '#BAE6FD', color: '#0369A1' },
    { key: 'Resolved', label: 'Resolved', bg: '#E8F7EE', border: '#BBF7D0', color: '#0E5631' },
    { key: 'Blocked', label: 'Blocked', bg: '#F8FAFC', border: '#CBD5E1', color: '#334155' },
    { key: 'Rejected', label: 'Rejected', bg: '#FFF1F2', border: '#FECDD3', color: '#BE123C' },
  ];

  const visible = filter === 'All' ? issues : issues.filter((i) => i.status === filter);

  return (
    <View style={styles.tabBody}>
      <View style={styles.kpiGrid}>
        {kpis.map((k) => (
          <Pressable
            key={k.key}
            onPress={() => setFilter(k.key)}
            style={[
              styles.kpiCell,
              { backgroundColor: k.bg, borderColor: k.border },
              filter === k.key && styles.kpiCellSelected,
            ]}
          >
            <Text style={[styles.kpiCellNum, { color: k.color }]}>{counts[k.key]}</Text>
            <Text style={[styles.kpiCellLabel, { color: k.color }]}>{k.label}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.chipWrap}>
        {ISSUE_FILTER_TABS.map((tab) => {
          const active = filter === tab;
          return (
            <Pressable
              key={tab}
              onPress={() => setFilter(tab)}
              style={[styles.filterChip, active && styles.filterChipActive]}
            >
              <Text style={[styles.filterChipText, active && styles.filterChipTextActive]}>
                {tab} ({counts[tab]})
              </Text>
            </Pressable>
          );
        })}
      </View>

      {visible.map((issue) => {
        const meta = ISSUE_STATUS_META[issue.status] || ISSUE_STATUS_META['Under Review'];
        const ctaText =
          issue.status === 'Under Review'
            ? 'Accept Issue →'
            : issue.status === 'In Progress'
              ? 'Resolve (Photo) →'
              : 'Update Status →';
        return (
          <View key={issue.id} style={styles.issueCard}>
            <View style={styles.issueTopRow}>
              <View style={styles.badgeRow}>
                <View style={styles.idBadge}>
                  <Text style={styles.idBadgeText}>#{issue.id}</Text>
                </View>
                <View style={styles.catBadge}>
                  <Text style={styles.catBadgeText}>{issue.category}</Text>
                </View>
              </View>
              <View
                style={[
                  styles.statusPill,
                  { backgroundColor: meta.bg, borderColor: meta.border },
                ]}
              >
                <Text style={[styles.statusPillText, { color: meta.text }]}>{issue.status}</Text>
              </View>
            </View>

            <Text style={styles.issueTitle}>{issue.title}</Text>
            <Text style={styles.issueMeta}>
              Raised by {issue.raisedBy} • {issue.date}
            </Text>

            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${issue.progress}%` }]} />
            </View>

            <View style={styles.issueBottomRow}>
              <View style={styles.supportRow}>
                <Ionicons name="thumbs-up-outline" size={14} color="#1E4E8C" />
                <Text style={styles.supportText}>{issue.supportCount} citizens support</Text>
              </View>

              <Pressable onPress={() => openIssueModal(issue.id)} style={styles.issueCtaBtn}>
                {issue.status === 'In Progress' && (
                  <Ionicons name="camera-outline" size={14} color="#FFFFFF" />
                )}
                <Text style={styles.issueCtaText}>{ctaText}</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </View>
  );
}

function PublishTab({ feedItems, publishFeedItem, memberName }) {
  const [mode, setMode] = useState('announcement');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [photoUri, setPhotoUri] = useState(null);

  const handlePickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });
    if (!result.canceled && result.assets?.[0]?.uri) {
      setPhotoUri(result.assets[0].uri);
    }
  };

  const handlePublish = () => {
    if (!title.trim() || !description.trim()) return;
    publishFeedItem({
      mode,
      title,
      description,
      budgetOrMeta: budget,
      progress: mode === 'project' ? 25 : null,
      publisherName: memberName,
      imageUri: photoUri,
    });
    setTitle('');
    setDescription('');
    setBudget('');
    setPhotoUri(null);
  };

  return (
    <View style={styles.tabBody}>
      <View style={styles.segmentedTrack}>
        <Pressable
          onPress={() => {
            setMode('announcement');
            setPhotoUri(null);
          }}
          style={[styles.segmentBtn, mode === 'announcement' && styles.segmentBtnActive]}
        >
          <Text
            style={[
              styles.segmentBtnText,
              mode === 'announcement' && styles.segmentBtnTextActive,
            ]}
          >
            Announcement
          </Text>
        </Pressable>
        <Pressable
          onPress={() => {
            setMode('project');
            setPhotoUri(null);
          }}
          style={[styles.segmentBtn, mode === 'project' && styles.segmentBtnActive]}
        >
          <Text style={[styles.segmentBtnText, mode === 'project' && styles.segmentBtnTextActive]}>
            Development Project
          </Text>
        </Pressable>
      </View>

      <View style={styles.formCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.formTitle}>
            {mode === 'announcement'
              ? 'Post Official Ward Announcement'
              : 'Publish Development Project'}
          </Text>
          <View style={styles.authorityPill}>
            <Text style={styles.authorityPillText}>Ward 5 Feed</Text>
          </View>
        </View>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder={
            mode === 'announcement'
              ? 'e.g. Haritha Karma Sena Plastic Drive Schedule'
              : 'e.g. Anganwadi #14 Roof Renovation'
          }
          placeholderTextColor="#94A3B8"
          style={styles.input}
        />

        <TextInput
          value={description}
          onChangeText={setDescription}
          placeholder="Enter full announcement details, venue & date..."
          placeholderTextColor="#94A3B8"
          multiline
          numberOfLines={3}
          style={[styles.input, styles.textArea]}
        />

        {mode === 'project' && (
          <TextInput
            value={budget}
            onChangeText={setBudget}
            placeholder="Fund / Budget (e.g. Annual Plan Fund • ₹4.50 Lakhs)"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
        )}

        {/* Photo Upload Card (matches Default Image + Upload Photo / Site Photo design) */}
        <View style={styles.uploadBox}>
          <View style={styles.uploadPreviewRow}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.uploadThumb} />
            ) : (
              <View
                style={[
                  styles.uploadDefaultThumb,
                  mode === 'announcement'
                    ? styles.uploadDefaultAnnouncement
                    : styles.uploadDefaultProject,
                ]}
              >
                <Ionicons
                  name={mode === 'announcement' ? 'megaphone' : 'construct'}
                  size={20}
                  color={mode === 'announcement' ? '#FFFFFF' : '#0E5631'}
                />
              </View>
            )}
            <View style={styles.uploadMetaCol}>
              <Text style={styles.uploadMetaTitle}>
                {photoUri
                  ? mode === 'announcement'
                    ? 'Announcement Photo Selected'
                    : 'Site Photo Selected'
                  : mode === 'announcement'
                    ? 'Default Announcement Image'
                    : 'Default Project Image'}
              </Text>
              <Text style={styles.uploadMetaSub}>
                {photoUri
                  ? 'Ready to publish with your post'
                  : 'Used automatically if no photo is uploaded'}
              </Text>
            </View>
            {photoUri && (
              <Pressable onPress={() => setPhotoUri(null)} style={styles.uploadClearBtn}>
                <Ionicons name="close-circle" size={18} color="#64748B" />
              </Pressable>
            )}
          </View>

          <Pressable onPress={handlePickPhoto} style={styles.uploadPhotoBtn}>
            <Ionicons
              name={mode === 'announcement' ? 'cloud-upload-outline' : 'images-outline'}
              size={16}
              color="#FFFFFF"
            />
            <Text style={styles.uploadPhotoBtnText}>
              {mode === 'announcement' ? 'Upload Photo' : 'Upload Site Photo'}
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handlePublish}
          style={[
            styles.publishSubmitBtn,
            mode === 'announcement'
              ? styles.publishAnnouncementBtn
              : styles.publishProjectBtn,
          ]}
        >
          <Ionicons
            name={mode === 'announcement' ? 'paper-plane-outline' : 'construct-outline'}
            size={16}
            color="#FFFFFF"
          />
          <Text style={styles.publishSubmitText}>
            {mode === 'announcement'
              ? 'Publish & Share Announcement'
              : 'Publish & Share Development Project'}
          </Text>
        </Pressable>
      </View>

      {feedItems.map((item) => {
        const isProject = item.type === 'Development Project';
        return (
          <View
            key={item.id}
            style={[styles.feedCard, isProject && { borderColor: '#93C5FD' }]}
          >
            <View style={styles.issueTopRow}>
              <View style={isProject ? styles.projectBadge : styles.authorityPill}>
                <Text style={isProject ? styles.projectBadgeText : styles.authorityPillText}>
                  {item.badge}
                </Text>
              </View>
              {isProject && item.progress !== null ? (
                <Text style={styles.progressPct}>{item.progress}% Complete</Text>
              ) : (
                <Text style={styles.feedDate}>{item.date}</Text>
              )}
            </View>

            {item.imageUri ? (
              <Image
                source={{ uri: item.imageUri }}
                style={styles.feedItemImage}
                resizeMode="cover"
              />
            ) : null}

            <Text style={styles.issueTitle}>{item.title}</Text>
            <Text style={styles.feedDesc}>{item.description}</Text>

            {isProject && item.progress !== null && (
              <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${item.progress}%` }]} />
              </View>
            )}

            <Text style={styles.feedFooter}>{item.footer}</Text>
          </View>
        );
      })}
    </View>
  );
}

function VerifyTab({ wardLabel, verifications, decideVerification }) {
  const [tab, setTab] = useState('Pending');
  const counts = {
    Pending: verifications.filter((v) => v.status === 'Pending').length,
    Approved: verifications.filter((v) => v.status === 'Approved').length,
    Rejected: verifications.filter((v) => v.status === 'Rejected').length,
  };
  const visible = verifications.filter((v) => v.status === tab);

  return (
    <View style={styles.tabBody}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Non-Electoral Roll &amp; New Residents</Text>
        <View style={styles.amberBadge}>
          <Text style={styles.amberBadgeText}>{wardLabel}</Text>
        </View>
      </View>

      <View style={styles.segmentedTrack}>
        {['Pending', 'Approved', 'Rejected'].map((st) => (
          <Pressable
            key={st}
            onPress={() => setTab(st)}
            style={[styles.segmentBtn, tab === st && styles.segmentBtnActive]}
          >
            <Text style={[styles.segmentBtnText, tab === st && styles.segmentBtnTextActive]}>
              {st} ({counts[st]})
            </Text>
          </Pressable>
        ))}
      </View>

      {visible.map((item) => (
        <View key={item.id} style={styles.issueCard}>
          <View style={styles.verifyTop}>
            <View style={styles.verifyIdentity}>
              <View style={styles.initialsCircle}>
                <Text style={styles.initialsText}>{item.initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.issueTitle}>{item.name}</Text>
                <Text style={styles.verifyHouse}>{item.house}</Text>
                <Text style={styles.verifyTime}>
                  {item.phone} • {item.timestamp}
                </Text>
              </View>
            </View>

            <View
              style={[
                styles.amberBadge,
                item.status === 'Approved' && { backgroundColor: '#E8F7EE' },
                item.status === 'Rejected' && { backgroundColor: '#FFF1F2' },
              ]}
            >
              <Text
                style={[
                  styles.amberBadgeText,
                  item.status === 'Approved' && { color: '#0E5631' },
                  item.status === 'Rejected' && { color: '#BE123C' },
                ]}
              >
                {item.status}
              </Text>
            </View>
          </View>

          <View style={styles.proofBox}>
            <Text style={styles.proofText}>Proof: {item.proofType}</Text>
            <View style={styles.docIdPill}>
              <Text style={styles.docIdText}>{item.documentId}</Text>
            </View>
          </View>

          <Text style={styles.feedDesc}>{item.note}</Text>

          {item.status === 'Pending' && (
            <View style={styles.verifyActions}>
              <Pressable
                onPress={() => decideVerification(item.id, 'Rejected')}
                style={styles.rejectBtn}
              >
                <Text style={styles.rejectBtnText}>Reject</Text>
              </Pressable>
              <Pressable
                onPress={() => decideVerification(item.id, 'Approved')}
                style={styles.approveBtn}
              >
                <Text style={styles.approveBtnText}>Approve Citizen</Text>
              </Pressable>
            </View>
          )}
        </View>
      ))}
    </View>
  );
}

function ProfileTab({
  memberName,
  panchayatName,
  wardLabel,
  officialId,
  memberPhone,
  language,
  toggleLanguage,
  pushEnabled,
  togglePush,
  smsEnabled,
  toggleSms,
  logout,
}) {
  return (
    <View style={styles.tabBody}>
      <View style={styles.heroCard}>
        <View style={styles.sectionHeader}>
          <Text style={styles.profileTopCaption}>
            Official Elected Representative • {panchayatName}
          </Text>
          <View style={styles.heroRolePill}>
            <Text style={styles.heroRoleText}>{wardLabel}</Text>
          </View>
        </View>

        <View style={[styles.heroTop, { marginTop: 10 }]}>
          <View style={styles.profileSquareRing}>
            <MemberAvatar size={60} borderRadius={13} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.heroName}>{memberName}</Text>
            <Text style={styles.heroSub}>
              Member, {wardLabel} • Standing Committee (Welfare)
            </Text>
            <View style={styles.officialIdPill}>
              <Text style={styles.officialIdText}>OFFICIAL ID: {officialId}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Portal Language / ഭാഷ</Text>
            <Text style={styles.settingSub}>
              Current: {language === 'en' ? 'English' : 'മലയാളം'}
            </Text>
          </View>
          <Pressable onPress={toggleLanguage} style={styles.langBtn}>
            <Text style={styles.langBtnText}>English / മലയാളം</Text>
          </Pressable>
        </View>

        <View style={[styles.settingRow, styles.settingDivider]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Push Notifications Enabled</Text>
            <Text style={styles.settingSub}>
              Receive real-time alerts for new issues &amp; approvals
            </Text>
          </View>
          <Switch
            value={pushEnabled}
            onValueChange={togglePush}
            trackColor={{ false: '#CBD5E1', true: '#1E4E8C' }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={[styles.settingRow, styles.settingDivider]}>
          <View style={{ flex: 1 }}>
            <Text style={styles.settingTitle}>Instant SMS on Urgent Citizen Issues</Text>
            <Text style={styles.settingSub}>Notify {memberPhone} immediately</Text>
          </View>
          <Switch
            value={smsEnabled}
            onValueChange={toggleSms}
            trackColor={{ false: '#CBD5E1', true: '#1E4E8C' }}
            thumbColor="#FFFFFF"
          />
        </View>
      </View>

      <Pressable onPress={logout} style={styles.logoutBtn}>
        <Ionicons name="log-out-outline" size={18} color="#FFFFFF" />
        <Text style={styles.logoutBtnText}>Logout from Ward Portal</Text>
      </Pressable>
    </View>
  );
}

function IssueModal({ issue, onClose, onSave }) {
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

  const pickPhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.7,
    });
    if (!result.canceled && result.assets?.[0]) {
      setPhotoName(result.assets[0].fileName || 'site_proof.jpg');
    }
  };

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalSheet}>
          <View style={styles.sectionHeader}>
            <View style={styles.idBadge}>
              <Text style={styles.idBadgeText}>#{issue.id}</Text>
            </View>
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={22} color="#64748B" />
            </Pressable>
          </View>

          <Text style={styles.modalTitle}>{issue.title}</Text>
          <Text style={styles.feedDesc}>{issue.description}</Text>

          <Text style={styles.modalLabel}>Update Status</Text>
          <View style={styles.chipWrap}>
            {ISSUE_STATUS_OPTIONS.map((opt) => (
              <Pressable
                key={opt}
                onPress={() => setStatus(opt)}
                style={[styles.filterChip, status === opt && styles.filterChipActive]}
              >
                <Text
                  style={[styles.filterChipText, status === opt && styles.filterChipTextActive]}
                >
                  {opt}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.modalLabel}>Authority Note</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Enter action taken or resolution note..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />

          <Pressable onPress={pickPhoto} style={styles.photoPickerBtn}>
            <Ionicons name="camera-outline" size={16} color="#0F2942" />
            <Text style={styles.photoPickerText}>
              {photoName ? `Attached: ${photoName}` : 'Attach Site / Resolution Photo'}
            </Text>
          </Pressable>

          <View style={styles.verifyActions}>
            <Pressable onPress={onClose} style={styles.cancelBtn}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={() => onSave(issue.id, status, note, photoName)}
              style={styles.approveBtn}
            >
              <Text style={styles.approveBtnText}>Save Update</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function UsersModal({ visible, initialFilter, users, onClose }) {
  const [filter, setFilter] = useState(initialFilter);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter]);

  if (!visible) return null;

  const filtered = users.filter((u) => {
    const matchTab = filter === 'active' ? u.appActive : true;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q || u.name.toLowerCase().includes(q) || u.house.toLowerCase().includes(q);
    return matchTab && matchQuery;
  });

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={[styles.modalSheet, { maxHeight: '80%' }]}>
          <View style={styles.sectionHeader}>
            <Text style={styles.modalTitle}>Ward 5 Citizen Directory</Text>
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={22} color="#64748B" />
            </Pressable>
          </View>

          <View style={[styles.segmentedTrack, { marginVertical: 10 }]}>
            <Pressable
              onPress={() => setFilter('all')}
              style={[styles.segmentBtn, filter === 'all' && styles.segmentBtnActive]}
            >
              <Text style={[styles.segmentBtnText, filter === 'all' && styles.segmentBtnTextActive]}>
                All Users (1,240)
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setFilter('active')}
              style={[styles.segmentBtn, filter === 'active' && styles.segmentBtnActive]}
            >
              <Text
                style={[styles.segmentBtnText, filter === 'active' && styles.segmentBtnTextActive]}
              >
                MyWard App (842)
              </Text>
            </Pressable>
          </View>

          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search by name or house..."
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />

          <ScrollView style={{ marginTop: 8 }}>
            {filtered.map((u) => (
              <View key={u.id} style={styles.userDirRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionCardTitle}>{u.name}</Text>
                  <Text style={styles.actionCardMeta}>
                    {u.house} • {u.phone}
                  </Text>
                </View>
                <View
                  style={[
                    styles.authorityPill,
                    !u.appActive && { backgroundColor: '#F1F5F9' },
                  ]}
                >
                  <Text
                    style={[
                      styles.authorityPillText,
                      !u.appActive && { color: '#64748B' },
                    ]}
                  >
                    {u.appActive ? 'App Active' : 'Offline'}
                  </Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function AlertsModal({ visible, alerts, onClose, onSelectAlert }) {
  if (!visible) return null;

  return (
    <Modal visible animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalSheet}>
          <View style={styles.sectionHeader}>
            <Text style={styles.modalTitle}>Ward 5 Priority Alerts</Text>
            <Pressable onPress={onClose}>
              <Ionicons name="close" size={22} color="#64748B" />
            </Pressable>
          </View>

          <View style={{ gap: 10, marginTop: 10 }}>
            {alerts.map((a) => (
              <Pressable
                key={a.id}
                onPress={() => onSelectAlert(a.targetTab)}
                style={[styles.actionCard, a.unread && { borderColor: '#BFDBFE', backgroundColor: '#F4F7FB' }]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.actionCardTitle}>{a.title}</Text>
                  <Text style={styles.actionCardMeta}>{a.message}</Text>
                  <Text style={[styles.feedDate, { marginTop: 4 }]}>{a.time}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color="#64748B" />
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  shell: {
    flex: 1,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  headerLeft: {
    flex: 1,
    marginRight: 10,
  },
  headerTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
    letterSpacing: -0.3,
  },
  memberBadge: {
    backgroundColor: '#0F2942',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  memberBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  headerSubtitle: {
    fontSize: 12,
    fontWeight: '500',
    color: '#475569',
    marginTop: 2,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bellBtn: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    minWidth: 16,
    height: 16,
    borderRadius: 999,
    backgroundColor: '#E11D48',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  bellBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
  avatarRing: {
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#1E4E8C',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
  tabBody: {
    gap: 14,
  },
  heroCard: {
    backgroundColor: '#0F2942',
    borderRadius: 18,
    padding: 16,
    gap: 14,
    shadowColor: '#0F2942',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 4,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroAvatarRing: {
    borderRadius: 999,
    borderWidth: 2.5,
    borderColor: 'rgba(255,255,255,0.45)',
    padding: 1,
  },
  profileSquareRing: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.45)',
    padding: 1,
  },
  heroInfo: {
    flex: 1,
  },
  heroRolePill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  heroRoleText: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: '700',
  },
  heroName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 5,
  },
  heroSub: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  heroKpiRow: {
    flexDirection: 'row',
    gap: 10,
  },
  heroKpiBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.09)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    padding: 11,
  },
  heroKpiNum: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  heroKpiLabel: {
    color: '#CBD5E1',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  heroKpiBoxAmber: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1,
    borderColor: 'rgba(191,219,254,0.35)',
    borderRadius: 12,
    padding: 11,
  },
  heroKpiNumAmber: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  heroKpiLabelAmber: {
    color: '#DBEAFE',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCardWhite: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  statCardMint: {
    flex: 1,
    backgroundColor: '#F4F7FB',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DBEAFE',
    padding: 13,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  statCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '800',
    color: '#0F172A',
  },
  statIconSlate: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statIconWhite: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
    marginTop: 8,
  },
  statLink: {
    fontSize: 10,
    fontWeight: '700',
    color: '#1E4E8C',
    marginTop: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
    flexShrink: 1,
  },
  authorityPill: {
    backgroundColor: '#E8F0FA',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  authorityPillText: {
    color: '#0F2942',
    fontSize: 10,
    fontWeight: '700',
  },
  sectionActionLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E4E8C',
  },
  commandRow: {
    flexDirection: 'row',
    gap: 10,
  },
  commandTile: {
    flex: 1,
    minHeight: 104,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  commandIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  commandLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1E293B',
    textAlign: 'center',
    lineHeight: 14,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 13,
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 1,
  },
  actionCardBody: {
    flex: 1,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
  },
  idBadge: {
    backgroundColor: '#E8F0FA',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  idBadgeText: {
    color: '#0F2942',
    fontSize: 10,
    fontWeight: '800',
  },
  catBadge: {
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  catBadgeText: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '700',
  },
  statusPill: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  statusPillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  actionCardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 6,
  },
  actionCardMeta: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748B',
    marginTop: 3,
  },
  chevronCircle: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amberBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  amberBadgeText: {
    color: '#B45309',
    fontSize: 10,
    fontWeight: '700',
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  kpiCell: {
    width: '31.5%',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
  },
  kpiCellSelected: {
    borderWidth: 2,
    borderColor: '#0F2942',
  },
  kpiCellNum: {
    fontSize: 18,
    fontWeight: '800',
  },
  kpiCellLabel: {
    fontSize: 10,
    fontWeight: '700',
    marginTop: 3,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  filterChipActive: {
    backgroundColor: '#0F2942',
    borderColor: '#0F2942',
  },
  filterChipText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#475569',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  issueCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    gap: 8,
  },
  issueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  issueTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  issueMeta: {
    fontSize: 11,
    fontWeight: '500',
    color: '#64748B',
  },
  progressTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E2E8F0',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#1E4E8C',
  },
  issueBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  supportText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#475569',
  },
  issueCtaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: '#0F2942',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  issueCtaText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  segmentedTrack: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    padding: 4,
    gap: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
  },
  segmentBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#475569',
  },
  segmentBtnTextActive: {
    color: '#0F2942',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    gap: 10,
  },
  formTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 12.5,
    color: '#0F172A',
  },
  textArea: {
    minHeight: 76,
    textAlignVertical: 'top',
  },
  publishSubmitBtn: {
    backgroundColor: '#0F2942',
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  publishSubmitText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  feedCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    gap: 7,
  },
  projectBadge: {
    backgroundColor: '#0F2942',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  projectBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  progressPct: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1E4E8C',
  },
  feedDate: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#94A3B8',
  },
  feedDesc: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 17,
  },
  feedFooter: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 2,
  },
  verifyTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  verifyIdentity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  initialsCircle: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: '#0F2942',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  verifyHouse: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#475569',
  },
  verifyTime: {
    fontSize: 10.5,
    color: '#64748B',
  },
  proofBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  proofText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#1E293B',
  },
  docIdPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  docIdText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#0F2942',
  },
  verifyActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  rejectBtn: {
    flex: 1,
    backgroundColor: '#FFF1F2',
    borderWidth: 1,
    borderColor: '#FECDD3',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  rejectBtnText: {
    color: '#BE123C',
    fontSize: 12,
    fontWeight: '800',
  },
  approveBtn: {
    flex: 1,
    backgroundColor: '#0F2942',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  approveBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  profileTopCaption: {
    fontSize: 10,
    fontWeight: '700',
    color: '#DBEAFE',
    flex: 1,
  },
  officialIdPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 6,
  },
  officialIdText: {
    color: '#DBEAFE',
    fontSize: 10,
    fontWeight: '800',
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    gap: 12,
  },
  settingDivider: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  settingTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },
  settingSub: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 2,
  },
  langBtn: {
    backgroundColor: '#0F2942',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 10,
  },
  langBtnText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0F2942',
    borderRadius: 14,
    paddingVertical: 13,
  },
  logoutBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  bottomNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  navIconWrap: {
    position: 'relative',
  },
  navBadge: {
    position: 'absolute',
    top: -4,
    right: -8,
    minWidth: 15,
    height: 15,
    borderRadius: 999,
    backgroundColor: '#1E4E8C',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  navBadgeText: {
    color: '#FFFFFF',
    fontSize: 8.5,
    fontWeight: '800',
  },
  navLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#64748B',
  },
  navLabelActive: {
    color: '#0F2942',
    fontWeight: '700',
  },
  publishNavBtn: {
    flex: 1.1,
    minHeight: 46,
    backgroundColor: '#0F2942',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    paddingVertical: 6,
  },
  publishNavBtnActive: {
    backgroundColor: '#1E4E8C',
  },
  publishNavText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  toastWrapper: {
    position: 'absolute',
    bottom: 76,
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#0F172A',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },
  toastText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  modalSheet: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    gap: 10,
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  modalLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 4,
  },
  photoPickerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#1E4E8C',
    backgroundColor: '#F4F7FB',
    borderRadius: 12,
    padding: 11,
  },
  photoPickerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0F2942',
  },
  cancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  cancelBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
  },
  userDirRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 10,
  },
  uploadBox: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 12,
    backgroundColor: '#F8FAFC',
    gap: 10,
  },
  uploadPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  uploadThumb: {
    width: 64,
    height: 44,
    borderRadius: 8,
  },
  uploadDefaultThumb: {
    width: 64,
    height: 44,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadDefaultAnnouncement: {
    backgroundColor: '#0E5631',
  },
  uploadDefaultProject: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#BBF7D0',
  },
  uploadMetaCol: {
    flex: 1,
    gap: 2,
  },
  uploadMetaTitle: {
    fontSize: 12.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  uploadMetaSub: {
    fontSize: 11,
    color: '#64748B',
  },
  uploadClearBtn: {
    padding: 2,
  },
  uploadPhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#0F4C29',
    borderRadius: 10,
    paddingVertical: 10,
  },
  uploadPhotoBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },
  publishAnnouncementBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#16A34A',
  },
  publishProjectBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: '#0E5631',
  },
  feedItemImage: {
    width: '100%',
    height: 150,
    borderRadius: 12,
    marginVertical: 4,
  },
});
