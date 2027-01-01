import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { colors } from '../constants/colors';
import { radius, shadow } from '../constants/theme';
import { XP_PER_TASK } from '../utils/stats';

const CONFETTI = [colors.sage, colors.peach, colors.lavender, colors.forest, colors.sage, colors.peach, colors.lavender, colors.forest, colors.sage, colors.peach];

// Shown when a task is completed: a pop-in card, a check mark and a small confetti burst.
export default function SuccessOverlay({ onDone }) {
  const pop = useRef(new Animated.Value(0)).current;
  const burst = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }).start();
    Animated.timing(burst, { toValue: 1, duration: 1100, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    const t = setTimeout(onDone, 2100);
    return () => clearTimeout(t);
  }, [pop, burst, onDone]);

  return (
    <View style={styles.backdrop}>
      <Animated.View style={[styles.card, shadow.lifted, { opacity: pop, transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }] }]}>
        <View style={styles.burstWrap}>
          {CONFETTI.map((c, i) => {
            const angle = (i / CONFETTI.length) * Math.PI * 2;
            const dist = 62 + (i % 3) * 14;
            return (
              <Animated.View
                key={i}
                style={[
                  styles.piece,
                  {
                    backgroundColor: c,
                    borderRadius: i % 2 ? 6 : 2,
                    opacity: burst.interpolate({ inputRange: [0, 0.7, 1], outputRange: [1, 1, 0] }),
                    transform: [
                      { translateX: burst.interpolate({ inputRange: [0, 1], outputRange: [0, Math.cos(angle) * dist] }) },
                      { translateY: burst.interpolate({ inputRange: [0, 1], outputRange: [0, Math.sin(angle) * dist] }) },
                      { rotate: burst.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${i * 60}deg`] }) },
                    ],
                  },
                ]}
              />
            );
          })}
          <View style={styles.check}>
            <Ionicons name="checkmark" size={44} color={colors.white} />
          </View>
        </View>
        <AppText variant="h1" color={colors.forest} style={{ marginTop: 18, textAlign: 'center' }}>Task completed!</AppText>
        <AppText variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginTop: 6 }}>You showed up and finished it. That is real progress.</AppText>
        <View style={styles.xp}>
          <Ionicons name="sparkles" size={15} color={colors.forest} />
          <AppText variant="caption" color={colors.forest} style={{ marginLeft: 6, fontWeight: '700' }}>+{XP_PER_TASK} XP earned</AppText>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(36,60,53,0.45)', alignItems: 'center', justifyContent: 'center', padding: 30, zIndex: 50 },
  card: { backgroundColor: colors.ivory, borderRadius: radius.xl, padding: 28, alignItems: 'center', width: '100%' },
  burstWrap: { width: 90, height: 90, alignItems: 'center', justifyContent: 'center' },
  piece: { position: 'absolute', width: 10, height: 10 },
  check: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center' },
  xp: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.sageSoft, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, marginTop: 16 },
});
