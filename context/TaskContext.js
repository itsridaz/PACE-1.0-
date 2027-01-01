import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Alert } from 'react-native';
import { createDummyTasks } from '../data/dummyTasks';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

// Single place that owns the task list. Screens use these functions; the data lives in Supabase.
const TaskContext = createContext(null);

const FIELDS = {
  title: 'title', description: 'description', category: 'category', priority: 'priority',
  status: 'status', plannedAt: 'planned_at', startedAt: 'started_at', completedAt: 'completed_at',
};
// App object (camelCase) <-> database row (snake_case)
const toRow = (task) => Object.fromEntries(Object.entries(FIELDS).filter(([k]) => k in task).map(([k, col]) => [col, task[k]]));
const toTask = (row) => ({ id: row.id, ...Object.fromEntries(Object.entries(FIELDS).map(([k, col]) => [k, row[col]])) });

const fail = (error) => Alert.alert('Could not reach the server', error.message);

export function TaskProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [tasks, setTasks] = useState([]);
  const current = useRef(userId);
  current.current = userId;

  const loadTasks = useCallback(async () => {
    if (!userId) return;
    const { data, error } = await supabase.from('tasks').select('*').order('created_at', { ascending: false });
    if (current.current !== userId) return; // user changed while loading
    if (error) fail(error);
    else setTasks(data.map(toTask));
  }, [userId]);

  useEffect(() => {
    setTasks([]);
    loadTasks();
  }, [loadTasks]);

  const addTask = useCallback(async (data) => {
    const { data: row, error } = await supabase.from('tasks').insert(toRow({ status: 'pending', ...data })).select().single();
    if (error) return fail(error);
    setTasks((prev) => [toTask(row), ...prev]);
  }, []);

  const updateTask = useCallback(async (id, changes) => {
    const { data: row, error } = await supabase.from('tasks').update(toRow(changes)).eq('id', id).select().single();
    if (error) return fail(error);
    setTasks((prev) => prev.map((t) => (t.id === id ? toTask(row) : t)));
  }, []);

  const deleteTask = useCallback(async (id) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) return fail(error);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Records the CURRENT device time as the actual start time.
  const startTask = useCallback(
    (id) => updateTask(id, { status: 'started', startedAt: new Date().toISOString() }),
    [updateTask]
  );

  const completeTask = useCallback(
    (id) => {
      const task = tasks.find((t) => t.id === id);
      if (!task || task.status === 'completed') return;
      const now = new Date().toISOString();
      updateTask(id, { status: 'completed', startedAt: task.startedAt || now, completedAt: now });
    },
    [tasks, updateTask]
  );

  // Adds the sample tasks to this account (useful for the demo / viva).
  const loadSampleTasks = useCallback(async () => {
    const { error } = await supabase.from('tasks').insert(createDummyTasks().map(toRow));
    if (error) return fail(error);
    await loadTasks();
  }, [loadTasks]);

  const value = useMemo(
    () => ({ tasks, addTask, updateTask, deleteTask, startTask, completeTask, loadSampleTasks }),
    [tasks, addTask, updateTask, deleteTask, startTask, completeTask, loadSampleTasks]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export const useTasks = () => useContext(TaskContext);
