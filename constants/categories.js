import { colors } from './colors';

// Category -> icon + tint. Used by TaskCard, Add/Edit screen and Details screen.
export const CATEGORIES = [
  { key: 'Study', icon: 'book-outline', tint: colors.lavenderSoft, accent: '#6E5E92' },
  { key: 'University', icon: 'school-outline', tint: colors.sageSoft, accent: '#4F6B4B' },
  { key: 'Personal', icon: 'leaf-outline', tint: colors.peachSoft, accent: '#B0694C' },
  { key: 'Project', icon: 'rocket-outline', tint: colors.beige, accent: colors.forest },
  { key: 'Other', icon: 'shapes-outline', tint: colors.beigeSoft, accent: '#7A715F' },
];

export const getCategory = (key) => CATEGORIES.find((c) => c.key === key) || CATEGORIES[4];

export const PRIORITIES = [
  { key: 'Low', bg: colors.sage, fg: colors.forest },
  { key: 'Medium', bg: colors.peach, fg: colors.forest },
  { key: 'High', bg: colors.forest, fg: colors.white },
];
