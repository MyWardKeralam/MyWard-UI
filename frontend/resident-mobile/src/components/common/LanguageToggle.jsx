import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../theme/colors';
import { useLanguageStore } from '../../store/useLanguageStore';

export function LanguageToggle({ compact = false, palette = COLORS }) {
  const language = useLanguageStore((s) => s.language);
  const setLanguage = useLanguageStore((s) => s.setLanguage);

  return (
    <View
      style={[
        styles.wrapper,
        { backgroundColor: palette.primarySoft, borderColor: palette.border },
        compact && styles.wrapperCompact,
      ]}
      accessibilityRole="radiogroup"
      accessibilityLabel="Language selector"
    >
      <Pressable
        onPress={() => setLanguage('en')}
        style={[
          styles.option,
          compact && styles.optionCompact,
          language === 'en' && { backgroundColor: palette.primary },
        ]}
        accessibilityRole="radio"
        accessibilityState={{ selected: language === 'en' }}
      >
        <Text
          style={[
            styles.label,
            { color: palette.primaryDark },
            compact && styles.labelCompact,
            language === 'en' && { color: palette.white },
          ]}
        >
          English
        </Text>
      </Pressable>

      <Pressable
        onPress={() => setLanguage('ml')}
        style={[
          styles.option,
          compact && styles.optionCompact,
          language === 'ml' && { backgroundColor: palette.primary },
        ]}
        accessibilityRole="radio"
        accessibilityState={{ selected: language === 'ml' }}
      >
        <Text
          style={[
            styles.label,
            { color: palette.primaryDark },
            compact && styles.labelCompact,
            language === 'ml' && { color: palette.white },
          ]}
        >
          മലയാളം
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 999,
    padding: 3,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  wrapperCompact: {
    padding: 2,
  },
  option: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
  },
  optionCompact: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  optionActive: {
    backgroundColor: COLORS.primary,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.primaryDark,
  },
  labelCompact: {
    fontSize: 12,
  },
  labelActive: {
    color: COLORS.white,
  },
});
