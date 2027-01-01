import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import FadeInUp from '../components/FadeInUp';
import Mascot from '../components/Mascot';
import PressableScale from '../components/PressableScale';
import ProgressRing from '../components/ProgressRing';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';
import { colors } from '../constants/colors';
import { radius, shadow, spacing } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import { formatDateLong, formatDateShort, getGreeting } from '../utils/dateUtils';
import { XP_PER_TASK, computeStreak, getTodayTasks } from '../utils/stats';

function motivation(p) {
  if (p === 0) return 'A fresh start awaits. Begin with one small step.';
  if (p < 50) return 'Nice start. Keep the momentum going!';
  if (p < 75) return "You're halfway there. Keep going!";
  if (p < 100) return 'Almost there. Finish strong!';
  return 'All done! Take a moment to celebrate.';
}

export default function HomeScreen({ navigation, onOpenProfile }) {
  const insets = useSafeAreaInsets();
  const { tasks } = useTasks();
  const { user } = useAuth();
  const today = useMemo(() => getTodayTasks(tasks), [tasks]);
  // Tasks planned after today, soonest first (the list above only holds today's).
  const upcoming = useMemo(() => {
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    return tasks.filter((t) => new Date(t.plannedAt) > endOfToday && !today.includes(t)).sort((a, b) => new Date(a.plannedAt) - new Date(b.plannedAt));
  }, [tasks, today]);
  const done = today.filter((t) => t.status === 'completed').length;
  const pending = today.length - done;
  const percent = today.length ? Math.round((done / today.length) * 100) : 0;
  const streak = useMemo(() => computeStreak(tasks), [tasks]);
  const xp = tasks.filter((t) => t.status === 'completed').length * XP_PER_TASK;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 14, paddingBottom: 190, paddingHorizontal: spacing.screen }}>
        {/* Header */}
        <FadeInUp>
          <View style={styles.header}>
            <View style={{ flex: 1, paddingRight: 12 }}>
              <AppText variant="label" color={colors.textSecondary}>{formatDateLong(new Date())}</AppText>
              <AppText variant="h1" color={colors.forest} style={{ marginTop: 6 }}>{getGreeting()}, {user?.firstName}!</AppText>
              <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 2 }}>Ready to make today count?</AppText>
            </View>
            <PressableScale onPress={onOpenProfile} style={styles.avatar}>
              <Mascot variant="face" size={52} animated={false} />
            </PressableScale>
          </View>
          <View style={styles.pills}>
            <View style={[styles.pill, { backgroundColor: colors.peachSoft }]}>
              <Ionicons name="flame" size={14} color="#B0694C" />
              <AppText variant="caption" color="#8A4F38" style={styles.pillText}>{streak} day streak</AppText>
            </View>
            <View style={[styles.pill, { backgroundColor: colors.lavenderSoft }]}>
              <Ionicons name="sparkles" size={14} color="#6E5E92" />
              <AppText variant="caption" color="#55467A" style={styles.pillText}>{xp} XP</AppText>
            </View>
          </View>
        </FadeInUp>

        {/* PIP message */}
        <FadeInUp delay={80}>
          <View style={styles.pipRow}>
            <Mascot size={92} />
            <View style={[styles.bubble, shadow.soft]}>
              <View style={styles.tail} />
              <AppText variant="bodyStrong" color={colors.forest}>Hey {user?.firstName}! Let's make today productive, one small step at a time.</AppText>
            </View>
          </View>
        </FadeInUp>

        {/* Summary cards */}
        <FadeInUp delay={160}>
          <View style={styles.statRow}>
            <StatCard icon="list" label="Today's Tasks" value={today.length} tint={colors.beige} accent={colors.forest} />
            <StatCard icon="checkmark-done" label="Completed" value={done} tint={colors.sageSoft} accent="#4F6B4B" />
            <StatCard icon="hourglass-outline" label="Pending" value={pending} tint={colors.peachSoft} accent="#B0694C" />
          </View>
        </FadeInUp>

        {/* Daily progress */}
        <FadeInUp delay={240}>
          <View style={[styles.progressCard, shadow.lifted]}>
            <ProgressRing progress={percent / 100} size={104} stroke={11} color={colors.sage}>
              <AppText variant="h2" color={colors.white}>{percent}%</AppText>
            </ProgressRing>
            <View style={{ flex: 1, marginLeft: 18 }}>
              <AppText variant="label" color={colors.sage}>Your Daily Progress</AppText>
              <AppText variant="h2" color={colors.white} style={{ marginTop: 6 }}>{percent}% completed</AppText>
              <AppText variant="body" color="#D5DDD0" style={{ marginTop: 4 }}>{motivation(percent)}</AppText>
            </View>
          </View>
        </FadeInUp>

        {/* Today's focus */}
        <View style={styles.sectionHead}>
          <AppText variant="h2" color={colors.forest}>Today's Focus</AppText>
          <AppText variant="caption" color={colors.textSecondary}>{today.length} tasks</AppText>
        </View>
        {today.length === 0 ? (
          <View style={styles.empty}>
            <Mascot size={110} mood="thinking" />
            <AppText variant="h3" color={colors.forest} style={{ marginTop: 8 }}>Nothing planned yet</AppText>
            <AppText variant="body" color={colors.textSecondary} style={{ textAlign: 'center', marginTop: 4 }}>Add your first task and plan when you will start it.</AppText>
          </View>
        ) : (
          today.map((task, i) => <TaskCard key={task.id} task={task} index={i} onPress={() => navigation.navigate('TaskDetails', { taskId: task.id })} />)
        )}

        {upcoming.length > 0 ? (
          <>
            <View style={styles.sectionHead}>
              <AppText variant="h2" color={colors.forest}>Upcoming</AppText>
              <AppText variant="caption" color={colors.textSecondary}>{upcoming.length} tasks</AppText>
            </View>
            {upcoming.map((task, i) => (
              <View key={task.id}>
                <AppText variant="label" color={colors.textSecondary} style={{ marginBottom: 6 }}>{formatDateShort(task.plannedAt)}</AppText>
                <TaskCard task={task} index={i} onPress={() => navigation.navigate('TaskDetails', { taskId: task.id })} />
              </View>
            ))}
          </>
        ) : null}
      </ScrollView>

      {/* Floating Add Task button (sits above the bottom navigation) */}
      <View pointerEvents="box-none" style={[styles.fabWrap, { bottom: Math.max(insets.bottom, 12) + 96 }]}>
        <PressableScale onPress={() => navigation.navigate('AddEditTask')} style={[styles.fab, shadow.lifted]}>
          <Ionicons name="add" size={24} color={colors.white} />
          <AppText variant="button" color={colors.white} style={{ marginLeft: 6 }}>Add Task</AppText>
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start' },
  avatar: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.sageSoft, borderWidth: 2, borderColor: colors.white, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  pills: { flexDirection: 'row', gap: 8, marginTop: 14 },
  pill: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999 },
  pillText: { marginLeft: 5, fontWeight: '700' },
  pipRow: { flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  bubble: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 16, marginLeft: 8, borderWidth: 1, borderColor: colors.border },
  tail: { position: 'absolute', left: -7, top: '50%', marginTop: -7, width: 14, height: 14, backgroundColor: colors.white, borderLeftWidth: 1, borderBottomWidth: 1, borderColor: colors.border, transform: [{ rotate: '45deg' }] },
  statRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  progressCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.forest, borderRadius: radius.xl, padding: 20, marginTop: 14 },
  sectionHead: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 28, marginBottom: 14 },
  empty: { alignItems: 'center', backgroundColor: colors.white, borderRadius: radius.lg, padding: 24, borderWidth: 1, borderColor: colors.border },
  fabWrap: { position: 'absolute', right: spacing.screen, left: spacing.screen, alignItems: 'flex-end' },
  fab: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.forest, height: 52, paddingHorizontal: 20, borderRadius: 26 },
});
