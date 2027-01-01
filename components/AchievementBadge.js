import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

// Elegant achievement badge. Locked badges are faded and show progress (e.g. 18/20).
export default function AchievementBadge({ badge, tint }) {
  return (
    <View style={[styles.card, !badge.unlocked && { opacity: 0.8 }]}>
      <View style={[styles.circle, { backgroundColor: badge.unlocked ? tint : colors.beigeSoft }]}>
        <Ionicons name={badge.unlocked ? badge.icon : 'lock-closed-outline'} size={24} color={badge.unlocked ? colors.forest : colors.textSecondary} />
      </View>
      <AppText variant="h3" color={colors.forest} style={{ textAlign: 'center', fontSize: 13.5 }} numberOfLines={1}>{badge.name}</AppText>
      <AppText variant="caption" color={colors.textSecondary} style={{ textAlign: 'center', marginTop: 3 }} numberOfLines={2}>
        {badge.unlocked ? 'Unlocked' : `${badge.current}/${badge.target} · ${badge.desc}`}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  circle: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
});
