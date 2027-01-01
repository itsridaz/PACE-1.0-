import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import PressableScale from './PressableScale';
import { colors } from '../constants/colors';
import { radius } from '../constants/theme';

const VARIANTS = {
  primary: { bg: colors.forest, fg: colors.white, border: colors.forest },
  secondary: { bg: colors.white, fg: colors.forest, border: colors.border },
  soft: { bg: colors.sageSoft, fg: colors.forest, border: colors.sageSoft },
  danger: { bg: colors.dangerSoft, fg: colors.danger, border: colors.dangerSoft },
};

export default function CustomButton({ title, onPress, variant = 'primary', icon, style, disabled }) {
  const v = VARIANTS[variant];
  return (
    <PressableScale onPress={onPress} disabled={disabled} containerStyle={style} style={[styles.base, { backgroundColor: v.bg, borderColor: v.border }, disabled && { opacity: 0.5 }]}>
      <View style={styles.row}>
        {icon ? <Ionicons name={icon} size={19} color={v.fg} style={{ marginRight: 8 }} /> : null}
        <AppText variant="button" color={v.fg}>{title}</AppText>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: { height: 54, borderRadius: radius.lg, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
});
