import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import { colors } from '../constants/colors';
import { radius, shadow } from '../constants/theme';

export default function StatCard({ icon, label, value, tint = colors.beige, accent = colors.forest, style, large }) {
  return (
    <View style={[styles.card, shadow.soft, style]}>
      <View style={[styles.icon, { backgroundColor: tint }]}>
        <Ionicons name={icon} size={18} color={accent} />
      </View>
      <AppText variant="stat" style={large && { fontSize: 30 }} color={colors.forest}>{value}</AppText>
      <AppText variant="label" color={colors.textSecondary} numberOfLines={1}>{label}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 14, borderWidth: 1, borderColor: colors.border },
  icon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
});
