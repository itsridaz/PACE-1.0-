import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppText from '../components/AppText';
import CustomButton from '../components/CustomButton';
import FadeInUp from '../components/FadeInUp';
import PressableScale from '../components/PressableScale';
import ScreenHeader from '../components/ScreenHeader';
import { CATEGORIES, PRIORITIES } from '../constants/categories';
import { colors } from '../constants/colors';
import { fonts, radius, spacing } from '../constants/theme';
import { useTasks } from '../context/TaskContext';
import { formatDateShort, formatTime } from '../utils/dateUtils';

// Default planned time = the next full hour.
const nextHour = () => {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  return d;
};

// One screen for BOTH "create" and "edit" (edit mode receives a taskId and pre-fills the form).
export default function AddEditTaskScreen({ navigation, route }) {
  const insets = useSafeAreaInsets();
  const { tasks, addTask, updateTask } = useTasks();
  const editing = route.params?.taskId ? tasks.find((t) => t.id === route.params.taskId) : null;

  const [title, setTitle] = useState(editing?.title || '');
  const [description, setDescription] = useState(editing?.description || '');
  const [category, setCategory] = useState(editing?.category || 'Study');
  const [priority, setPriority] = useState(editing?.priority || 'Medium');
  const [planned, setPlanned] = useState(() => (editing ? new Date(editing.plannedAt) : nextHour()));
  const [picker, setPicker] = useState(null); // 'date' | 'time' | null
  const [error, setError] = useState('');

  const onPick = (_event, selected) => {
    if (Platform.OS === 'android') setPicker(null);
    setPlanned((prev) => {
      const d = new Date(prev);
      if (picker === 'date') d.setFullYear(selected.getFullYear(), selected.getMonth(), selected.getDate());
      else d.setHours(selected.getHours(), selected.getMinutes(), 0, 0);
      return d;
    });
  };

  const save = () => {
    if (!title.trim()) {
      setError('Please give your task a title.');
      return;
    }
    const data = { title: title.trim(), description: description.trim(), category, priority, plannedAt: planned.toISOString() };
    if (editing) updateTask(editing.id, data);
    else addTask(data);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.ivory }} behavior="padding">
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingTop: insets.top + 10, paddingBottom: insets.bottom + 40, paddingHorizontal: spacing.screen }}>
        <ScreenHeader title={editing ? 'Edit Task' : 'New Task'} onBack={() => navigation.goBack()} />
        <FadeInUp>
          <AppText variant="h1" color={colors.forest}>{editing ? 'Edit your task' : 'Create a Task'}</AppText>
          <AppText variant="body" color={colors.textSecondary} style={{ marginTop: 4, marginBottom: 22 }}>A little planning goes a long way.</AppText>
        </FadeInUp>

        <FadeInUp delay={60}>
          <AppText variant="label" color={colors.textSecondary} style={styles.label}>Task Title</AppText>
          <TextInput
            value={title}
            onChangeText={(t) => {
              setTitle(t);
              if (error) setError('');
            }}
            placeholder="What do you want to accomplish?"
            placeholderTextColor="#B2B5AE"
            style={[styles.input, !!error && styles.inputError]}
          />
          {error ? (
            <View style={styles.errorRow}>
              <Ionicons name="alert-circle" size={15} color={colors.danger} />
              <AppText variant="caption" color={colors.danger} style={{ marginLeft: 5 }}>{error}</AppText>
            </View>
          ) : null}

          <AppText variant="label" color={colors.textSecondary} style={styles.label}>Description</AppText>
          <TextInput
            value={description}
            onChangeText={setDescription}
            placeholder="Add a few details about your task..."
            placeholderTextColor="#B2B5AE"
            multiline
            style={[styles.input, styles.multiline]}
          />
        </FadeInUp>

        <FadeInUp delay={120}>
          <AppText variant="label" color={colors.textSecondary} style={styles.label}>Category</AppText>
          <View style={styles.chips}>
            {CATEGORIES.map((c) => {
              const on = c.key === category;
              return (
                <PressableScale key={c.key} onPress={() => setCategory(c.key)} scaleTo={0.95} style={[styles.chip, on && { backgroundColor: colors.forest, borderColor: colors.forest }]}>
                  <Ionicons name={c.icon} size={16} color={on ? colors.white : c.accent} />
                  <AppText variant="caption" color={on ? colors.white : colors.text} style={{ marginLeft: 6, fontWeight: '600' }}>{c.key}</AppText>
                </PressableScale>
              );
            })}
          </View>

          <View style={styles.twoCol}>
            <View style={{ flex: 1 }}>
              <AppText variant="label" color={colors.textSecondary} style={styles.label}>Planned Date</AppText>
              <PressableScale onPress={() => setPicker('date')} style={styles.picker}>
                <Ionicons name="calendar-outline" size={19} color={colors.forest} />
                <AppText variant="bodyStrong" color={colors.forest} style={{ marginLeft: 10 }}>{formatDateShort(planned)}</AppText>
              </PressableScale>
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label" color={colors.textSecondary} style={styles.label}>Start Time</AppText>
              <PressableScale onPress={() => setPicker('time')} style={styles.picker}>
                <Ionicons name="time-outline" size={19} color={colors.forest} />
                <AppText variant="bodyStrong" color={colors.forest} style={{ marginLeft: 10 }}>{formatTime(planned)}</AppText>
              </PressableScale>
            </View>
          </View>

          {picker ? (
            <View>
              <DateTimePicker value={planned} mode={picker} is24Hour={false} display={Platform.OS === 'ios' ? 'spinner' : 'default'} onValueChange={onPick} onDismiss={() => setPicker(null)} />
              {Platform.OS === 'ios' ? <CustomButton title="Done" variant="soft" onPress={() => setPicker(null)} style={{ marginTop: 8 }} /> : null}
            </View>
          ) : null}

          <AppText variant="label" color={colors.textSecondary} style={styles.label}>Priority</AppText>
          <View style={styles.segment}>
            {PRIORITIES.map((p) => {
              const on = p.key === priority;
              return (
                <PressableScale key={p.key} onPress={() => setPriority(p.key)} scaleTo={0.96} containerStyle={{ flex: 1 }} style={[styles.segItem, on && { backgroundColor: p.bg }]}>
                  <AppText variant="bodyStrong" color={on ? p.fg : colors.textSecondary}>{p.key}</AppText>
                </PressableScale>
              );
            })}
          </View>
        </FadeInUp>

        <View style={{ marginTop: 30, gap: 12 }}>
          <CustomButton title="Save Task" icon="checkmark" onPress={save} />
          <CustomButton title="Cancel" variant="secondary" onPress={() => navigation.goBack()} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  label: { marginTop: 18, marginBottom: 8 },
  input: { backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border, paddingHorizontal: 16, height: 54, fontFamily: fonts.medium, fontSize: 15, color: colors.text },
  inputError: { borderColor: colors.danger, backgroundColor: '#FFFAF9' },
  multiline: { height: 104, paddingTop: 14, textAlignVertical: 'top' },
  errorRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14, height: 42, borderRadius: 21, backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border },
  twoCol: { flexDirection: 'row', gap: 12 },
  picker: { flexDirection: 'row', alignItems: 'center', height: 54, paddingHorizontal: 14, backgroundColor: colors.white, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.border },
  segment: { flexDirection: 'row', backgroundColor: colors.beigeSoft, borderRadius: radius.md, padding: 4 },
  segItem: { height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
});
