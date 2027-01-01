import React, { useEffect, useRef } from 'react';
import { Animated, Easing, Pressable, StyleSheet, View } from 'react-native';
import AppText from './AppText';
import { colors } from '../constants/colors';

const BAR_H = 112;

// Simple animated bar chart built with Views (no chart library needed).
//  mode 'tasks' -> stacked bars: on-time (sage) + late (peach) completed tasks
//  mode 'delay' -> total delay minutes per day (lavender)
export default function WeekChart({ data, mode, selected, onSelect }) {
  const grow = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    grow.setValue(0);
    Animated.timing(grow, { toValue: 1, duration: 750, easing: Easing.out(Easing.cubic), useNativeDriver: false }).start();
  }, [mode, data, grow]); // redraw when the tasks change

  const max = mode === 'tasks' ? Math.max(3, ...data.map((d) => d.completed)) : Math.max(30, ...data.map((d) => d.delay));
  const h = (value) => grow.interpolate({ inputRange: [0, 1], outputRange: [0, (value / max) * BAR_H] });

  return (
    <View style={styles.row}>
      {data.map((d, i) => {
        const active = i === selected;
        const total = mode === 'tasks' ? d.completed : d.delay;
        return (
          <Pressable key={d.label + i} style={styles.col} onPress={() => onSelect(i)}>
            <AppText variant="caption" color={active ? colors.forest : colors.textSecondary} style={{ marginBottom: 6, fontWeight: active ? '700' : '500' }}>
              {mode === 'tasks' ? total : `${total}m`}
            </AppText>
            <View style={[styles.track, active && styles.trackActive]}>
              {mode === 'tasks' ? (
                <>
                  <Animated.View style={[styles.seg, { height: h(d.late), backgroundColor: colors.peach }]} />
                  <Animated.View style={[styles.seg, { height: h(d.onTime), backgroundColor: colors.sage }]} />
                </>
              ) : (
                <Animated.View style={[styles.seg, { height: h(d.delay), backgroundColor: active ? colors.forest : colors.lavender }]} />
              )}
              {total === 0 ? <View style={styles.stub} /> : null}
            </View>
            <AppText variant="caption" color={d.isToday || active ? colors.forest : colors.textSecondary} style={{ marginTop: 8, fontWeight: d.isToday ? '800' : '500' }}>
              {d.label}
            </AppText>
            <View style={[styles.dot, d.isToday && { backgroundColor: colors.forest }]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  col: { flex: 1, alignItems: 'center' },
  track: { width: 26, height: BAR_H, justifyContent: 'flex-end', alignItems: 'center', borderRadius: 10, backgroundColor: colors.beigeSoft, overflow: 'hidden' },
  trackActive: { backgroundColor: colors.beige },
  seg: { width: '100%' },
  stub: { position: 'absolute', bottom: 0, height: 4, width: '100%', backgroundColor: colors.beige },
  dot: { width: 5, height: 5, borderRadius: 3, marginTop: 4, backgroundColor: 'transparent' },
});
