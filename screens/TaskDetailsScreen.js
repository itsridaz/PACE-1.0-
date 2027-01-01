import React, { useCallback, useRef, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import FadeInUp from '../components/FadeInUp';
import Mascot from '../components/Mascot';
import ScreenHeader from '../components/ScreenHeader';
import StatusBadge from '../components/StatusBadge';
import SuccessOverlay from '../components/SuccessOverlay';
import { getCategory } from '../constants/categories';
import { colors } from '../constants/colors';
import { radius, shadow, spacing } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { formatDateShort, formatDuration, formatTime, minutesBetween } from '../utils/dateUtils';
import { GRACE_MINUTES, getDelay } from '../utils/stats';

function InfoBox({ icon, label, date, time }) {
  return (
    <View style={styles.infoBox}>
      <View style={styles.infoLabel}>
        <Ionicons name={icon} size={14} color={colors.textSecondary} />
        <AppText variant="label" color={colors.textSecondary} style={{ marginLeft: 6 }}>{label}</AppText>
      </View>
      <AppText variant="h2" color={time ? colors.forest : colors.textSecondary} style={{ marginTop: 8 }}>{time || 'Not yet'}</AppText>
      <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: 2 }}>{date || 'Waiting to start'}</AppText>
    </View>
  );
}

export default function TaskDetailsScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { tasks, startTask, completeTask, deleteTask } = useTasks();
  const found = tasks.find((t) => t.id === route.params.taskId);
  // Keep the last known task so the screen doesn't go blank while it slides away after a delete.
  const lastRef = useRef(found);
  if (found) lastRef.current = found;
  const task = found || lastRef.current;
  const [success, setSuccess] = useState(false);
  const hideSuccess = useCallback(() => setSuccess(false), []);

  if (!task) return null;
  const cat = getCategory(task.category);
  const delay = getDelay(task);
  const started = delay !== null;
  const onTime = started && delay <= GRACE_MINUTES;
  const nowDelay = minutesBetween(task.plannedAt, new Date());

  // PIP's message depends on what happened
  let mood = 'happy';
  let message = 'Starting is the hardest part. You can do this!';
  if (task.status === 'completed') {
    mood = 'celebrate';
    message = 'Task complete! I am so proud of you. Every finish builds momentum.';
  } else if (started && delay > GRACE_MINUTES) {
    message = "Don't worry about the delay. What matters is that you started!";
  } else if (started) {
    message = "Right on time. That's the PACE spirit!";
  } else if (nowDelay > GRACE_MINUTES) {
    message = "The planned time has passed, but it's never too late to begin.";
  }

  const confirmDelete = () =>
    Alert.alert('Delete this task?', 'This cannot be undone.', [
      { text: 'Keep it', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: insets.bottom + 40, paddingHorizontal: spacing.screen }}>
        <ScreenHeader title="Task Details" onBack={() => navigation.goBack()} rightIcon="create-outline" onRight={() => navigation.navigate('AddEditTask', { taskId: task.id })} />

        {/* Title card */}
        <FadeInUp>
          <View style={[styles.hero, shadow.soft]}>
            <View style={styles.heroTop}>
              <View style={[styles.catChip, { backgroundColor: cat.tint }]}>
                <Ionicons name={cat.icon} size={15} color={cat.accent} />
                <AppText variant="caption" color={cat.accent} style={{ marginLeft: 6, fontWeight: '700' }}>{task.category}</AppText>
              </View>
              <StatusBadge task={task} />
            </View>
            <AppText variant="h1" color={colors.forest} style={{ marginTop: 16 }}>{task.title}</AppText>
            <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 8 }}>{task.description || 'No description added.'}</AppText>
            <View style={styles.prio}>
              <Ionicons name="flag-outline" size={14} color={colors.textSecondary} />
              <AppText variant="caption" color={colors.textSecondary} style={{ marginLeft: 6 }}>{task.priority} priority</AppText>
            </View>
          </View>
        </FadeInUp>

        {/* Planned vs actual */}
        <FadeInUp delay={80}>
          <View style={styles.twoCol}>
            <InfoBox icon="calendar-outline" label="Planned Start" date={formatDateShort(task.plannedAt)} time={formatTime(task.plannedAt)} />
            <InfoBox icon="flash-outline" label="Actual Start" date={started ? formatDateShort(task.startedAt) : null} time={started ? formatTime(task.startedAt) : null} />
          </View>
        </FadeInUp>

        {/* Delay card */}
        <FadeInUp delay={160}>
          <View style={[styles.delay, { backgroundColor: !started ? colors.beigeSoft : onTime ? colors.sageSoft : colors.peachSoft }]}>
            <View style={[styles.delayIcon, { backgroundColor: !started ? colors.beige : onTime ? colors.sage : colors.peach }]}>
              <Ionicons name={onTime ? 'checkmark-done' : 'hourglass-outline'} size={22} color={colors.forest} />
            </View>
            <View style={{ flex: 1, marginLeft: 14 }}>
              <AppText variant="label" color={colors.textSecondary}>Starting Delay</AppText>
              {started ? (
                <>
                  <AppText variant="h1" color={colors.forest} style={{ marginTop: 2 }}>{delay <= 0 ? (delay === 0 ? 'On the dot' : `${Math.abs(delay)} min early`) : formatDuration(delay)}</AppText>
                  <AppText variant="caption" color={colors.textSecondary}>{onTime ? `Within your ${GRACE_MINUTES}-minute window. Well done!` : 'Later than planned. Awareness is the first step.'}</AppText>
                </>
              ) : (
                <>
                  <AppText variant="h2" color={colors.forest} style={{ marginTop: 4 }}>Not started yet</AppText>
                  <AppText variant="caption" color={colors.textSecondary}>
                    {nowDelay > 0 ? `Starting now would record a ${formatDuration(nowDelay)} delay.` : `Planned to start in ${formatDuration(-nowDelay)}.`}
                  </AppText>
                </>
              )}
            </View>
          </View>
        </FadeInUp>

        {/* PIP message */}
        <FadeInUp delay={240}>
          <View style={styles.pipRow}>
            <Mascot size={86} mood={mood} />
            <View style={[styles.bubble, shadow.soft]}>
              <AppText variant="bodyStrong" color={colors.forest}>{message}</AppText>
            </View>
          </View>
        </FadeInUp>

        {/* Actions */}
        <View style={{ marginTop: 22, gap: 12 }}>
          {task.status === 'pending' ? <CustomButton title="Start Task" icon="play" onPress={() => startTask(task.id)} /> : null}
          {task.status !== 'completed' ? (
            <CustomButton
              title="Mark as Completed"
              icon="checkmark-circle-outline"
              variant={task.status === 'started' ? 'primary' : 'secondary'}
              onPress={() => {
                completeTask(task.id);
                setSuccess(true);
              }}
            />
          ) : null}
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <CustomButton title="Edit Task" icon="create-outline" variant="soft" style={{ flex: 1 }} onPress={() => navigation.navigate('AddEditTask', { taskId: task.id })} />
            <CustomButton title="Delete" icon="trash-outline" variant="danger" style={{ flex: 1 }} onPress={confirmDelete} />
          </View>
        </View>
      </ScrollView>
      {success ? <SuccessOverlay onDone={hideSuccess} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.white, borderRadius: radius.xl, padding: 20, borderWidth: 1, borderColor: colors.border },
  heroTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  catChip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999 },
  prio: { flexDirection: 'row', alignItems: 'center', marginTop: 16, paddingTop: 14, borderTopWidth: 1, borderTopColor: colors.border },
  twoCol: { flexDirection: 'row', gap: 12, marginTop: 14 },
  infoBox: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 16, borderWidth: 1, borderColor: colors.border },
  infoLabel: { flexDirection: 'row', alignItems: 'center' },
  delay: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.xl, padding: 18, marginTop: 14 },
  delayIcon: { width: 50, height: 50, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  pipRow: { flexDirection: 'row', alignItems: 'center', marginTop: 18 },
  bubble: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: 16, marginLeft: 8, borderWidth: 1, borderColor: colors.border },
});
