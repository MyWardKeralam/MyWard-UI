import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ResidentAvatar } from '../../components/ward/ResidentAvatar';
import { RESIDENT_COLORS } from '../../data/residentDashboardData';

export function ProfileView({
  t,
  language,
  onSetLanguage,
  userName,
  wardNumber,
  houseName,
  residentId,
  phoneNumber,
  onUpdatePhone,
  pushEnabled,
  onTogglePush,
  onLogout,
}) {
  const [phoneInput, setPhoneInput] = useState(phoneNumber);

  return (
    <View style={styles.container}>
      {/* Citizen Digital ID Card */}
      <View style={styles.idCard}>
        <View style={styles.idTopRow}>
          <View>
            <Text style={styles.idCardLabel}>{t.digitalIdTitle}</Text>
            <Text style={styles.idPanchayat}>{t.panchayatSubtitle}</Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>{t.verifiedCitizen}</Text>
          </View>
        </View>

        <View style={styles.idBodyRow}>
          <View style={styles.idAvatarWrap}>
            <ResidentAvatar size={62} />
          </View>
          <View style={styles.idInfoCol}>
            <Text style={styles.idName}>{userName}</Text>
            <Text style={styles.idSub}>
              {t.wardLabel} {wardNumber} • {houseName}
            </Text>
            <View style={styles.idChip}>
              <Text style={styles.idChipText}>ID: {residentId}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Personal & Household Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.personalDetailsTitle}</Text>
        <Text style={styles.cardSub}>{t.personalDetailsSub}</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.fullNameLabel}</Text>
          <View style={styles.lockedInput}>
            <Text style={styles.lockedText}>{userName}</Text>
            <Ionicons
              name="lock-closed-outline"
              size={15}
              color={RESIDENT_COLORS.textMuted}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.wardNumberLabel}</Text>
          <View style={styles.lockedInput}>
            <Text style={styles.lockedText}>
              {t.wardLabel} {wardNumber}
            </Text>
            <Ionicons
              name="lock-closed-outline"
              size={15}
              color={RESIDENT_COLORS.textMuted}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.houseAddressLabel}</Text>
          <View style={styles.lockedInput}>
            <Text style={styles.lockedText}>{houseName}</Text>
            <Ionicons
              name="lock-closed-outline"
              size={15}
              color={RESIDENT_COLORS.textMuted}
            />
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.phoneLabel}</Text>
          <TextInput
            value={phoneInput}
            onChangeText={setPhoneInput}
            keyboardType="phone-pad"
            style={styles.editableInput}
          />
        </View>

        <Pressable
          onPress={() => onUpdatePhone(phoneInput)}
          style={({ pressed }) => [
            styles.updatePhoneBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <Text style={styles.updatePhoneText}>{t.updatePhoneBtn}</Text>
        </Pressable>
      </View>

      {/* Preferences Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.preferencesTitle}</Text>

        <View style={styles.prefRow}>
          <Text style={styles.prefLabel}>{t.appLanguageLabel}</Text>
          <View style={styles.langToggleWrap}>
            <Pressable
              onPress={() => onSetLanguage('en')}
              style={[
                styles.langBtn,
                language === 'en' && styles.langBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.langBtnText,
                  language === 'en' && styles.langBtnTextActive,
                ]}
              >
                English
              </Text>
            </Pressable>
            <Pressable
              onPress={() => onSetLanguage('ml')}
              style={[
                styles.langBtn,
                language === 'ml' && styles.langBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.langBtnText,
                  language === 'ml' && styles.langBtnTextActive,
                ]}
              >
                മലയാളം
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.prefRow, styles.prefRowBorder]}>
          <Text style={styles.prefLabel}>{t.pushAlertsLabel}</Text>
          <Switch
            value={pushEnabled}
            onValueChange={onTogglePush}
            trackColor={{ false: '#CBD5E1', true: '#86EFAC' }}
            thumbColor={pushEnabled ? RESIDENT_COLORS.primary : '#F8FAFC'}
          />
        </View>
      </View>

      {/* Sign Out */}
      <Pressable
        onPress={onLogout}
        style={({ pressed }) => [
          styles.logoutBtn,
          pressed && { opacity: 0.9 },
        ]}
      >
        <Ionicons
          name="log-out-outline"
          size={18}
          color={RESIDENT_COLORS.dangerRose}
        />
        <Text style={styles.logoutText}>{t.signOutBtn}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  idCard: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 22,
    padding: 18,
    gap: 16,
    shadowColor: '#0E5631',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 14,
    elevation: 4,
  },
  idTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  idCardLabel: {
    color: '#BBF7D0',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  idPanchayat: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 2,
  },
  verifiedBadge: {
    backgroundColor: 'rgba(255,255,255,0.16)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  verifiedText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  idBodyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  idAvatarWrap: {
    borderRadius: 999,
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
  },
  idInfoCol: {
    flex: 1,
    gap: 3,
  },
  idName: {
    color: '#FFFFFF',
    fontSize: 17.5,
    fontWeight: '800',
  },
  idSub: {
    color: '#DCFCE7',
    fontSize: 12.5,
    fontWeight: '600',
  },
  idChip: {
    alignSelf: 'flex-start',
    marginTop: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  idChipText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: RESIDENT_COLORS.textPrimary,
  },
  cardSub: {
    fontSize: 12,
    color: RESIDENT_COLORS.textSecondary,
    marginTop: -6,
  },
  fieldGroup: {
    gap: 5,
  },
  fieldLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  lockedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  lockedText: {
    fontSize: 13.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  editableInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: RESIDENT_COLORS.primary,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
  },
  updatePhoneBtn: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 2,
  },
  updatePhoneText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  prefRowBorder: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
  },
  prefLabel: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
  },
  langToggleWrap: {
    flexDirection: 'row',
    backgroundColor: '#F1F5F9',
    borderRadius: 999,
    padding: 3,
  },
  langBtn: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
  },
  langBtnActive: {
    backgroundColor: RESIDENT_COLORS.primaryDark,
  },
  langBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  langBtnTextActive: {
    color: '#FFFFFF',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: RESIDENT_COLORS.dangerRoseBg,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.dangerRoseBorder,
    borderRadius: 16,
    paddingVertical: 14,
  },
  logoutText: {
    color: RESIDENT_COLORS.dangerRose,
    fontSize: 14,
    fontWeight: '800',
  },
});
