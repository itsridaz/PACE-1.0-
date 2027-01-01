import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AchievementBadge from '../components/AchievementBadge';
import AppText from '../components/AppText';
import FadeInUp from '../components/FadeInUp';
import Mascot from '../components/Mascot';
import PressableScale from '../components/PressableScale';
import ProgressBar from '../components/ProgressBar';
import { colors } from '../constants/colors';
import { radius, shadow, spacing } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { XP_PER_TASK, computeBadges, computeLevel, computeStreak } from '../utils/stats';

const BADGE_TINTS = [colors.sageSoft, colors.peachSoft, colors.lavenderSoft, colors.beige];

function SettingRow({ icon, label, right, onPress, last }) {
  const content = (
    <View style={[styles.setting, !last && styles.settingBorder]}>
      <View style={styles.settingIcon}>
        <Ionicons name={icon} size={18} color={colors.forest} />
      </View>
      <AppText variant="bodyStrong" color={colors.forest} style={{ flex: 1, marginLeft: 14 }}>{label}</AppText>
      {right}
    </View>
  );
  return onPress ? <PressableScale onPress={onPress} scaleTo={0.99}>{content}</PressableScale> : content;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { tasks, loadSampleTasks } = useTasks();
  const { user, signOut } = useAuth();
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState(true);
  const [sounds, setSounds] = useState(true);

  const completed = tasks.filter((t) => t.status === 'completed').length;
  const xp = completed * XP_PER_TASK;
  const level = useMemo(() => computeLevel(xp), [xp]);
  const badges = useMemo(() => computeBadges(tasks), [tasks]);
  const streak = useMemo(() => computeStreak(tasks), [tasks]);

  const switchProps = { trackColor: { false: colors.beige, true: colors.sage }, thumbColor: colors.white };

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 14, paddingBottom: 150, paddingHorizontal: spacing.screen }}>
      <FadeInUp>
        <View style={styles.top}>
          <View style={styles.avatar}>
            <Mascot variant="face" size={104} animated={false} />
          </View>
          <AppText variant="h1" color={colors.forest} style={{ marginTop: 14 }}>{user?.name}</AppText>
          <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>{user?.email}</AppText>
          <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 4, textAlign: 'center', maxWidth: 260 }}>{user?.tagline}</AppText>
        </View>
      </FadeInUp>

      <FadeInUp delay={80}>
        <View style={styles.statRow}>
          {[
            ['Completed', completed, 'checkmark-done'],
            ['Level', level.level, 'ribbon-outline'],
            ['Points', xp, 'sparkles'],
          ].map(([label, value, icon]) => (
            <View key={label} style={[styles.stat, shadow.soft]}>
              <Ionicons name={icon} size={18} color="#6F8A6A" />
              <AppText variant="stat" color={colors.forest} style={{ marginTop: 6 }}>{value}</AppText>
              <AppText variant="label" color={colors.textSecondary}>{label}</AppText>
            </View>
          ))}
        </View>
      </FadeInUp>

      {/* Level + streak */}
      <FadeInUp delay={160}>
        <View style={[styles.levelCard, shadow.lifted]}>
          <View style={styles.levelHead}>
            <View style={{ flex: 1 }}>
              <AppText variant="label" color={colors.sage}>Level {level.level}</AppText>
              <AppText variant="h2" color={colors.white} style={{ marginTop: 4 }}>{level.name}</AppText>
            </View>
            <View style={styles.streak}>
              <Ionicons name="flame" size={16} color={colors.peach} />
              <AppText variant="caption" color={colors.white} style={{ marginLeft: 5, fontWeight: '700' }}>{streak} day streak</AppText>
            </View>
          </View>
          <ProgressBar progress={level.progress} height={10} color={colors.sage} trackColor="rgba(255,255,255,0.18)" style={{ marginTop: 16 }} />
          <AppText variant="caption" color="#D5DDD0" style={{ marginTop: 8 }}>{xp} / {level.max} XP</AppText>
        </View>
      </FadeInUp>

      {/* Badges */}
      <FadeInUp delay={240}>
        <AppText variant="h2" color={colors.forest} style={styles.section}>Achievements</AppText>
        <View style={styles.badgeRow}>
          <AchievementBadge badge={badges[0]} tint={BADGE_TINTS[0]} />
          <AchievementBadge badge={badges[1]} tint={BADGE_TINTS[1]} />
        </View>
        <View style={[styles.badgeRow, { marginTop: 12 }]}>
          <AchievementBadge badge={badges[2]} tint={BADGE_TINTS[2]} />
          <AchievementBadge badge={badges[3]} tint={BADGE_TINTS[3]} />
        </View>
      </FadeInUp>

      {/* Settings */}
      <FadeInUp delay={320}>
        <AppText variant="h2" color={colors.forest} style={styles.section}>Settings</AppText>
        <View style={[styles.card, shadow.soft]}>
          <SettingRow icon="notifications-outline" label="Daily reminders" right={<Switch value={notifications} onValueChange={setNotifications} {...switchProps} />} />
          <SettingRow icon="musical-notes-outline" label="Sound effects" right={<Switch value={sounds} onValueChange={setSounds} {...switchProps} />} />
          <SettingRow
            icon="refresh-outline"
            label="Load sample tasks"
            onPress={() => Alert.alert('Load sample tasks?', 'This adds 24 sample tasks to your account.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Load', onPress: loadSampleTasks }])}
            right={<Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />}
          />
          <SettingRow
            icon="log-out-outline"
            label="Log out"
            onPress={() => Alert.alert('Log out?', 'You can sign back in any time.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Log out', style: 'destructive', onPress: () => { navigation.reset({ index: 0, routes: [{ name: 'SignIn' }] }); signOut(); } }])}
            right={<Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />}
            last
          />
        </View>

        <AppText variant="h2" color={colors.forest} style={styles.section}>About PACE</AppText>
        <View style={[styles.card, shadow.soft, { padding: 18 }]}>
          <AppText variant="body" color={colors.text}>PACE helps students beat procrastination by comparing when you plan to start a task with when you actually start it. Awareness first, then progress.</AppText>
          <View style={styles.version}>
            <AppText variant="caption" color={colors.textSecondary}>App version</AppText>
            <AppText variant="caption" color={colors.forest} style={{ fontWeight: '700' }}>1.0.0</AppText>
          </View>
        </View>
      </FadeInUp>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  top: { alignItems: 'center' },
  avatar: { width: 116, height: 116, borderRadius: 58, backgroundColor: colors.sageSoft, borderWidth: 4, borderColor: colors.white, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  statRow: { flexDirection: 'row', gap: 12, marginTop: 22 },
  stat: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  levelCard: { backgroundColor: colors.forest, borderRadius: radius.xl, padding: 20, marginTop: 16 },
  levelHead: { flexDirection: 'row', alignItems: 'center' },
  streak: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.12)', paddingHorizontal: 11, paddingVertical: 7, borderRadius: 999 },
  section: { marginTop: 28, marginBottom: 14 },
  badgeRow: { flexDirection: 'row', gap: 12 },
  card: { backgroundColor: colors.white, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, paddingHorizontal: 16 },
  setting: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  settingBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  settingIcon: { width: 36, height: 36, borderRadius: 12, backgroundColor: colors.sageSoft, alignItems: 'center', justifyContent: 'center' },
  version: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
});
