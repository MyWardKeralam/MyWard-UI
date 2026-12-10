import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MemberAvatar } from '../../components/ward/MemberAvatar';
import {
  ANNOUNCEMENT_TICKER_TEXT,
  RESIDENT_COLORS,
  WARD_MEMBER_DETAILS,
} from '../../data/residentDashboardData';

export function HomeView({
  t,
  language,
  wardNumber,
  wardMember = WARD_MEMBER_DETAILS,
  feedItems = [],
  onNavigateTab,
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

  const announcementsAndNotices = feedItems
    .filter((item) => item.type === 'Announcement' || item.type === 'Notices')
    .slice(0, 3);

  const memberRole =
    language === 'ml' ? wardMember.roleMl : wardMember.roleEn;

  return (
    <View style={styles.container}>
      {/* 1. Hero Card: Details of Ward Member */}
      <View style={styles.heroCard}>
        <View style={styles.heroTopLabelRow}>
          <Text style={styles.heroRoleLabel}>{t.wardMemberCardLabel}</Text>
          <View style={styles.heroWardPill}>
            <Text style={styles.heroWardPillText}>
              {t.wardLabel} {wardNumber}
            </Text>
          </View>
        </View>

        <View style={styles.heroRow}>
          <View style={styles.heroAvatarWrap}>
            <MemberAvatar size={60} accent="green" />
          </View>
          <View style={styles.heroTextCol}>
            <Text style={styles.heroWelcome}>{wardMember.name}</Text>
            <Text style={styles.heroWard}>
              {memberRole} • {wardMember.panchayatName}
            </Text>
            <View style={styles.heroPhoneRow}>
              <Ionicons name="call-outline" size={12} color="#BBF7D0" />
              <Text style={styles.heroPhoneText}>{wardMember.phone}</Text>
            </View>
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
            <Text style={styles.viewProfileText}>{t.viewMemberDetails}</Text>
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

      {/* 4. Announcement & Notice Banner */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{t.announcementsNoticesTitle}</Text>
        <Pressable onPress={() => onNavigateTab('feed')}>
          <Text style={styles.viewAllLink}>{t.viewAll}</Text>
        </Pressable>
      </View>

      {announcementsAndNotices.length === 0 ? (
        <View style={styles.emptyCard}>
          <View style={styles.emptyIconCircle}>
            <Ionicons
              name="megaphone-outline"
              size={26}
              color={RESIDENT_COLORS.primary}
            />
          </View>
          <Text style={styles.emptySubtitle}>{t.announcementBannerEmpty}</Text>
        </View>
      ) : (
        <View style={styles.bannerList}>
          {announcementsAndNotices.map((item) => {
            const isNotice = item.type === 'Notices';
            return (
              <Pressable
                key={item.id}
                onPress={() => onNavigateTab('feed')}
                style={({ pressed }) => [
                  styles.bannerCard,
                  isNotice ? styles.noticeBannerCard : styles.announcementBannerCard,
                  pressed && styles.cardPressed,
                ]}
              >
                <View style={styles.bannerTopRow}>
                  <View
                    style={[
                      styles.bannerBadge,
                      isNotice ? styles.noticeBadge : styles.announcementBadge,
                    ]}
                  >
                    <Ionicons
                      name={isNotice ? 'notifications-outline' : 'megaphone-outline'}
                      size={12}
                      color={isNotice ? RESIDENT_COLORS.indigo : '#B45309'}
                    />
                    <Text
                      style={[
                        styles.bannerBadgeText,
                        { color: isNotice ? RESIDENT_COLORS.indigo : '#B45309' },
                      ]}
                    >
                      {item.badge}
                    </Text>
                  </View>
                  <Text style={styles.bannerDate}>{item.date}</Text>
                </View>

                {item.imageUri ? (
                  <Image
                    source={{ uri: item.imageUri }}
                    style={styles.bannerImage}
                    resizeMode="cover"
                  />
                ) : null}

                <Text style={styles.bannerTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.bannerDesc} numberOfLines={2}>
                  {item.description}
                </Text>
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
    gap: 10,
    shadowColor: '#0E5631',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  heroTopLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroRoleLabel: {
    color: '#BBF7D0',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.7,
  },
  heroWardPill: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  heroWardPillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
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
    gap: 2,
  },
  heroWelcome: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  heroWard: {
    color: '#DCFCE7',
    fontSize: 12.5,
    fontWeight: '600',
  },
  heroPhoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 2,
  },
  heroPhoneText: {
    color: '#BBF7D0',
    fontSize: 12,
    fontWeight: '700',
  },
  heroFooter: {
    marginTop: 4,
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
  bannerList: {
    gap: 10,
  },
  bannerCard: {
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    gap: 8,
  },
  announcementBannerCard: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FDE68A',
  },
  noticeBannerCard: {
    backgroundColor: '#EEF2FF',
    borderColor: '#C7D2FE',
  },
  bannerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  bannerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  announcementBadge: {
    backgroundColor: '#FEF3C7',
  },
  noticeBadge: {
    backgroundColor: '#E0E7FF',
  },
  bannerBadgeText: {
    fontSize: 11,
    fontWeight: '800',
  },
  bannerDate: {
    fontSize: 11,
    fontWeight: '600',
    color: RESIDENT_COLORS.textSecondary,
  },
  bannerImage: {
    width: '100%',
    height: 130,
    borderRadius: 12,
  },
  bannerTitle: {
    fontSize: 14.5,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
    lineHeight: 20,
  },
  bannerDesc: {
    fontSize: 12.5,
    color: RESIDENT_COLORS.textSecondary,
    lineHeight: 18,
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.99 }],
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
  emptySubtitle: {
    fontSize: 12.5,
    color: RESIDENT_COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});
