import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  SolarProjectBanner,
  WaterProjectBanner,
} from '../../components/ward/CivicIllustrations';
import { RESIDENT_COLORS } from '../../data/residentDashboardData';

export function FeedView({
  t,
  feedItems,
  feedFilter,
  supportedFeedIds,
  onChangeFeedFilter,
  onToggleSupport,
}) {
  const filters = [
    { key: 'All Updates', label: t.feedAll },
    { key: 'Announcement', label: t.feedAnnouncement },
    { key: 'Projects', label: t.feedProjects },
    { key: 'Notices', label: t.feedNotices },
  ];

  const visibleItems =
    feedFilter === 'All Updates'
      ? feedItems
      : feedItems.filter((item) => item.type === feedFilter);

  return (
    <View style={styles.container}>
      {/* Filter Pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
      >
        {filters.map((f) => {
          const active = feedFilter === f.key;
          return (
            <Pressable
              key={f.key}
              onPress={() => onChangeFeedFilter(f.key)}
              style={[styles.filterPill, active && styles.filterPillActive]}
            >
              <Text
                style={[
                  styles.filterPillText,
                  active && styles.filterPillTextActive,
                ]}
              >
                {f.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {/* Feed Cards */}
      <View style={styles.list}>
        {visibleItems.map((item) => {
          const isSupported = supportedFeedIds.includes(item.id);
          return (
            <View key={item.id} style={styles.card}>
              {item.illustration && (
                <View style={styles.bannerWrap}>
                  {item.illustration === 'solar' ? (
                    <SolarProjectBanner />
                  ) : (
                    <WaterProjectBanner />
                  )}
                  <View style={styles.bannerPill}>
                    <Text style={styles.bannerPillText}>{item.badge}</Text>
                  </View>
                </View>
              )}

              <View style={styles.cardBody}>
                {!item.illustration && (
                  <View style={styles.inlineBadge}>
                    <Text style={styles.inlineBadgeText}>{item.badge}</Text>
                  </View>
                )}

                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardDesc}>{item.description}</Text>

                {item.progress !== null && (
                  <View style={styles.progressSection}>
                    <View style={styles.metaRow}>
                      <Text style={styles.budgetText}>{item.budget}</Text>
                      <Text
                        style={[
                          styles.progressPct,
                          { color: item.progressColor },
                        ]}
                      >
                        {item.progress}
                        {t.completeSuffix}
                      </Text>
                    </View>
                    <View style={styles.progressTrack}>
                      <View
                        style={[
                          styles.progressFill,
                          {
                            width: `${item.progress}%`,
                            backgroundColor: item.progressColor,
                          },
                        ]}
                      />
                    </View>
                  </View>
                )}

                <View style={styles.cardFooter}>
                  <Text style={styles.dateText}>{item.date}</Text>
                  <Pressable
                    onPress={() => onToggleSupport(item.id)}
                    style={[
                      styles.supportBtn,
                      isSupported && styles.supportBtnActive,
                    ]}
                  >
                    <Ionicons
                      name={isSupported ? 'thumbs-up' : 'thumbs-up-outline'}
                      size={14}
                      color={
                        isSupported
                          ? RESIDENT_COLORS.primaryDark
                          : RESIDENT_COLORS.textSecondary
                      }
                    />
                    <Text
                      style={[
                        styles.supportText,
                        isSupported && styles.supportTextActive,
                      ]}
                    >
                      {t.supportLabel} ({item.supports})
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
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
    gap: 14,
  },
  card: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
  },
  bannerWrap: {
    position: 'relative',
  },
  bannerPill: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  bannerPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  cardBody: {
    padding: 15,
    gap: 8,
  },
  inlineBadge: {
    alignSelf: 'flex-start',
    backgroundColor: RESIDENT_COLORS.warningAmberBg,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  inlineBadgeText: {
    color: RESIDENT_COLORS.warningAmber,
    fontSize: 11,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
    lineHeight: 21,
  },
  cardDesc: {
    fontSize: 13,
    color: RESIDENT_COLORS.textSecondary,
    lineHeight: 19,
  },
  progressSection: {
    marginTop: 4,
    gap: 6,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetText: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
  },
  progressPct: {
    fontSize: 12,
    fontWeight: '800',
  },
  progressTrack: {
    height: 7,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  dateText: {
    fontSize: 11.5,
    color: RESIDENT_COLORS.textMuted,
    fontWeight: '600',
  },
  supportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  supportBtnActive: {
    backgroundColor: RESIDENT_COLORS.mintTint,
    borderColor: RESIDENT_COLORS.mintBorder,
  },
  supportText: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  supportTextActive: {
    color: RESIDENT_COLORS.primaryDark,
  },
});
