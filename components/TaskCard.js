import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AppText from './AppText';
import FadeInUp from './FadeInUp';
import PressableScale from './PressableScale';
import StatusBadge from './StatusBadge';
import { colors } from '../constants/colors';
import { getCategory } from '../constants/categories';
import { radius, shadow } from '../constants/theme';
import { formatTime } from '../utils/dateUtils';
import { delayText } from '../utils/stats';

export default function TaskCard({ task, onPress, index = 0 }) {
  const cat = getCategory(task.category);
  const done = task.status === 'completed';
  return (
    <FadeInUp delay={index * 70}>
      <PressableScale onPress={onPress} style={[styles.card, shadow.soft]}>
        <View style={styles.top}>
          <View style={[styles.icon, { backgroundColor: cat.tint }]}>
            <Ionicons name={cat.icon} size={20} color={cat.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="h3" numberOfLines={2} color={done ? colors.textSecondary : colors.text} style={done && styles.struck}>
              {task.title}
            </AppText>
            <AppText variant="caption" color={colors.textSecondary} style={{ marginTop: 3 }}>{task.category}</AppText>
          </View>
        </View>
        <View style={styles.bottom}>
          <View style={styles.timeRow}>
            <Ionicons name="time-outline" size={15} color={colors.textSecondary} />
            <AppText variant="caption" color={colors.textSecondary} style={{ marginLeft: 5 }}>Planned {formatTime(task.plannedAt)}</AppText>
          </View>
          <StatusBadge task={task} />
        </View>
        {task.startedAt ? (
          <View style={styles.actual}>
            <Ionicons name="flash" size={13} color={colors.forest} />
            <AppText variant="caption" color={colors.forest} style={{ marginLeft: 5 }}>
              Started {formatTime(task.startedAt)} · {delayText(task)}
            </AppText>
          </View>
        ) : null}
      </PressableScale>
    </FadeInUp>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.white, borderRadius: radius.lg, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border },
  top: { flexDirection: 'row', alignItems: 'center' },
  icon: { width: 46, height: 46, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  struck: { textDecorationLine: 'line-through' },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 },
  timeRow: { flexDirection: 'row', alignItems: 'center' },
  actual: { flexDirection: 'row', alignItems: 'center', marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: colors.border },
});
