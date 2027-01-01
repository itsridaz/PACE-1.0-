import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { colors } from '../constants/colors';

// PIP – the PACE mascot, drawn entirely with SVG shapes (no image files needed).
//  mood:      'happy' | 'celebrate' | 'thinking'
//  accessory: 'none' | 'plant' | 'clock' | 'celebrate'
//  variant:   'full' (whole body) | 'face' (cropped for avatars)
export default function Mascot({ size = 160, mood = 'happy', accessory = 'none', variant = 'full', animated = true, style }) {
  const [blink, setBlink] = useState(false);
  const bob = useRef(new Animated.Value(0)).current;

  // Gentle floating / bouncing loop
  useEffect(() => {
    if (!animated) return undefined;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [animated, bob]);

  // Random blinking
  useEffect(() => {
    if (!animated) return undefined;
    let t1;
    let t2;
    const run = () => {
      t1 = setTimeout(() => {
        setBlink(true);
        t2 = setTimeout(() => {
          setBlink(false);
          run();
        }, 140);
      }, 2600 + Math.random() * 1800);
    };
    run();
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [animated]);

  const withAcc = accessory !== 'none' && variant === 'full';
  const viewBox = variant === 'face' ? '35 22 130 130' : withAcc ? '-20 0 260 200' : '0 0 200 200';
  const width = withAcc ? size * 1.3 : size;
  const dark = colors.forest;
  const celebrate = mood === 'celebrate';
  const eyeShift = mood === 'thinking' ? 3 : 0;
  const eyeUp = mood === 'thinking' ? -2 : 0;

  const eyes = () => {
    if (celebrate) {
      return (
        <G>
          <Path d="M69 112 Q78 100 87 112" stroke={dark} strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <Path d="M113 112 Q122 100 131 112" stroke={dark} strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </G>
      );
    }
    if (blink) {
      return (
        <G>
          <Path d="M71 110 L85 110" stroke={dark} strokeWidth="4" strokeLinecap="round" />
          <Path d="M115 110 L129 110" stroke={dark} strokeWidth="4" strokeLinecap="round" />
        </G>
      );
    }
    return (
      <G>
        <Ellipse cx={78 + eyeShift} cy={108 + eyeUp} rx="6.5" ry="8.5" fill={dark} />
        <Ellipse cx={122 + eyeShift} cy={108 + eyeUp} rx="6.5" ry="8.5" fill={dark} />
        <Circle cx={80 + eyeShift} cy={105 + eyeUp} r="2.4" fill="#fff" />
        <Circle cx={124 + eyeShift} cy={105 + eyeUp} r="2.4" fill="#fff" />
      </G>
    );
  };

  const mouth = () => {
    if (celebrate) {
      return (
        <G>
          <Path d="M88 124 Q100 148 112 124 Z" fill={dark} />
          <Path d="M95 137 Q100 142 105 137 Q100 132 95 137 Z" fill={colors.peach} />
        </G>
      );
    }
    if (mood === 'thinking') return <Path d="M94 128 Q100 131 106 128" stroke={dark} strokeWidth="3.5" strokeLinecap="round" fill="none" />;
    return <Path d="M90 126 Q100 136 110 126" stroke={dark} strokeWidth="3.5" strokeLinecap="round" fill="none" />;
  };

  const arms = celebrate ? (
    <G>
      <Ellipse cx="38" cy="92" rx="11" ry="19" fill="url(#body)" rotation={-30} origin="38, 92" />
      <Ellipse cx="162" cy="92" rx="11" ry="19" fill="url(#body)" rotation={30} origin="162, 92" />
    </G>
  ) : (
    <G>
      <Ellipse cx="40" cy="130" rx="11" ry="19" fill="url(#body)" rotation={22} origin="40, 130" />
      <Ellipse cx="160" cy="130" rx="11" ry="19" fill="url(#body)" rotation={-22} origin="160, 130" />
    </G>
  );

  const accessoryShapes = () => {
    if (!withAcc) return null;
    if (accessory === 'plant') {
      return (
        <G>
          <Path d="M206 150 L206 116" stroke={dark} strokeWidth="4" strokeLinecap="round" />
          <Path d="M206 130 Q190 130 183 113 Q203 109 206 130 Z" fill="#7D9978" />
          <Path d="M206 122 Q223 122 231 103 Q210 99 206 122 Z" fill={colors.sage} />
          <Path d="M206 118 Q199 104 206 94 Q213 104 206 118 Z" fill="#5F7D5B" />
          <Path d="M188 158 L224 158 L218 188 L194 188 Z" fill={colors.peach} />
          <Rect x="185" y="150" width="42" height="10" rx="5" fill="#DDA78F" />
        </G>
      );
    }
    if (accessory === 'clock') {
      return (
        <G>
          <Circle cx="214" cy="60" r="28" fill="#fff" stroke={dark} strokeWidth="5" />
          <Line x1="214" y1="38" x2="214" y2="44" stroke={colors.textSecondary} strokeWidth="3" strokeLinecap="round" />
          <Line x1="214" y1="76" x2="214" y2="82" stroke={colors.textSecondary} strokeWidth="3" strokeLinecap="round" />
          <Line x1="192" y1="60" x2="198" y2="60" stroke={colors.textSecondary} strokeWidth="3" strokeLinecap="round" />
          <Line x1="230" y1="60" x2="236" y2="60" stroke={colors.textSecondary} strokeWidth="3" strokeLinecap="round" />
          <Line x1="214" y1="60" x2="214" y2="46" stroke={dark} strokeWidth="4" strokeLinecap="round" />
          <Line x1="214" y1="60" x2="226" y2="67" stroke={colors.peach} strokeWidth="4" strokeLinecap="round" />
          <Rect x="190" y="150" width="12" height="36" rx="4" fill={colors.sage} />
          <Rect x="207" y="130" width="12" height="56" rx="4" fill={colors.lavender} />
          <Rect x="224" y="110" width="12" height="76" rx="4" fill={dark} />
        </G>
      );
    }
    // celebrate
    return (
      <G>
        <Circle cx="212" cy="156" r="22" fill={dark} />
        <Path d="M201 156 L209 164 L224 148" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Rect x="8" y="26" width="9" height="9" rx="2" fill={colors.lavender} rotation={20} origin="12, 30" />
        <Circle cx="182" cy="30" r="5" fill={colors.peach} />
        <Rect x="212" y="64" width="9" height="9" rx="2" fill={colors.sage} rotation={-15} origin="216, 68" />
        <Circle cx="2" cy="76" r="4" fill={colors.sage} />
        <Rect x="198" y="14" width="6" height="12" rx="2" fill={dark} rotation={25} origin="201, 20" />
        <Circle cx="-6" cy="124" r="5" fill={colors.peach} />
        <Rect x="30" y="8" width="6" height="12" rx="2" fill={colors.lavender} rotation={-30} origin="33, 14" />
      </G>
    );
  };

  return (
    <Animated.View
      style={[
        {
          transform: [
            { translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -7] }) },
            { scaleY: bob.interpolate({ inputRange: [0, 1], outputRange: [1, 1.015] }) },
          ],
        },
        style,
      ]}
    >
      <Svg width={width} height={size} viewBox={viewBox}>
        <Defs>
          <LinearGradient id="body" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#BFCEB8" />
            <Stop offset="1" stopColor="#97AC90" />
          </LinearGradient>
          <LinearGradient id="belly" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FCF9EF" />
            <Stop offset="1" stopColor="#EEE6D2" />
          </LinearGradient>
        </Defs>
        <Ellipse cx="100" cy="186" rx="52" ry="7" fill={dark} opacity="0.1" />
        <Ellipse cx="78" cy="178" rx="16" ry="9" fill="#8EA487" />
        <Ellipse cx="122" cy="178" rx="16" ry="9" fill="#8EA487" />
        {arms}
        {/* sprout on the head – PIP's signature */}
        <Path d="M100 62 Q100 48 104 40" stroke={dark} strokeWidth="4" strokeLinecap="round" fill="none" />
        <Path d="M104 42 Q120 26 134 36 Q122 54 104 42 Z" fill="#5F7D5B" />
        <Path d="M102 48 Q86 32 70 40 Q82 58 102 48 Z" fill="#7D9978" />
        <Ellipse cx="100" cy="118" rx="64" ry="60" fill="url(#body)" />
        <Ellipse cx="100" cy="142" rx="38" ry="32" fill="url(#belly)" />
        <Ellipse cx="74" cy="82" rx="20" ry="9" fill="#fff" opacity="0.28" rotation={-25} origin="74, 82" />
        <Circle cx="62" cy="128" r="8" fill={colors.peach} opacity="0.55" />
        <Circle cx="138" cy="128" r="8" fill={colors.peach} opacity="0.55" />
        {eyes()}
        {mouth()}
        {accessoryShapes()}
      </Svg>
    </Animated.View>
  );
}
