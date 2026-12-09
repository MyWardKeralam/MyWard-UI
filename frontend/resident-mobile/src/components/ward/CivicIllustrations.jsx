import React from 'react';
import { View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

export function SolarProjectBanner({ height = 128 }) {
  return (
    <View style={{ width: '100%', height, overflow: 'hidden' }}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 360 128"
        preserveAspectRatio="xMidYMid slice"
      >
        <Defs>
          <LinearGradient id="solarSky" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#0E5631" />
            <Stop offset="100%" stopColor="#16A34A" />
          </LinearGradient>
        </Defs>
        <Rect width="360" height="128" fill="url(#solarSky)" />
        <Circle cx="295" cy="36" r="24" fill="#FDE047" opacity="0.9" />
        <Circle cx="295" cy="36" r="34" fill="#FDE047" opacity="0.2" />
        <Path
          d="M0 105 Q90 82 180 98 T360 92 L360 128 L0 128 Z"
          fill="#14532D"
        />
        <Rect x="74" y="42" width="6" height="66" rx="2" fill="#E2E8F0" />
        <Rect x="62" y="34" width="32" height="10" rx="3" fill="#0F172A" />
        <Line x1="65" y1="39" x2="91" y2="39" stroke="#38BDF8" strokeWidth="2" />
        <Rect x="166" y="48" width="6" height="60" rx="2" fill="#E2E8F0" />
        <Rect x="154" y="40" width="32" height="10" rx="3" fill="#0F172A" />
        <Line x1="157" y1="45" x2="183" y2="45" stroke="#38BDF8" strokeWidth="2" />
        <Circle cx="77" cy="52" r="18" fill="#FEF08A" opacity="0.24" />
        <Circle cx="169" cy="58" r="16" fill="#FEF08A" opacity="0.22" />
      </Svg>
    </View>
  );
}

export function WaterProjectBanner({ height = 128 }) {
  return (
    <View style={{ width: '100%', height, overflow: 'hidden' }}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 360 128"
        preserveAspectRatio="xMidYMid slice"
      >
        <Defs>
          <LinearGradient id="waterSky" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#0369A1" />
            <Stop offset="100%" stopColor="#0EA5E9" />
          </LinearGradient>
        </Defs>
        <Rect width="360" height="128" fill="url(#waterSky)" />
        <Path
          d="M0 95 Q85 80 175 96 T360 88 L360 128 L0 128 Z"
          fill="#0C4A6E"
        />
        <Rect x="28" y="64" width="220" height="14" rx="7" fill="#E0F2FE" />
        <Rect x="242" y="56" width="22" height="30" rx="4" fill="#BAE6FD" />
        <Rect x="260" y="64" width="76" height="14" rx="7" fill="#E0F2FE" />
        <Circle cx="95" cy="40" r="10" fill="#7DD3FC" opacity="0.45" />
        <Circle cx="128" cy="30" r="6" fill="#BAE6FD" opacity="0.5" />
        <Path
          d="M300 26 C300 26 312 40 312 48 A12 12 0 1 1 288 48 C288 40 300 26 300 26 Z"
          fill="#E0F2FE"
        />
      </Svg>
    </View>
  );
}

export function WardMapPreview({ pinX = 52, pinY = 48 }) {
  return (
    <View style={{ width: '100%', height: 148, overflow: 'hidden' }}>
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 340 148"
        preserveAspectRatio="xMidYMid slice"
      >
        <Rect width="340" height="148" fill="#ECFDF5" />
        <Rect x="16" y="14" width="96" height="46" rx="8" fill="#D1FAE5" />
        <Rect x="132" y="14" width="108" height="52" rx="8" fill="#DCFCE7" />
        <Rect x="256" y="18" width="68" height="44" rx="8" fill="#D1FAE5" />
        <Rect x="24" y="84" width="120" height="48" rx="8" fill="#DCFCE7" />
        <Rect x="164" y="88" width="152" height="44" rx="8" fill="#D1FAE5" />
        <Path
          d="M0 72 L340 72 M118 0 L118 148 M246 0 L246 148"
          stroke="#FFFFFF"
          strokeWidth="8"
        />
        <Path
          d="M0 72 L340 72 M118 0 L118 148"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <Circle
          cx={(pinX / 100) * 340}
          cy={(pinY / 100) * 148}
          r="16"
          fill="#E11D48"
          opacity="0.18"
        />
        <Circle
          cx={(pinX / 100) * 340}
          cy={(pinY / 100) * 148}
          r="7"
          fill="#E11D48"
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
      </Svg>
    </View>
  );
}
