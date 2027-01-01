import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import FadeInUp from '../components/FadeInUp';
import PressableScale from '../components/PressableScale';
import ProgressBar from '../components/ProgressBar';
import StatCard from '../components/StatCard';
import WeekChart from '../components/WeekChart';
import { colors } from '../constants/colors';
import { radius, shadow, spacing } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { formatDuration } from '../utils/dateUtils';
import { computeSummary, computeTrend, computeWeek } from '../utils/stats';

function Insight({ icon, tint, accent, text }) {
  return (
    <View style={styles.insight}>
      <View style={[styles.insightIcon, { backgroundColor: tint }]}>
        <Ionicons name={icon} size={18} color={accent} />
      </View>
      <AppText variant="bodyStrong" color={colors.forest} style={{ flex: 1, marginLeft: 14 }}>{text}</AppText>
    </View>
  );
}

export default function StatisticsScreen() {
  const insets = useSafeAreaInsets();
  const { tasks } = useTasks();
  const summary = useMemo(() => computeSummary(tasks), [tasks]);
  const week = useMemo(() => computeWeek(tasks), [tasks]);
  const trend = useMemo(() => computeTrend(tasks), [tasks]);
  const [mode, setMode] = useState('tasks');
  const [selected, setSelected] = useState(6); // today
  const day = week[selected];

  const trendText = {
    improving: "You're improving compared to last week.",
    steady: 'Your starting pattern is steady this week.',
    slipping: 'Delays grew a little lately. A small first step helps.',
  }[trend];

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 14, paddingBottom: 150, paddingHorizontal: spacing.screen }}>
      <FadeInUp>
        <AppText variant="h1" color={colors.forest}>Your Progress</AppText>
        <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 4 }}>Every improvement begins with awareness.</AppText>
      </FadeInUp>

      {/* Summary cards */}
      <FadeInUp delay={80}>
        <View style={styles.row}>
          <StatCard icon="albums-outline" label="Total" value={summary.total} tint={colors.beige} />
          <StatCard icon="checkmark-done" label="Completed" value={summary.completed} tint={colors.sageSoft} accent="#4F6B4B" />
          <StatCard icon="hourglass-outline" label="Pending" value={summary.pending} tint={colors.peachSoft} accent="#B0694C" />
        </View>
        <View style={styles.row}>
          <StatCard icon="timer-outline" label="Total Delay" value={formatDuration(summary.totalDelay)} tint={colors.lavenderSoft} accent="#6E5E92" large />
          <StatCard icon="speedometer-outline" label="Average Delay" value={`${summary.avgDelay} min`} tint={colors.peachSoft} accent="#B0694C" large />
        </View>
      </FadeInUp>

      {/* Weekly chart */}
      <FadeInUp delay={160}>
        <View style={[styles.card, shadow.soft]}>
          <View style={styles.cardHead}>
            <View>
              <AppText variant="h2" color={colors.forest}>This Week</AppText>
              <AppText variant="caption" color={colors.textSecondary}>Last 7 days · tap a bar</AppText>
            </View>
            <View style={styles.toggle}>
              {[['tasks', 'Tasks'], ['delay', 'Delay']].map(([key, label]) => (
                <PressableScale key={key} onPress={() => setMode(key)} scaleTo={0.95} style={[styles.toggleItem, mode === key && { backgroundColor: colors.forest }]}>
                  <AppText variant="caption" color={mode === key ? colors.white : colors.textSecondary} style={{ fontWeight: '700' }}>{label}</AppText>
                </PressableScale>
              ))}
            </View>
          </View>

          <View style={{ marginTop: 18 }}>
            <WeekChart data={week} mode={mode} selected={selected} onSelect={setSelected} />
          </View>

          {mode === 'tasks' ? (
            <View style={styles.legend}>
              <View style={[styles.legendDot, { backgroundColor: colors.sage }]} /><AppText variant="caption" color={colors.textSecondary}>Started on time</AppText>
              <View style={[styles.legendDot, { backgroundColor: colors.peach, marginLeft: 16 }]} /><AppText variant="caption" color={colors.textSecondary}>Started late</AppText>
            </View>
          ) : (
            <View style={styles.legend}>
              <View style={[styles.legendDot, { backgroundColor: colors.lavender }]} /><AppText variant="caption" color={colors.textSecondary}>Total delay per day (minutes)</AppText>
            </View>
          )}

          {/* Selected day details */}
          <View style={styles.dayBox}>
            <AppText variant="label" color={colors.textSecondary} style={{ marginBottom: 10 }}>{day.fullName}{day.isToday ? ' · Today' : ''}</AppText>
            <View style={styles.dayRow}>
              <View style={styles.dayCell}>
                <AppText variant="h2" color={colors.forest}>{day.completed}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>Completed</AppText>
              </View>
              <View style={styles.dayCell}>
                <AppText variant="h2" color={colors.forest}>{day.onTime} / {day.late}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>On time / Late</AppText>
              </View>
              <View style={styles.dayCell}>
                <AppText variant="h2" color={colors.forest}>{formatDuration(day.delay)}</AppText>
                <AppText variant="caption" color={colors.textSecondary}>Delay · avg {day.avgDelay}m</AppText>
              </View>
            </View>
          </View>
        </View>
      </FadeInUp>

      {/* Starting habits */}
      <FadeInUp delay={240}>
        <AppText variant="h2" color={colors.forest} style={{ marginTop: 28, marginBottom: 14 }}>Your Starting Habits</AppText>
        <View style={[styles.card, shadow.soft]}>
          <View style={styles.rateHead}>
            <AppText variant="caption" color={colors.textSecondary}>On-time starts</AppText>
            <AppText variant="h3" color={colors.forest}>{summary.onTimeRate}%</AppText>
          </View>
          <ProgressBar progress={summary.onTimeRate / 100} height={10} color={colors.sage} />
          <View style={{ marginTop: 6 }}>
            <Insight icon="checkmark-circle-outline" tint={colors.sageSoft} accent="#4F6B4B" text={`You started ${summary.onTimeRate}% of your tasks on time.`} />
            <Insight icon="timer-outline" tint={colors.peachSoft} accent="#B0694C" text={`Your average starting delay is ${summary.avgDelay} minutes.`} />
            <Insight icon="trending-up-outline" tint={colors.lavenderSoft} accent="#6E5E92" text={trendText} />
          </View>
        </View>
      </FadeInUp>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, marginTop: 14 },
  card: { backgroundColor: colors.white, borderRadius: radius.xl, padding: 18, borderWidth: 1, borderColor: colors.border, marginTop: 14 },
  cardHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  toggle: { flexDirection: 'row', backgroundColor: colors.beigeSoft, borderRadius: 14, padding: 3 },
  toggleItem: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 11 },
  legend: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 14 },
  legendDot: { width: 9, height: 9, borderRadius: 5, marginRight: 6 },
  dayBox: { marginTop: 16, padding: 14, borderRadius: radius.md, backgroundColor: colors.ivory },
  dayRow: { flexDirection: 'row' },
  dayCell: { flex: 1 },
  rateHead: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  insight: { flexDirection: 'row', alignItems: 'center', paddingTop: 16 },
  insightIcon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
});
