import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageToggle } from '../../components/common/LanguageToggle';
import { MyWardLogo } from '../../components/common/MyWardLogo';
import { TRANSLATIONS } from '../../i18n/translations';
import { useLanguageStore } from '../../store/useLanguageStore';
import { AUTHORITY_COLORS, COLORS } from '../../theme/colors';

export function HomePage({ navigation }) {
  const language = useLanguageStore((s) => s.language);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const [role, setRole] = useState('resident');

  const isAuthority = role === 'authority';
  const activeColors = isAuthority ? AUTHORITY_COLORS : COLORS;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: activeColors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top bar with English / Malayalam toggle */}
        <View style={styles.topBar}>
          <LanguageToggle palette={activeColors} />
        </View>

        {/* Hero Card: MyWard Name & Logo */}
        <View
          style={[
            styles.heroCard,
            {
              borderColor: activeColors.border,
              shadowColor: activeColors.primaryDark,
            },
          ]}
        >
          <MyWardLogo size="large" palette={activeColors} />
          <Text style={[styles.tagline, { color: activeColors.primary }]}>{t.tagline}</Text>
          <Text style={[styles.subtitle, { color: activeColors.textSecondary }]}>{t.subtitle}</Text>
        </View>

        {/* Resident / Authority Switcher */}
        <View
          style={[
            styles.roleSwitcher,
            {
              backgroundColor: activeColors.primarySoft,
              borderColor: activeColors.border,
            },
          ]}
        >
          <Pressable
            onPress={() => setRole('resident')}
            style={[
              styles.roleTab,
              !isAuthority && { backgroundColor: activeColors.primary },
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: !isAuthority }}
          >
            <Ionicons
              name="people-outline"
              size={18}
              color={!isAuthority ? activeColors.white : activeColors.primaryDark}
            />
            <Text
              style={[
                styles.roleTabText,
                { color: activeColors.primaryDark },
                !isAuthority && styles.roleTabTextActive,
              ]}
            >
              {t.homeRoleResident}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setRole('authority')}
            style={[
              styles.roleTab,
              isAuthority && { backgroundColor: activeColors.primary },
            ]}
            accessibilityRole="tab"
            accessibilityState={{ selected: isAuthority }}
          >
            <Ionicons
              name="business-outline"
              size={18}
              color={isAuthority ? activeColors.white : activeColors.primaryDark}
            />
            <Text
              style={[
                styles.roleTabText,
                { color: activeColors.primaryDark },
                isAuthority && styles.roleTabTextActive,
              ]}
            >
              {t.homeRoleAuthority}
            </Text>
          </Pressable>
        </View>

        {/* Role-specific Highlights */}
        {isAuthority ? (
          <View style={styles.featuresContainer}>
            <View style={[styles.featureCard, { borderColor: activeColors.border }]}>
              <View style={[styles.featureIconBox, { backgroundColor: activeColors.primarySoft }]}>
                <Ionicons name="shield-checkmark" size={22} color={activeColors.primary} />
              </View>
              <View style={styles.featureTextBox}>
                <Text style={styles.featureTitle}>{t.homeAuthorityBadge}</Text>
                <Text style={styles.featureDesc}>{t.homeAuthorityDesc}</Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.featuresContainer}>
            <View style={styles.featureCard}>
              <View style={styles.featureIconBox}>
                <Ionicons name="shield-checkmark" size={22} color={COLORS.primary} />
              </View>
              <View style={styles.featureTextBox}>
                <Text style={styles.featureTitle}>{t.homeFeature1Title}</Text>
                <Text style={styles.featureDesc}>{t.homeFeature1Desc}</Text>
              </View>
            </View>

            <View style={styles.featureCard}>
              <View style={styles.featureIconBox}>
                <Ionicons name="language" size={22} color={COLORS.primary} />
              </View>
              <View style={styles.featureTextBox}>
                <Text style={styles.featureTitle}>{t.homeFeature2Title}</Text>
                <Text style={styles.featureDesc}>{t.homeFeature2Desc}</Text>
              </View>
            </View>
          </View>
        )}

        {/* Action Buttons */}
        {isAuthority ? (
          <View style={styles.actionsContainer}>
            <Pressable
              onPress={() => navigation.navigate('AuthorityLogin')}
              style={({ pressed }) => [
                styles.primaryBtn,
                {
                  backgroundColor: activeColors.primary,
                  shadowColor: activeColors.primaryDark,
                },
                pressed && { backgroundColor: activeColors.primaryDark },
              ]}
              accessibilityRole="button"
            >
              <Ionicons name="log-in-outline" size={20} color={activeColors.white} />
              <Text style={styles.primaryBtnText}>{t.homeAuthorityLoginBtn}</Text>
            </Pressable>

            <Pressable
              onPress={() => navigation.navigate('AuthorityRegister')}
              style={({ pressed }) => [
                styles.secondaryBtn,
                { borderColor: activeColors.primary },
                pressed && { backgroundColor: activeColors.primaryTint },
              ]}
              accessibilityRole="button"
            >
              <Ionicons
                name="person-add-outline"
                size={20}
                color={activeColors.primary}
              />
              <Text style={[styles.secondaryBtnText, { color: activeColors.primary }]}>
                {t.homeAuthorityRegisterBtn}
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.actionsContainer}>
            <Pressable
              onPress={() => navigation.navigate('Login')}
              style={({ pressed }) => [
                styles.primaryBtn,
                pressed && styles.primaryBtnPressed,
              ]}
              accessibilityRole="button"
            >
              <Ionicons name="log-in-outline" size={20} color={COLORS.white} />
              <Text style={styles.primaryBtnText}>{t.homeLoginBtn}</Text>
            </Pressable>

            <Pressable
              onPress={() => navigation.navigate('Register')}
              style={({ pressed }) => [
                styles.secondaryBtn,
                pressed && styles.secondaryBtnPressed,
              ]}
              accessibilityRole="button"
            >
              <Ionicons name="person-add-outline" size={20} color={COLORS.primary} />
              <Text style={styles.secondaryBtnText}>{t.homeRegisterBtn}</Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 32,
    justifyContent: 'space-between',
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 20,
  },
  heroCard: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingVertical: 28,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 18,
    elevation: 3,
    marginBottom: 16,
  },
  tagline: {
    marginTop: 14,
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  roleSwitcher: {
    flexDirection: 'row',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 14,
    padding: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
    gap: 4,
  },
  roleTab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 11,
    borderRadius: 11,
  },
  roleTabActive: {
    backgroundColor: COLORS.primary,
  },
  roleTabText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  roleTabTextActive: {
    color: COLORS.white,
  },
  featuresContainer: {
    gap: 12,
    marginBottom: 24,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 12,
  },
  featureIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureTextBox: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textSecondary,
  },
  actionsContainer: {
    gap: 12,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 14,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: COLORS.white,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  secondaryBtnPressed: {
    backgroundColor: COLORS.primaryTint,
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.primary,
  },
});
