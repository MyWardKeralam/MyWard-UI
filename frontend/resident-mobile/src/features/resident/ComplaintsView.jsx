import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  RESIDENT_COLORS,
  RESIDENT_STATUS_META,
} from '../../data/residentDashboardData';

export function ComplaintsView({
  t,
  issues,
  complaintScope,
  onChangeScope,
  statusFilter,
  onChangeStatusFilter,
  onOpenIssue,
}) {
  const scopedIssues =
    complaintScope === 'mine' ? issues.filter((i) => i.isMine) : issues;

  const totalCount = issues.length;
  const pendingCount = issues.filter((i) => i.status === 'Pending').length;
  const inProgressCount = issues.filter(
    (i) => i.status === 'In Progress'
  ).length;
  const resolvedCount = issues.filter((i) => i.status === 'Resolved').length;
  const resolvedPct =
    totalCount > 0 ? Math.round((resolvedCount / totalCount) * 100) : 0;

  const scopeCounts = {
    All: scopedIssues.length,
    Pending: scopedIssues.filter((i) => i.status === 'Pending').length,
    'In Progress': scopedIssues.filter((i) => i.status === 'In Progress').length,
    Resolved: scopedIssues.filter((i) => i.status === 'Resolved').length,
  };

  const filteredIssues =
    statusFilter === 'All'
      ? scopedIssues
      : scopedIssues.filter((i) => i.status === statusFilter);

  const filterChips = [
    { key: 'All', label: `${t.statAll === 'All Issues' ? 'All' : t.statAll} ${scopeCounts.All}` },
    { key: 'Pending', label: `${t.statPending} ${scopeCounts.Pending}` },
    {
      key: 'In Progress',
      label: `${t.statInProgress} ${scopeCounts['In Progress']}`,
    },
    { key: 'Resolved', label: `${t.statResolved} ${scopeCounts.Resolved}` },
  ];

  return (
    <View style={styles.container}>
      {/* Segmented Tabs */}
      <View style={styles.segmentedWrap}>
        <Pressable
          onPress={() => onChangeScope('mine')}
          style={[
            styles.segmentBtn,
            complaintScope === 'mine' && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              complaintScope === 'mine' && styles.segmentTextActive,
            ]}
          >
            {t.myComplaintsTab}
          </Text>
        </Pressable>
        <Pressable
          onPress={() => onChangeScope('all')}
          style={[
            styles.segmentBtn,
            complaintScope === 'all' && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              complaintScope === 'all' && styles.segmentTextActive,
            ]}
          >
            {t.allWardTab}
          </Text>
        </Pressable>
      </View>

      {/* Ward 5 Resolution Progress Card */}
      <View style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>{t.resolutionProgress}</Text>
          <View style={styles.resolvedBadge}>
            <Text style={styles.resolvedBadgeText}>
              {resolvedPct}
              {t.resolvedPercentSuffix}
            </Text>
          </View>
        </View>

        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${resolvedPct}%` }]} />
        </View>

        <View style={styles.statsRow}>
          <View style={[styles.statTile, { backgroundColor: '#F8FAFC' }]}>
            <Text style={[styles.statValue, { color: RESIDENT_COLORS.textPrimary }]}>
              {totalCount}
            </Text>
            <Text style={styles.statLabel}>{t.statAll}</Text>
          </View>
          <View
            style={[
              styles.statTile,
              { backgroundColor: RESIDENT_COLORS.warningAmberBg },
            ]}
          >
            <Text
              style={[styles.statValue, { color: RESIDENT_COLORS.warningAmber }]}
            >
              {pendingCount}
            </Text>
            <Text style={styles.statLabel}>{t.statPending}</Text>
          </View>
          <View
            style={[
              styles.statTile,
              { backgroundColor: RESIDENT_COLORS.infoBlueBg },
            ]}
          >
            <Text
              style={[styles.statValue, { color: RESIDENT_COLORS.infoBlue }]}
            >
              {inProgressCount}
            </Text>
            <Text style={styles.statLabel}>{t.statInProgress}</Text>
          </View>
          <View
            style={[
              styles.statTile,
              { backgroundColor: RESIDENT_COLORS.mintTint },
            ]}
          >
            <Text style={[styles.statValue, { color: RESIDENT_COLORS.primary }]}>
              {resolvedCount}
            </Text>
            <Text style={styles.statLabel}>{t.statResolved}</Text>
          </View>
        </View>
      </View>

      {/* Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {filterChips.map((chip) => {
          const active = statusFilter === chip.key;
          return (
            <Pressable
              key={chip.key}
              onPress={() => onChangeStatusFilter(chip.key)}
              style={[styles.filterPill, active && styles.filterPillActive]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  active && styles.filterPillTextActive,
                ]}
              >
                {chip.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Complaint Cards */}
      {filteredIssues.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyBoxText}>{t.noMatchingIssues}</Text>
        </View>
      ) : (
        <View style={styles.list}>
          {filteredIssues.map((issue) => {
            const meta =
              RESIDENT_STATUS_META[issue.status] || RESIDENT_STATUS_META.Pending;
            return (
              <Pressable
                key={issue.id}
                onPress={() => onOpenIssue(issue.id)}
                style={({ pressed }) => [
                  styles.issueCard,
                  pressed && { opacity: 0.94 },
                ]}
              >
                <View style={styles.issueTopRow}>
                  <Text style={styles.issueId}>#{issue.id}</Text>
                  <View
                    style={[
                      styles.statusPill,
                      { backgroundColor: meta.bg, borderColor: meta.border },
                    ]}
                  >
                    <Text style={[styles.statusText, { color: meta.color }]}>
                      {issue.status}
                    </Text>
                  </View>
                </View>

                <Text style={styles.issueTitle}>{issue.title}</Text>

                <View style={styles.locationRow}>
                  <Ionicons
                    name="location-outline"
                    size={14}
                    color={RESIDENT_COLORS.textMuted}
                  />
                  <Text style={styles.locationText}>{issue.location}</Text>
                </View>

                <View style={styles.issueFooter}>
                  <Text style={styles.issueDate}>{issue.date}</Text>
                  <Text style={styles.trackLink}>{t.trackProgress}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  segmentedWrap: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    borderRadius: 14,
    padding: 4,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 11,
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  segmentTextActive: {
    color: RESIDENT_COLORS.textPrimary,
  },
  progressCard: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  resolvedBadge: {
    backgroundColor: RESIDENT_COLORS.mintTint,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  resolvedBadgeText: {
    color: RESIDENT_COLORS.primaryDark,
    fontSize: 11.5,
    fontWeight: '800',
  },
  progressTrack: {
    height: 8,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: RESIDENT_COLORS.primary,
    borderRadius: 999,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  statTile: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 4,
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 10.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
    textAlign: 'center',
  },
  filterRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterPill: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
  },
  filterPillActive: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderColor: RESIDENT_COLORS.primaryDark,
  },
  filterPillText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  filterPillTextActive: {
    color: '#FFFFFF',
  },
  list: {
    gap: 12,
  },
  issueCard: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 8,
  },
  issueTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  issueId: {
    fontSize: 12,
    fontWeight: '800',
    color: RESIDENT_COLORS.primary,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  issueTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
    lineHeight: 20,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locationText: {
    fontSize: 12,
    color: RESIDENT_COLORS.textSecondary,
    fontWeight: '600',
  },
  issueFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  issueDate: {
    fontSize: 11.5,
    color: RESIDENT_COLORS.textMuted,
    fontWeight: '600',
  },
  trackLink: {
    fontSize: 12.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.primary,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
  },
  emptyBoxText: {
    fontSize: 13,
    color: RESIDENT_COLORS.textSecondary,
    fontWeight: '600',
  },
});
