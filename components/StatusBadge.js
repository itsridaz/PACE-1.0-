import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { colors } from '../constants/colors';
import { isOnTime } from '../utils/stats';

// Returns the look of the badge for a task (completed on time / late, started, pending).
export function getBadgeStyle(task) {
  if (task.status === 'completed') {
    return isOnTime(task)
      ? { label: 'On Time', icon: 'checkmark-circle', bg: colors.sageSoft, fg: '#3F5E3B' }
      : { label: 'Late Start', icon: 'checkmark-circle', bg: colors.peachSoft, fg: '#9A5B43' };
  }
  if (task.status === 'started') return { label: 'Started', icon: 'play-circle', bg: colors.lavenderSoft, fg: '#5E4F7D' };
  return { label: 'Pending', icon: 'time', bg: colors.beigeSoft, fg: '#6B6252' };
}

export default function StatusBadge({ task }) {
  const b = getBadgeStyle(task);
  return (
    <View style={[styles.badge, { backgroundColor: b.bg }]}>
      <Ionicons name={b.icon} size={13} color={b.fg} />
      <AppText variant="caption" color={b.fg} style={styles.text}>{b.label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999 },
  text: { marginLeft: 4, fontWeight: '600' },
});
