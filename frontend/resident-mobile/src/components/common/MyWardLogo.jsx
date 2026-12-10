import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { COLORS } from '../../theme/colors';

export function MyWardLogo({ size = 'large', inverted = false, palette = COLORS }) {
  const iconSize = size === 'large' ? 76 : 40;
  const titleSize = size === 'large' ? 32 : 20;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.badge,
          {
            width: iconSize,
            height: iconSize,
            borderRadius: iconSize * 0.28,
            backgroundColor: inverted ? palette.white : palette.primary,
            shadowColor: palette.primaryDark,
          },
        ]}
      >
        <Svg
          width={iconSize * 0.62}
          height={iconSize * 0.62}
          viewBox="0 0 48 48"
          fill="none"
        >
          {/* Outer shield */}
          <Path
            d="M24 4L8 10.5V22.5C8 32.8 14.8 41.9 24 44.5C33.2 41.9 40 32.8 40 22.5V10.5L24 4Z"
            fill={inverted ? palette.primary : palette.white}
            fillOpacity={inverted ? 0.14 : 0.18}
            stroke={inverted ? palette.primary : palette.white}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Ward home roof & pillar */}
          <Path
            d="M16 23L24 16L32 23"
            stroke={inverted ? palette.primary : palette.white}
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Rect
            x="18.5"
            y="22.5"
            width="11"
            height="9.5"
            rx="1.5"
            stroke={inverted ? palette.primary : palette.white}
            strokeWidth="2.5"
          />
          <Circle
            cx="24"
            cy="27.2"
            r="1.8"
            fill={inverted ? palette.primary : palette.white}
          />
        </Svg>
      </View>

      <Text
        style={[
          styles.wordmark,
          {
            fontSize: titleSize,
            color: inverted ? palette.white : palette.primaryDark,
          },
        ]}
      >
        My<Text style={{ color: inverted ? palette.primarySoft : palette.primary }}>Ward</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 5,
  },
  wordmark: {
    fontWeight: '800',
    letterSpacing: -0.5,
  },
});
