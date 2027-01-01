// All analytics are CALCULATED from the task list (nothing is hard-coded).
import { addDays, formatDuration, getWeekdayName, isSameDay, minutesBetween, startOfDay, WEEKDAYS_SHORT } from './dateUtils';

export const GRACE_MINUTES = 15; // starting within 15 minutes of the plan counts as "on time"

// Minutes between planned and actual start (negative = started early). null if not started.
export const getDelay = (task) => (task.startedAt ? minutesBetween(task.plannedAt, task.startedAt) : null);
export const isOnTime = (task) => !!task.startedAt && getDelay(task) <= GRACE_MINUTES;
export const delayText = (task) => {
  const d = getDelay(task);
  if (d === null) return '';
  if (d < 0) return `${Math.abs(d)} min early`;
  if (d === 0) return 'right on time';
  return `${d} min late`;
};

// Today = planned for today, or actually started / completed today.
export const getTodayTasks = (tasks, now = new Date()) =>
  tasks.filter((t) => [t.plannedAt, t.startedAt, t.completedAt].some((d) => d && isSameDay(d, now))).sort((a, b) => new Date(a.plannedAt) - new Date(b.plannedAt));

export function computeSummary(tasks) {
  const completed = tasks.filter((t) => t.status === 'completed');
  const started = tasks.filter((t) => t.startedAt);
  const delays = started.map((t) => Math.max(0, getDelay(t)));
  const totalDelay = delays.reduce((a, b) => a + b, 0);
  const delayed = delays.filter((d) => d > 0);
  return {
    total: tasks.length,
    completed: completed.length,
    pending: tasks.length - completed.length,
    totalDelay,
    avgDelay: delayed.length ? Math.round(totalDelay / delayed.length) : 0,
    onTimeCount: started.filter(isOnTime).length,
    startedCount: started.length,
    onTimeRate: started.length ? Math.round((started.filter(isOnTime).length / started.length) * 100) : 0,
  };
}

// Last 7 days (oldest -> today)
export function computeWeek(tasks, now = new Date()) {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const date = addDays(startOfDay(now), -i);
    const dayTasks = tasks.filter((t) => isSameDay(t.plannedAt, date));
    const completed = tasks.filter((t) => t.status === 'completed' && isSameDay(t.completedAt, date));
    const onTime = completed.filter(isOnTime).length;
    const started = tasks.filter((t) => t.startedAt && isSameDay(t.startedAt, date));
    const delay = started.reduce((s, t) => s + Math.max(0, getDelay(t)), 0);
    const delayed = started.filter((t) => getDelay(t) > 0).length;
    days.push({
      label: WEEKDAYS_SHORT[date.getDay()],
      fullName: getWeekdayName(date),
      isToday: i === 0,
      total: dayTasks.length,
      completed: completed.length,
      onTime,
      late: completed.length - onTime,
      delay,
      avgDelay: delayed ? Math.round(delay / delayed) : 0,
    });
  }
  return days;
}

// Compare average delay of the last 3 days with the 4 days before that.
export function computeTrend(tasks, now = new Date()) {
  const avg = (from, to) => {
    const list = tasks.filter((t) => {
      if (!t.startedAt) return false;
      const diff = Math.round((startOfDay(now) - startOfDay(t.startedAt)) / 86400000);
      return diff >= from && diff <= to;
    });
    if (!list.length) return null;
    return list.reduce((s, t) => s + Math.max(0, getDelay(t)), 0) / list.length;
  };
  const recent = avg(0, 2);
  const earlier = avg(3, 6);
  if (recent === null || earlier === null) return 'steady';
  if (recent < earlier - 0.5) return 'improving';
  if (recent > earlier + 0.5) return 'slipping';
  return 'steady';
}

// ---------- Gamification ----------
export const XP_PER_TASK = 25;
const LEVELS = [
  { level: 1, name: 'Fresh Starter', min: 0, max: 150 },
  { level: 2, name: 'Habit Seeker', min: 150, max: 300 },
  { level: 3, name: 'Consistency Builder', min: 300, max: 600 },
  { level: 4, name: 'Momentum Maker', min: 600, max: 1000 },
  { level: 5, name: 'Start Master', min: 1000, max: 1600 },
];

export function computeLevel(xp) {
  const lvl = LEVELS.find((l) => xp < l.max) || LEVELS[LEVELS.length - 1];
  return { ...lvl, xp, progress: Math.min(1, (xp - lvl.min) / (lvl.max - lvl.min)) };
}

export function computeStreak(tasks, now = new Date()) {
  const hasDone = (offset) => tasks.some((t) => t.status === 'completed' && isSameDay(t.completedAt, addDays(now, -offset)));
  let i = hasDone(0) ? 0 : 1;
  let streak = 0;
  while (i < 365 && hasDone(i)) {
    streak++;
    i++;
  }
  return streak;
}

export function computeBadges(tasks) {
  const s = computeSummary(tasks);
  const early = tasks.some((t) => t.startedAt && getDelay(t) <= 0);
  return [
    { id: 'first', name: 'First Step', desc: 'Complete your first task', icon: 'footsteps-outline', unlocked: s.completed >= 1, current: Math.min(s.completed, 1), target: 1 },
    { id: 'early', name: 'Early Bird', desc: 'Start a task on or before its planned time', icon: 'sunny-outline', unlocked: early, current: early ? 1 : 0, target: 1 },
    { id: 'star', name: 'Consistency Star', desc: 'Start 10 tasks on time', icon: 'star-outline', unlocked: s.onTimeCount >= 10, current: Math.min(s.onTimeCount, 10), target: 10 },
    { id: 'focus', name: 'Focus Champion', desc: 'Complete 20 tasks', icon: 'trophy-outline', unlocked: s.completed >= 20, current: Math.min(s.completed, 20), target: 20 },
  ];
}

export { formatDuration };
