import React, { useState } from 'react';
import {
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
import { useLanguageStore } from '../../store/useLanguageStore';
import { COLORS } from '../../theme/colors';
import { isValidAadhaar, isValidPhoneNumber } from '../../utils/validation';

export function NoVoterIdRegisterPage({ navigation }) {
  const language = useLanguageStore((s) => s.language);
  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  const [name, setName] = useState('');
  const [aadhaar, setAadhaar] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [wardNumber, setWardNumber] = useState('');
  const [photoAttached, setPhotoAttached] = useState(false);

  const [neighbourContact, setNeighbourContact] = useState('');
  // 'not_sent' | 'pending' | 'approved'
  const [neighbourStatus, setNeighbourStatus] = useState('not_sent');

  const [error, setError] = useState('');
  const [submittedRequest, setSubmittedRequest] = useState(null);

  const handleSendNeighbourRequest = () => {
    setError('');
    if (!neighbourContact.trim()) {
      setError(t.errNeighbourInputRequired);
      return;
    }
    setNeighbourStatus('pending');
  };

  const handleSubmitToAuthority = () => {
    setError('');

    if (!name.trim()) {
      setError(t.errNameRequired);
      return;
    }
    if (!isValidAadhaar(aadhaar)) {
      setError(t.errAadhaarInvalid);
      return;
    }
    if (!isValidPhoneNumber(phone)) {
      setError(t.errPhoneInvalid);
      return;
    }
    if (!address.trim()) {
      setError(t.errAddressRequired);
      return;
    }
    if (!wardNumber.trim() || !/^\d+$/.test(wardNumber.trim())) {
      setError(t.errWardNumberRequired);
      return;
    }
    if (!photoAttached) {
      setError(t.errPhotoRequired);
      return;
    }
    if (neighbourStatus !== 'approved') {
      setError(t.errNeighbourApprovalRequired);
      return;
    }

    setSubmittedRequest({
      requestId: `REQ-W${wardNumber.trim().padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: name.trim(),
      aadhaar: aadhaar.replace(/\s+/g, ''),
      phone: phone.replace(/\D/g, ''),
      address: address.trim(),
      wardNumber: wardNumber.trim().padStart(2, '0'),
      neighbourContact: neighbourContact.trim(),
      neighbourApproved: true,
    });
  };

  if (submittedRequest) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <MyWardLogo size="small" />
            <LanguageToggle compact />
          </View>

          <View style={styles.card}>
            <View style={styles.successIconWrap}>
              <Ionicons name="checkmark-circle" size={48} color={COLORS.primary} />
            </View>
            <Text style={[styles.title, styles.centerText]}>
              {t.applicationSubmittedTitle}
            </Text>
            <Text style={[styles.subtitle, styles.centerText]}>
              {t.applicationSubmittedDesc}
            </Text>

            <View style={styles.summaryBox}>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t.applicationIdLabel}</Text>
                <Text style={styles.summaryValue}>{submittedRequest.requestId}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t.nameLabel}</Text>
                <Text style={styles.summaryValue}>{submittedRequest.name}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t.wardNumberOnlyLabel}</Text>
                <Text style={styles.summaryValue}>
                  {t.wardBadgePrefix} {submittedRequest.wardNumber}
                </Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{t.phoneLabel}</Text>
                <Text style={styles.summaryValue}>{submittedRequest.phone}</Text>
              </View>
              <View style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>
                  {t.neighbourVerificationBadgeLabel}
                </Text>
                <View style={styles.approvedBadge}>
                  <Ionicons name="checkmark-circle" size={14} color={COLORS.primary} />
                  <Text style={styles.approvedBadgeText}>
                    {t.neighbourStatusApproved}
                  </Text>
                </View>
              </View>
            </View>

            <Pressable
              onPress={() => navigation.navigate('Home')}
              style={({ pressed }) => [
                styles.submitBtn,
                pressed && styles.submitBtnPressed,
              ]}
            >
              <Text style={styles.submitBtnText}>{t.backToLoginBtn}</Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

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
            <LanguageToggle compact />
          </View>

          <View style={styles.logoSection}>
            <MyWardLogo size="small" />
          </View>

          <View style={styles.card}>
            <Text style={styles.title}>{t.noVoterTitle}</Text>
            <Text style={styles.subtitle}>{t.noVoterSubtitle}</Text>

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
                  onChangeText={setName}
                  placeholder={t.namePlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  style={styles.input}
                />
              </View>
            </View>

            {/* Aadhaar Number */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.aadhaarLabel}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="card-outline"
                  size={18}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={aadhaar}
                  onChangeText={setAadhaar}
                  placeholder={t.aadhaarPlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  keyboardType="number-pad"
                  maxLength={14}
                  style={styles.input}
                />
              </View>
            </View>

            {/* Phone & Ward Number */}
            <View style={styles.twoColRow}>
              <View style={[styles.fieldGroup, styles.phoneCol]}>
                <Text style={styles.label}>{t.phoneLabel}</Text>
                <View style={styles.inputWrapper}>
                  <Ionicons
                    name="call-outline"
                    size={18}
                    color={COLORS.textMuted}
                    style={styles.inputIcon}
                  />
                  <TextInput
                    value={phone}
                    onChangeText={setPhone}
                    placeholder={t.phonePlaceholder}
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="phone-pad"
                    maxLength={10}
                    style={styles.input}
                  />
                </View>
              </View>

              <View style={[styles.fieldGroup, styles.wardCol]}>
                <Text style={styles.label}>{t.wardNumberOnlyLabel}</Text>
                <View style={styles.inputWrapper}>
                  <TextInput
                    value={wardNumber}
                    onChangeText={setWardNumber}
                    placeholder={t.wardNumberOnlyPlaceholder}
                    placeholderTextColor={COLORS.textMuted}
                    keyboardType="number-pad"
                    maxLength={3}
                    style={styles.input}
                  />
                </View>
              </View>
            </View>

            {/* Resident Address */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.residentAddressLabel}</Text>
              <View style={[styles.inputWrapper, styles.multilineWrapper]}>
                <TextInput
                  value={address}
                  onChangeText={setAddress}
                  placeholder={t.residentAddressPlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  multiline
                  style={[styles.input, styles.multilineInput]}
                />
              </View>
            </View>

            {/* Photo Upload */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>{t.photoLabel}</Text>
              <View style={styles.photoBox}>
                <View style={styles.photoPreview}>
                  <Ionicons
                    name={photoAttached ? 'person-circle' : 'camera-outline'}
                    size={38}
                    color={photoAttached ? COLORS.primary : COLORS.textMuted}
                  />
                </View>
                <View style={styles.photoInfo}>
                  {photoAttached ? (
                    <View style={styles.verifiedPill}>
                      <Ionicons
                        name="checkmark-circle"
                        size={14}
                        color={COLORS.primary}
                      />
                      <Text style={styles.verifiedPillText}>
                        {t.photoAttachedBadge}
                      </Text>
                    </View>
                  ) : null}
                  <Pressable
                    onPress={() => setPhotoAttached((prev) => !prev)}
                    style={({ pressed }) => [
                      styles.photoBtn,
                      pressed && styles.photoBtnPressed,
                    ]}
                  >
                    <Ionicons
                      name="cloud-upload-outline"
                      size={16}
                      color={COLORS.primaryDark}
                    />
                    <Text style={styles.photoBtnText}>
                      {photoAttached ? t.photoChangeBtn : t.photoUploadBtn}
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>

            {/* Neighbour Verification Section */}
            <View style={styles.neighbourCard}>
              <View style={styles.neighbourHeader}>
                <Ionicons name="people" size={18} color={COLORS.primary} />
                <Text style={styles.neighbourTitle}>{t.neighbourSectionTitle}</Text>
              </View>
              <Text style={styles.neighbourDesc}>{t.neighbourSectionDesc}</Text>

              <Text style={styles.label}>{t.neighbourInputLabel}</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="at-outline"
                  size={18}
                  color={COLORS.textMuted}
                  style={styles.inputIcon}
                />
                <TextInput
                  value={neighbourContact}
                  onChangeText={(val) => {
                    setNeighbourContact(val);
                    if (neighbourStatus !== 'not_sent') {
                      setNeighbourStatus('not_sent');
                    }
                  }}
                  placeholder={t.neighbourInputPlaceholder}
                  placeholderTextColor={COLORS.textMuted}
                  autoCapitalize="none"
                  style={styles.input}
                />
              </View>

              <Pressable
                onPress={handleSendNeighbourRequest}
                style={({ pressed }) => [
                  styles.neighbourReqBtn,
                  pressed && styles.neighbourReqBtnPressed,
                ]}
              >
                <Ionicons
                  name="paper-plane-outline"
                  size={16}
                  color={COLORS.white}
                />
                <Text style={styles.neighbourReqBtnText}>
                  {t.sendNeighbourReqBtn}
                </Text>
              </Pressable>

              {/* Status Display */}
              <View style={styles.statusRow}>
                <Ionicons
                  name={
                    neighbourStatus === 'approved'
                      ? 'checkmark-circle'
                      : neighbourStatus === 'pending'
                        ? 'time-outline'
                        : 'ellipse-outline'
                  }
                  size={16}
                  color={
                    neighbourStatus === 'approved'
                      ? COLORS.primary
                      : neighbourStatus === 'pending'
                        ? COLORS.primaryDark
                        : COLORS.textMuted
                  }
                />
                <Text
                  style={[
                    styles.statusText,
                    neighbourStatus === 'approved' && styles.statusTextApproved,
                  ]}
                >
                  {neighbourStatus === 'approved'
                    ? t.neighbourStatusApproved
                    : neighbourStatus === 'pending'
                      ? t.neighbourStatusPending
                      : t.neighbourStatusNotSent}
                </Text>
              </View>

              {neighbourStatus === 'pending' ? (
                <Pressable
                  onPress={() => setNeighbourStatus('approved')}
                  style={styles.demoApproveBtn}
                >
                  <Text style={styles.demoApproveText}>{t.simulateApproveBtn}</Text>
                </Pressable>
              ) : null}
            </View>

            {/* Submit Request to Authority Button */}
            <Pressable
              onPress={handleSubmitToAuthority}
              style={({ pressed }) => [
                styles.submitBtn,
                pressed && styles.submitBtnPressed,
              ]}
              accessibilityRole="button"
            >
              <Text style={styles.submitBtnText}>{t.submitToAuthorityBtn}</Text>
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
    fontSize: 21,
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
  centerText: {
    textAlign: 'center',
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
  multilineWrapper: {
    alignItems: 'flex-start',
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
  multilineInput: {
    minHeight: 72,
    textAlignVertical: 'top',
  },
  twoColRow: {
    flexDirection: 'row',
    gap: 10,
  },
  phoneCol: {
    flex: 2,
  },
  wardCol: {
    flex: 1,
  },
  photoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.primaryTint,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    padding: 12,
  },
  photoPreview: {
    width: 56,
    height: 56,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoInfo: {
    flex: 1,
    gap: 6,
  },
  verifiedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.primarySoft,
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  verifiedPillText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  photoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  photoBtnPressed: {
    backgroundColor: COLORS.primarySoft,
  },
  photoBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
  neighbourCard: {
    backgroundColor: COLORS.background,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    marginBottom: 18,
  },
  neighbourHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 4,
  },
  neighbourTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
  },
  neighbourDesc: {
    fontSize: 12.5,
    color: COLORS.textSecondary,
    lineHeight: 18,
    marginBottom: 12,
  },
  neighbourReqBtn: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: COLORS.primary,
    borderRadius: 11,
    paddingVertical: 11,
  },
  neighbourReqBtnPressed: {
    backgroundColor: COLORS.primaryDark,
  },
  neighbourReqBtnText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.white,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  statusTextApproved: {
    color: COLORS.primaryDark,
    fontWeight: '700',
  },
  demoApproveBtn: {
    marginTop: 8,
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    borderWidth: 1,
    borderColor: COLORS.borderStrong,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  demoApproveText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primaryDark,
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
  submitBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
  },
  successIconWrap: {
    alignItems: 'center',
    marginBottom: 10,
  },
  summaryBox: {
    backgroundColor: COLORS.primaryTint,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    gap: 10,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  summaryLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  summaryValue: {
    fontSize: 13.5,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  approvedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 999,
  },
  approvedBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: COLORS.primaryDark,
  },
});
