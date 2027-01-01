import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import PressableScale from './PressableScale';
import { colors } from '../constants/colors';

// Back button + centred title (+ optional right icon button). Used on stack screens.
export default function ScreenHeader({ title, onBack, rightIcon, onRight }) {
  return (
    <View style={styles.row}>
      <PressableScale onPress={onBack} style={styles.btn}>
        <Ionicons name="chevron-back" size={22} color={colors.forest} />
      </PressableScale>
      <AppText variant="h3" color={colors.forest}>{title}</AppText>
      {rightIcon ? (
        <PressableScale onPress={onRight} style={styles.btn}>
          <Ionicons name={rightIcon} size={20} color={colors.forest} />
        </PressableScale>
      ) : (
        <View style={{ width: 44 }} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  btn: { width: 44, height: 44, borderRadius: 15, backgroundColor: colors.white, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
});
