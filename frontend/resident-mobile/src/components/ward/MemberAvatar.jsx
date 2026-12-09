import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export function MemberAvatar({ size = 38, borderRadius = 999, accent = 'blue' }) {
  const isBlue = accent === 'blue';
  const bgStart = isBlue ? '#E8F0FA' : '#D1FAE5';
  const bgEnd = isBlue ? '#CBDDF5' : '#A7F3D0';
  const sashColor = isBlue ? '#0F2942' : '#0E5631';

  return (
    <View style={{ width: size, height: size, borderRadius, overflow: 'hidden' }}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Defs>
          <LinearGradient id={`wardAvatarBg-${accent}`} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor={bgStart} />
            <Stop offset="100%" stopColor={bgEnd} />
          </LinearGradient>
        </Defs>
        <Rect width="64" height="64" fill={`url(#wardAvatarBg-${accent})`} />
        <Circle cx="32" cy="24" r="14" fill="#1E293B" />
        <Circle cx="32" cy="26" r="11" fill="#FDBA74" />
        <Circle cx="32" cy="21" r="1.4" fill="#B91C1C" />
        <Circle cx="28" cy="25" r="1.2" fill="#0F172A" />
        <Circle cx="36" cy="25" r="1.2" fill="#0F172A" />
        <Path
          d="M28.5 30 Q32 33 35.5 30"
          fill="none"
          stroke="#9A3412"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <Path d="M12 64 C14 46, 50 46, 52 64 Z" fill="#FFFBEB" />
        <Path d="M18 48 L44 64 L38 64 L14 52 Z" fill={sashColor} />
        <Path d="M17 49 L42 64" stroke="#F59E0B" strokeWidth="1.8" />
      </Svg>
    </View>
  );
}
