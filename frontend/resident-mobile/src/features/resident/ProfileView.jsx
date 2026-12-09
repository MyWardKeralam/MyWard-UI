import React from 'react';
import {
  Pressable,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MemberAvatar } from '../../components/ward/MemberAvatar';
import {
  RESIDENT_COLORS,
  WARD_MEMBER_DETAILS,
} from '../../data/residentDashboardData';

/**
 * Ward Member Details view (replaces the previous Details & Settings tab).
 * Personal resident details and sign-out live in the top-right User Details popup.
 */
export function ProfileView({
  t,
  language,
  onSetLanguage,
  wardNumber,
  wardMember = WARD_MEMBER_DETAILS,
  pushEnabled,
  onTogglePush,
  onContactMember,
}) {
  const memberRole =
    language === 'ml' ? wardMember.roleMl : wardMember.roleEn;
  const officeHours =
    language === 'ml' ? wardMember.officeHoursMl : wardMember.officeHoursEn;

  return (
    <View style={styles.container}>
      {/* Ward Member Official Card */}
      <View style={styles.idCard}>
        <View style={styles.idTopRow}>
          <View>
            <Text style={styles.idCardLabel}>{t.wardMemberCardLabel}</Text>
            <Text style={styles.idPanchayat}>{wardMember.panchayatName}</Text>
          </View>
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedText}>
              {t.wardLabel} {wardNumber}
            </Text>
          </View>
        </View>

        <View style={styles.idBodyRow}>
          <View style={styles.idAvatarWrap}>
            <MemberAvatar size={62} accent="green" />
          </View>
          <View style={styles.idInfoCol}>
            <Text style={styles.idName}>{wardMember.name}</Text>
            <Text style={styles.idSub}>
              {memberRole} • {wardMember.wardName}
            </Text>
            <View style={styles.idChip}>
              <Text style={styles.idChipText}>{wardMember.reservationCode}</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Official Contact & Office Details */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{t.contactOfficeTitle}</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.officePhoneLabel}</Text>
          <View style={styles.infoBox}>
            <Ionicons name="call-outline" size={16} color={RESIDENT_COLORS.primaryDark} />
            <Text style={styles.infoText}>{wardMember.phone}</Text>
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.officeEmailLabel}</Text>
          <View style={styles.infoBox}>
            <Ionicons name="mail-outline" size={16} color={RESIDENT_COLORS.primaryDark} />
            <Text style={styles.infoText}>{wardMember.email}</Text>
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.officeAddressLabel}</Text>
          <View style={styles.infoBox}>
            <Ionicons
              name="location-outline"
              size={16}
              color={RESIDENT_COLORS.primaryDark}
            />
            <Text style={styles.infoText}>{wardMember.officeAddress}</Text>
          </View>
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.officeHoursLabel}</Text>
          <View style={styles.infoBox}>
            <Ionicons name="time-outline" size={16} color={RESIDENT_COLORS.primaryDark} />
            <Text style={styles.infoText}>{officeHours}</Text>
          </View>
        </View>

        <Pressable
          onPress={onContactMember}
          style={({ pressed }) => [
            styles.contactBtn,
            pressed && { opacity: 0.9 },
          ]}
        >
          <Ionicons name="call" size={16} color="#FFFFFF" />
          <Text style={styles.contactBtnText}>{t.callMemberBtn}</Text>
        </Pressable>
      </View>

      {/* App Language & Notifications */}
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
  fieldGroup: {
    gap: 5,
  },
  fieldLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '700',
    color: RESIDENT_COLORS.textPrimary,
    lineHeight: 18,
  },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: RESIDENT_COLORS.primaryDark,
    borderRadius: 14,
    paddingVertical: 13,
    marginTop: 2,
  },
  contactBtnText: {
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
});
