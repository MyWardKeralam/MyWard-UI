import React from 'react';
import { View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

export function ResidentAvatar({ size = 38, borderRadius = 999 }) {
  return (
    <View style={{ width: size, height: size, borderRadius, overflow: 'hidden' }}>
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Defs>
          <LinearGradient id="residentAvatarBg" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#D1FAE5" />
            <Stop offset="100%" stopColor="#A7F3D0" />
          </LinearGradient>
        </Defs>
        <Rect width="64" height="64" fill="url(#residentAvatarBg)" />
        <Circle cx="32" cy="23" r="12" fill="#1E293B" />
        <Circle cx="32" cy="26" r="10.5" fill="#FDBA74" />
        <Path
          d="M21.5 23 C22 15, 42 15, 42.5 23 C39 19, 25 19, 21.5 23 Z"
          fill="#0F172A"
        />
        <Circle cx="28.2" cy="25.5" r="1.2" fill="#0F172A" />
        <Circle cx="35.8" cy="25.5" r="1.2" fill="#0F172A" />
        <Path
          d="M28.5 30.2 Q32 33 35.5 30.2"
          fill="none"
          stroke="#9A3412"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <Path d="M12 64 C14 46, 50 46, 52 64 Z" fill="#0E5631" />
        <Path d="M26 48 L32 56 L38 48" fill="#FFFFFF" />
      </Svg>
    </View>
  );
}
