import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { WardMapPreview } from '../../components/ward/CivicIllustrations';
import {
  ISSUE_CATEGORIES,
  RESIDENT_COLORS,
} from '../../data/residentDashboardData';

export function FileComplaintView({ t, language, onSubmitComplaint }) {
  const [selectedCategory, setSelectedCategory] = useState('Streetlight');
  const [pinPos, setPinPos] = useState({ x: 52, y: 48 });
  const [location, setLocation] = useState('Puthenpurayil Junction, Ward 5');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photos, setPhotos] = useState([
    { id: 'photo-1', label: 'Photo 1 • Added' },
    null,
    null,
  ]);

  const attachedCount = photos.filter(Boolean).length;

  const handleTapMap = (evt) => {
    const { locationX, locationY } = evt.nativeEvent || {};
    if (typeof locationX === 'number' && typeof locationY === 'number') {
      const nextX = Math.max(12, Math.min(88, Math.round((locationX / 320) * 100)));
      const nextY = Math.max(15, Math.min(85, Math.round((locationY / 148) * 100)));
      setPinPos({ x: nextX, y: nextY });
    } else {
      setPinPos((prev) => ({
        x: prev.x > 65 ? 35 : prev.x + 12,
        y: prev.y > 60 ? 32 : prev.y + 10,
      }));
    }
  };

  const handleAutoGps = () => {
    setPinPos({ x: 48, y: 50 });
    setLocation('Puthenpurayil Junction, Ward 5 (GPS Verified)');
  };

  const handlePickPhoto = async (slotIndex) => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        quality: 0.7,
      });
      if (!result.canceled && result.assets?.length) {
        const next = [...photos];
        next[slotIndex] = {
          id: `photo-${slotIndex + 1}`,
          label: `Photo ${slotIndex + 1} • ${t.photoAdded}`,
          uri: result.assets[0].uri,
        };
        setPhotos(next);
        return;
      }
    } catch {
      // Fallback to geo-tagged sample attachment if picker is unavailable
    }
    const next = [...photos];
    next[slotIndex] = {
      id: `photo-${slotIndex + 1}`,
      label: `Photo ${slotIndex + 1} • ${t.photoAdded}`,
    };
    setPhotos(next);
  };

  const handleRemovePhoto = (slotIndex) => {
    const next = [...photos];
    next[slotIndex] = null;
    setPhotos(next);
  };

  const handleSubmit = () => {
    onSubmitComplaint({
      category: selectedCategory,
      title,
      description,
      location,
      photos,
    });
  };

  return (
    <View style={styles.container}>
      {/* 1. Select Issue Category */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>{t.step1Title}</Text>
        <View style={styles.catGrid}>
          {ISSUE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <Pressable
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[styles.catCard, active && styles.catCardActive]}
              >
                <View style={[styles.catIconBox, { backgroundColor: cat.bg }]}>
                  <Ionicons
                    name={cat.iconFallback || cat.icon}
                    size={20}
                    color={cat.color}
                  />
                </View>
                <Text
                  style={[
                    styles.catLabel,
                    active && styles.catLabelActive,
                  ]}
                  numberOfLines={1}
                >
                  {language === 'ml' ? cat.labelMl : cat.labelEn}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* 2. Pin Location or Use GPS */}
      <View style={styles.sectionCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>{t.step2Title}</Text>
          <View style={styles.mintBadge}>
            <Text style={styles.mintBadgeText}>{t.wardOnlyBadge}</Text>
          </View>
        </View>

        <Pressable onPress={handleTapMap} style={styles.mapFrame}>
          <WardMapPreview pinX={pinPos.x} pinY={pinPos.y} />
          <View style={styles.mapHintPill}>
            <Ionicons name="pin" size={12} color="#FFFFFF" />
            <Text style={styles.mapHintText}>{t.tapMapHint}</Text>
          </View>
        </Pressable>

        <View style={styles.locationInputRow}>
          <TextInput
            value={location}
            onChangeText={setLocation}
            placeholder="Puthenpurayil Junction, Ward 5"
            placeholderTextColor={RESIDENT_COLORS.textMuted}
            style={styles.locationInput}
          />
          <Pressable onPress={handleAutoGps} style={styles.gpsBtn}>
            <Ionicons
              name="locate"
              size={15}
              color={RESIDENT_COLORS.primaryDark}
            />
            <Text style={styles.gpsBtnText}>{t.autoGps}</Text>
          </Pressable>
        </View>
      </View>

      {/* 3. Complaint Details */}
      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>{t.step3Title}</Text>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.complaintTitleLabel}</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder={t.complaintTitlePlaceholder}
            placeholderTextColor={RESIDENT_COLORS.textMuted}
            style={styles.input}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.fieldLabel}>{t.complaintDescLabel}</Text>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder={t.complaintDescPlaceholder}
            placeholderTextColor={RESIDENT_COLORS.textMuted}
            multiline
            numberOfLines={3}
            style={[styles.input, styles.textArea]}
          />
        </View>
      </View>

      {/* 4. Site Photos * */}
      <View style={styles.sectionCard}>
        <View style={styles.rowBetween}>
          <Text style={styles.sectionTitle}>{t.step4Title}</Text>
          <View style={styles.roseBadge}>
            <Text style={styles.roseBadgeText}>{t.photosReqBadge}</Text>
          </View>
        </View>

        <View style={styles.photoGrid}>
          {photos.map((photo, idx) => {
            if (photo) {
              return (
                <Pressable
                  key={`slot-${idx}`}
                  onPress={() => handleRemovePhoto(idx)}
                  style={styles.photoFilledSlot}
                >
                  <View style={styles.photoCheckCircle}>
                    <Ionicons name="checkmark" size={14} color="#FFFFFF" />
                  </View>
                  <Text style={styles.photoFilledText}>{photo.label}</Text>
                </Pressable>
              );
            }
            const isRequiredSlot = idx < 2;
            return (
              <Pressable
                key={`slot-${idx}`}
                onPress={() => handlePickPhoto(idx)}
                style={[
                  styles.photoEmptySlot,
                  isRequiredSlot
                    ? styles.photoRequiredBorder
                    : styles.photoOptionalBorder,
                ]}
              >
                <Ionicons
                  name={isRequiredSlot ? 'camera-outline' : 'add'}
                  size={20}
                  color={
                    isRequiredSlot
                      ? RESIDENT_COLORS.dangerRose
                      : RESIDENT_COLORS.textMuted
                  }
                />
                <Text
                  style={[
                    styles.photoSlotTitle,
                    isRequiredSlot && { color: RESIDENT_COLORS.dangerRose },
                  ]}
                >
                  {t.addPhoto} {idx + 1}
                </Text>
                <Text
                  style={[
                    styles.photoSlotSub,
                    isRequiredSlot && { color: RESIDENT_COLORS.dangerRose },
                  ]}
                >
                  {isRequiredSlot ? t.requiredLabel : t.optionalLabel}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.photoHelper}>
          {attachedCount} of 2 minimum geo-tagged photos attached
          {attachedCount < 2 ? ` (Add ${2 - attachedCount} more to submit)` : ' ✓'}
        </Text>
      </View>

      {/* Submit CTA */}
      <Pressable
        onPress={handleSubmit}
        style={({ pressed }) => [
          styles.submitBtn,
          pressed && { opacity: 0.92 },
        ]}
      >
        <Ionicons name="paper-plane-outline" size={18} color="#FFFFFF" />
        <Text style={styles.submitBtnText}>{t.submitComplaint}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 14,
  },
  sectionCard: {
    backgroundColor: RESIDENT_COLORS.surface,
    borderRadius: 18,
    padding: 15,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    gap: 12,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 14.5,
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
    fontSize: 11,
    fontWeight: '700',
  },
  roseBadge: {
    backgroundColor: RESIDENT_COLORS.dangerRoseBg,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.dangerRoseBorder,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  roseBadgeText: {
    color: RESIDENT_COLORS.dangerRose,
    fontSize: 10.5,
    fontWeight: '700',
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  catCard: {
    width: '31.5%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 14,
    paddingVertical: 11,
    paddingHorizontal: 6,
    alignItems: 'center',
    gap: 7,
  },
  catCardActive: {
    backgroundColor: RESIDENT_COLORS.mintTint,
    borderColor: RESIDENT_COLORS.primary,
  },
  catIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  catLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
    textAlign: 'center',
  },
  catLabelActive: {
    color: RESIDENT_COLORS.primaryDark,
  },
  mapFrame: {
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    position: 'relative',
  },
  mapHintPill: {
    position: 'absolute',
    top: 10,
    left: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.78)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
  },
  mapHintText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  locationInputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  locationInput: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13,
    color: RESIDENT_COLORS.textPrimary,
    fontWeight: '600',
  },
  gpsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: RESIDENT_COLORS.mintTint,
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.mintBorder,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  gpsBtnText: {
    color: RESIDENT_COLORS.primaryDark,
    fontSize: 12,
    fontWeight: '800',
  },
  fieldGroup: {
    gap: 6,
  },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: RESIDENT_COLORS.textSecondary,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: RESIDENT_COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    color: RESIDENT_COLORS.textPrimary,
    fontWeight: '600',
  },
  textArea: {
    minHeight: 76,
    textAlignVertical: 'top',
  },
  photoGrid: {
    flexDirection: 'row',
    gap: 8,
  },
  photoFilledSlot: {
    flex: 1,
    minHeight: 92,
    borderRadius: 14,
    backgroundColor: RESIDENT_COLORS.mintTint,
    borderWidth: 1.5,
    borderColor: RESIDENT_COLORS.primary,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  photoCheckCircle: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: RESIDENT_COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoFilledText: {
    fontSize: 11,
    fontWeight: '700',
    color: RESIDENT_COLORS.primaryDark,
    textAlign: 'center',
  },
  photoEmptySlot: {
    flex: 1,
    minHeight: 92,
    borderRadius: 14,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  photoRequiredBorder: {
    backgroundColor: RESIDENT_COLORS.dangerRoseBg,
    borderColor: RESIDENT_COLORS.dangerRose,
  },
  photoOptionalBorder: {
    backgroundColor: '#F8FAFC',
    borderColor: '#CBD5E1',
  },
  photoSlotTitle: {
    fontSize: 11,
    fontWeight: '800',
    color: RESIDENT_COLORS.textSecondary,
    textAlign: 'center',
  },
  photoSlotSub: {
    fontSize: 10,
    fontWeight: '600',
    color: RESIDENT_COLORS.textMuted,
    textAlign: 'center',
  },
  photoHelper: {
    fontSize: 11.5,
    color: RESIDENT_COLORS.textSecondary,
    fontWeight: '600',
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: RESIDENT_COLORS.primary,
    paddingVertical: 15,
    borderRadius: 16,
    shadowColor: '#16A34A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 4,
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
