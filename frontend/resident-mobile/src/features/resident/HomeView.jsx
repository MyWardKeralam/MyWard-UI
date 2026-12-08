import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ResidentAvatar } from '../../components/ward/ResidentAvatar';
import {
  ANNOUNCEMENT_TICKER_TEXT,
  RESIDENT_COLORS,
  RESIDENT_STATUS_META,
} from '../../data/residentDashboardData';

export function HomeView({
  t,
  language,
  userName,
  wardNumber,
  issues,
  onNavigateTab,
  onOpenIssue,
}) {
  const tickerX = useRef(new Animated.Value(0)).current;
  const tickerText = ANNOUNCEMENT_TICKER_TEXT[language] || ANNOUNCEMENT_TICKER_TEXT.en;

  useEffect(() => {
    tickerX.setValue(0);
    const loop = Animated.loop(
      Animated.timing(tickerX, {
        toValue: -480,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );
    loop.start();
    return () => loop.stop();
  }, [tickerX, tickerText]);

  const recentIssues = issues.slice(0, 3);

  return (
    <View style={styles.container}>
      {/* 1. Hero Welcome Card */}
      <View style={styles.heroCard}>
        <View style={styles.heroRow}>
          <View style={styles.heroAvatarWrap}>
            <ResidentAvatar size={60} />
          </View>
          <View style={styles.heroTextCol}>
            <Text style={styles.heroWelcome}>
              {t.welcomePrefix} {userName}
            </Text>
            <Text style={styles.heroWard}>
              {t.wardLabel} {wardNumber}
            </Text>
          </View>
        </View>
        <View style={styles.heroFooter}>
          <Pressable
            onPress={() => onNavigateTab('profile')}
            style={({ pressed }) => [
              styles.viewProfileBtn,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={styles.viewProfileText}>{t.viewProfile}</Text>
          </Pressable>
        </View>
      </View>

      {/* 2. Announcement Marquee Ticker */}
      <View style={styles.tickerWrap}>
        <View style={styles.tickerBadge}>
          <Ionicons name="megaphone" size={12} color="#B45309" />
          <Text style={styles.tickerBadgeText}>{t.wardBadge}</Text>
        </View>
        <View style={styles.tickerViewport}>
          <Animated.View
            style={[
              styles.tickerTrack,
              { transform: [{ translateX: tickerX }] },
            ]}
          >
            <Text style={styles.tickerText} numberOfLines={1}>
              {tickerText}
              {tickerText}
            </Text>
          </Animated.View>
        </View>
      </View>

      {/* 3. Quick Access Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t.quickAccess}</Text>
        <View style={styles.mintBadge}>
          <Text style={styles.mintBadgeText}>{t.wardServicesBadge}</Text>
        </View>
      </View>

      <View style={styles.quickGrid}>
        <Pressable
          onPress={() => onNavigateTab('file')}
          style={({ pressed }) => [
            styles.quickCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View
            style={[
              styles.quickIconBox,
              { backgroundColor: RESIDENT_COLORS.dangerRoseBg },
            ]}
          >
            <Ionicons
              name="megaphone-outline"
              size={22}
              color={RESIDENT_COLORS.dangerRose}
            />
          </View>
          <Text style={styles.quickLabel}>{t.qaFileComplaint}</Text>
        </Pressable>

        <Pressable
          onPress={() => onNavigateTab('issues')}
          style={({ pressed }) => [
            styles.quickCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View
            style={[
              styles.quickIconBox,
              { backgroundColor: RESIDENT_COLORS.mintTint },
            ]}
          >
            <Ionicons
              name="clipboard-outline"
              size={22}
              color={RESIDENT_COLORS.primary}
            />
          </View>
          <Text style={styles.quickLabel}>{t.qaViewComplaint}</Text>
        </Pressable>

        <Pressable
          onPress={() => onNavigateTab('feed')}
          style={({ pressed }) => [
            styles.quickCard,
            pressed && styles.cardPressed,
          ]}
        >
          <View
            style={[
              styles.quickIconBox,
              { backgroundColor: RESIDENT_COLORS.warningAmberBg },
            ]}
          >
            <Ionicons
              name="construct-outline"
              size={22}
              color={RESIDENT_COLORS.warningAmber}
            />
          </View>
          <Text style={styles.quickLabel}>{t.qaDevProjects}</Text>
        </Pressable>
      </View>

      {/* 4. Recent Complaints & Updates */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t.recentComplaints}</Text>
        <Pressable onPress={() => onNavigateTab('issues')}>
          <Text style={styles.viewAllLink}>{t.viewAll}</Text>
        </Pressable>
      </View>

      {recentIssues.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIconCircle}>
            <Ionicons
              name="clipboard-outline"
              size={26}
              color={RESIDENT_COLORS.primary}
            />
          </View>
          <Text style={styles.emptyTitle}>{t.emptyTitle}</Text>
          <Text style={styles.emptySubtitle}>{t.emptySubtitle}</Text>
          <Pressable
            onPress={() => onNavigateTab('file')}
            style={({ pressed }) => [
              styles.emptyCta,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={styles.emptyCtaText}>{t.fileComplaintCta}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.recentList}>
          {recentIssues.map((issue) => {
            const meta =
              RESIDENT_STATUS_META[issue.status] || RESIDENT_STATUS_META.Pending;
            return (
              <Pressable
                key={issue.id}
                onPress={() => onOpenIssue(issue.id)}
                style={({ pressed }) => [
                  styles.recentCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <View
                  style={[
                    styles.recentIconBox,
                    { backgroundColor: issue.iconBg },
                  ]}
                >
                  <Ionicons name={issue.icon} size={20} color={issue.iconColor} />
                </View>
                <View style={styles.recentContent}>
                  <Text style={styles.recentTitle} numberOfLines={1}>
                    {issue.shortTitle || issue.title}
                  </Text>
                  <Text style={styles.recentMeta} numberOfLines={1}>
                    #{issue.id} • {issue.date}
                  </Text>
                </View>
                <View
                  style={[
                    styles.statusPill,
                    { backgroundColor: meta.bg, borderColor: meta.border },
                  ]}
                >
                  <Text style={[styles.statusPillText, { color: meta.color }]}>
                    {issue.status}
                  </Text>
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
    gap: 16,
  },
  heroCard: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 22,
    padding: 18,
    shadowColor: '#0E5631',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroAvatarWrap: {
    borderRadius: 999,
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  heroTextCol: {
    flex: 1,
  },
  heroWelcome: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  heroWard: {
    color: '#BBF7D0',
    fontSize: 13.5,
    fontWeight: '600',
    marginTop: 2,
  },
  heroFooter: {
    marginTop: 14,
    alignItems: 'flex-end',
  },
  viewProfileBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  viewProfileText: {
    color: RESIDENT_COLORS.primaryDark,
    fontSize: 12.5,
    fontWeight: '700',
  },
  tickerWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: RESIDENT_COLORS.warningAmberBg,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.warningAmberBorder,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  tickerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tickerBadgeText: {
    color: '#B45309',
    fontSize: 10.5,
    fontWeight: '800',
  },
  tickerViewport: {
    flex: 1,
    overflow: 'hidden',
  },
  tickerTrack: {
    flexDirection: 'row',
  },
  tickerText: {
    color: '#92400E',
    fontSize: 12,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  mintBadge: {
    backgroundColor: RESIDENT_COLORS.mintTint,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  mintBadgeText: {
    color: RESIDENT_COLORS.primaryDark,
    fontSize: 11.5,
    fontWeight: '700',
  },
  viewAllLink: {
    color: RESIDENT_COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  quickCard: {
    flex: 1,
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 10,
  },
  quickIconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
    textAlign: 'center',
    lineHeight: 16,
  },
  recentList: {
    gap: 10,
  },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
  },
  recentIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentContent: {
    flex: 1,
    gap: 3,
  },
  recentTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
  },
  recentMeta: {
    fontSize: 11.5,
    color: RESIDENT_COLORS.textMuted,
    fontWeight: '600',
  },
  statusPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
  },
  statusPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  emptyCard: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 8,
  },
  emptyIconCircle: {
    width: 52,
    height: 52,
    borderRadius: 999,
    backgroundColor: RESIDENT_COLORS.mintTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  emptySubtitle: {
    fontSize: 12.5,
    color: RESIDENT_COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
  emptyCta: {
    marginTop: 6,
    backgroundColor: RESIDENT_COLORS.primary,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  emptyCtaText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
