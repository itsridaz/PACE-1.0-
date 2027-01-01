import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { colors } from '../constants/colors';

// Horizontal progress bar with an animated fill.
export default function ProgressBar({ progress = 0, height = 10, color = colors.sage, trackColor = colors.beige, style }) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, { toValue: Math.min(1, Math.max(0, progress)), duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [progress, anim]);
  return (
    <View style={[{ height, borderRadius: height / 2, backgroundColor: trackColor, overflow: 'hidden' }, style]}>
      <Animated.View style={{ height, borderRadius: height / 2, backgroundColor: color, width: anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
    </View>
  );
}
