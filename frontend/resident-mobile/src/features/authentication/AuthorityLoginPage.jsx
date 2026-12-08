import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LanguageToggle } from '../../components/common/LanguageToggle';
import { MyWardLogo } from '../../components/common/MyWardLogo';
import { TRANSLATIONS } from '../../i18n/translations';
import { lookupAuthority } from '../../services/authService';
import { useAuthStore } from '../../store/useAuthStore';
import { useLanguageStore } from '../../store/useLanguageStore';
import { AUTHORITY_COLORS as COLORS } from '../../theme/colors';

export function AuthorityLoginPage({ navigation }) {
  const language = useLanguageStore((s) => s.language);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;
  const setSession = useAuthStore((s) => s.setSession);

  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [wardReservationCode, setWardReservationCode] = useState('');
  const [staySignedIn, setStaySignedIn] = useState(false);

  const [verifiedRecord, setVerifiedRecord] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const clearVerifiedIfEdited = () => {
    if (verifiedRecord) {
      setVerifiedRecord(null);
    }
  };

  const handleVerify = async () => {
    setError('');
    if (!name.trim() || !phoneNumber.trim() || !wardReservationCode.trim()) {
      setVerifiedRecord(null);
      setError(t.errAuthorityFieldsRequired);
      return;
    }

    setVerifying(true);
    try {
      const res = await lookupAuthority({
        name,
        phoneNumber,
        wardReservationCode,
      });

      if (!res.found || !res.record) {
        setVerifiedRecord(null);
        setError(t.errAuthorityNotFound);
        return;
      }

      setVerifiedRecord(res.record);
      setName(res.record.name);
      setPhoneNumber(res.record.phoneNumber);
      setWardReservationCode(res.record.wardReservationCode);
    } finally {
      setVerifying(false);
    }
  };

  const handleLogin = async () => {
    setError('');
    if (!verifiedRecord) {
      setError(t.errAuthorityVerifyFirst);
      return;
    }

    setSubmitting(true);
    try {
      await setSession({
        user: verifiedRecord,
        token: `mock-authority-jwt-${verifiedRecord.id}`,
        staySignedIn,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
              accessibilityRole="button"
              accessibilityLabel={t.backToHome}
            >
              <Ionicons name="arrow-back" size={22} color={COLORS.primaryDark} />
            </Pressable>
            <LanguageToggle compact palette={COLORS} />
          </View>

          <View style={styles.logoSection}>
            <MyWardLogo size="small" palette={COLORS} />
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>{t.authorityLoginTitle}</Text>
            <Text style={styles.subtitle}>{t.authorityLoginSubtitle}</Text>

            {error ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle" size={18} color={COLORS.error} />
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            {/* Name */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.nameLabel}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="person-outline"
                  size={18}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={name}
                  onChangeText={(val) => {
                    setName(val);
                    clearVerifiedIfEdited();
                  }}
                  placeholder={t.namePlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="characters"
                  style={styles.input}
                />
              </View>
            </View>

            {/* Phone Number */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.authorityPhoneLabel}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="call-outline"
                  size={18}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={phoneNumber}
                  onChangeText={(val) => {
                    setPhoneNumber(val);
                    clearVerifiedIfEdited();
                  }}
                  placeholder={t.authorityPhonePlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="phone-pad"
                  style={styles.input}
                />
              </View>
            </View>

            {/* Ward Reservation / Code */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.authorityWardCodeLabel}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="ribbon-outline"
                  size={18}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={wardReservationCode}
                  onChangeText={(val) => {
                    setWardReservationCode(val.toUpperCase());
                    clearVerifiedIfEdited();
                  }}
                  placeholder={t.authorityWardCodePlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="characters"
                  autoCorrect={false}
                  style={styles.input}
                />
              </View>

              <Pressable
                onPress={handleVerify}
                disabled={verifying}
                style={({ pressed }) => [
                  styles.verifyBtn,
                  pressed && styles.verifyBtnPressed,
                ]}
              >
                {verifying ? (
                  <ActivityIndicator size="small" color={COLORS.primary} />
                ) : (
                  <>
                    <Ionicons
                      name="shield-checkmark-outline"
                      size={17}
                      color={COLORS.primary}
                    />
                    <Text style={styles.verifyBtnText}>{t.authorityVerifyBtn}</Text>
                  </>
                )}
              </Pressable>

              {verifiedRecord ? (
                <View style={styles.verifiedPill}>
                  <Ionicons name="checkmark-circle" size={15} color={COLORS.primary} />
                  <Text style={styles.verifiedPillText}>{t.authorityVerifiedBadge}</Text>
                </View>
              ) : (
                <Text style={styles.hintText}>{t.authorityAutofillHint}</Text>
              )}
            </View>

            {/* Autofilled Official Details */}
            <View style={styles.autofillSection}>
              <View style={styles.fieldGroup}>
                <Text style={styles.label}>{t.panchayatNameLabel}</Text>
                <TextInput
                  value={verifiedRecord?.panchayatName || ''}
                  editable={false}
                  placeholder="—"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.readonlyInput}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>{t.wardNumberNameLabel}</Text>
                <TextInput
                  value={verifiedRecord?.wardNumberName || ''}
                  editable={false}
                  placeholder="—"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.readonlyInput}
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.label}>{t.districtLabel}</Text>
                <TextInput
                  value={verifiedRecord?.district || ''}
                  editable={false}
                  placeholder="—"
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.readonlyInput}
                />
              </View>

              <View style={styles.lastFieldGroup}>
                <Text style={styles.label}>{t.officeAddressLabel}</Text>
                <TextInput
                  value={verifiedRecord?.officeAddress || ''}
                  editable={false}
                  multiline
                  placeholder="—"
                  placeholderTextColor={COLORS.textMuted}
                  style={[styles.readonlyInput, styles.multilineReadonly]}
                />
              </View>
            </View>

            {/* Stay Signed in (checkbox) */}
            <Pressable
              onPress={() => setStaySignedIn((prev) => !prev)}
              style={styles.checkboxRow}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: staySignedIn }}
            >
              <View
                style={[
                  styles.checkboxBox,
                  staySignedIn && styles.checkboxBoxChecked,
                ]}
              >
                {staySignedIn ? (
                  <Ionicons name="checkmark" size={14} color={COLORS.white} />
                ) : null}
              </View>
              <Text style={styles.checkboxLabel}>{t.staySignedIn}</Text>
            </Pressable>

            {/* Login Button */}
            <Pressable
              onPress={handleLogin}
              disabled={submitting}
              style={({ pressed }) => [
                styles.submitBtn,
                pressed && styles.submitBtnPressed,
                submitting && styles.submitBtnDisabled,
              ]}
              accessibilityRole="button"
            >
              {submitting ? (
                <ActivityIndicator color={COLORS.white} />
              ) : (
                <Text style={styles.submitBtnText}>{t.loginButton}</Text>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 36,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.07,
    shadowRadius: 16,
    elevation: 3,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.textPrimary,
  },
  subtitle: {
    fontSize: 13.5,
    color: COLORS.textSecondary,
    marginTop: 4,
    marginBottom: 18,
    lineHeight: 19,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.errorBorder,
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.error,
    fontWeight: '500',
  },
  fieldGroup: {
    marginBottom: 14,
  },
  lastFieldGroup: {
    marginBottom: 0,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryTint,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textPrimary,
  },
  verifyBtn: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    borderRadius: 12,
    paddingVertical: 11,
  },
  verifyBtnPressed: {
    backgroundColor: COLORS.primaryTint,
  },
  verifyBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.primarySoft,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    marginTop: 10,
  },
  verifiedPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  hintText: {
    fontSize: 11.5,
    color: COLORS.textMuted,
    marginTop: 6,
    lineHeight: 16,
  },
  autofillSection: {
    backgroundColor: COLORS.background,
    borderRadius: 14,
    padding: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 16,
  },
  readonlyInput: {
    backgroundColor: COLORS.surfaceMuted,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.textPrimary,
    fontWeight: '600',
  },
  multilineReadonly: {
    minHeight: 62,
    textAlignVertical: 'top',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxBoxChecked: {
    backgroundColor: COLORS.primary,
  },
  checkboxLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  submitBtn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  submitBtnDisabled: {
    opacity: 0.7,
  },
  submitBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
});
