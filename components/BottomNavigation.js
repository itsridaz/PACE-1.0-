import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from './AppText';
import PressableScale from './PressableScale';
import { colors } from '../constants/colors';
import { shadow } from '../constants/theme';

const TABS = [
  { key: 'home', label: 'Home', icon: 'home', iconOff: 'home-outline' },
  { key: 'stats', label: 'Statistics', icon: 'stats-chart', iconOff: 'stats-chart-outline' },
  { key: 'profile', label: 'Profile', icon: 'person', iconOff: 'person-outline' },
];

// Floating pill-shaped navigation bar with an expanded active state.
export default function BottomNavigation({ active, onChange }) {
  const insets = useSafeAreaInsets();
  return (
    <View pointerEvents="box-none" style={[styles.wrap, { bottom: Math.max(insets.bottom, 12) + 4 }]}>
      <View style={[styles.bar, shadow.lifted]}>
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <PressableScale key={tab.key} onPress={() => onChange(tab.key)} scaleTo={0.94} containerStyle={isActive ? styles.itemActiveWrap : styles.itemWrap} style={[styles.item, isActive && styles.itemActive]}>
              <Ionicons name={isActive ? tab.icon : tab.iconOff} size={21} color={isActive ? colors.white : colors.textSecondary} />
              {isActive ? <AppText variant="caption" color={colors.white} style={styles.label}>{tab.label}</AppText> : null}
            </PressableScale>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'absolute', left: 20, right: 20 },
  bar: { flexDirection: 'row', backgroundColor: colors.white, borderRadius: 30, padding: 8, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  itemWrap: { flex: 1 },
  itemActiveWrap: { flex: 2 },
  item: { height: 48, borderRadius: 24, flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  itemActive: { backgroundColor: colors.forest },
  label: { marginLeft: 8, fontWeight: '700' },
});
