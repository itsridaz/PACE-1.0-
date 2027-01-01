# PACE – Make starting your superpower.

Productivity and procrastination-tracking mobile app with a Supabase backend.
Built with **React Native + Expo (JavaScript)**. Meet **PIP**, the mascot, drawn entirely in code (SVG), so there are no image downloads.

## 1. Run the project

1. Extract the ZIP (right-click > Extract All). You will get a folder called `PACE`.
2. Open the folder in VS Code (File > Open Folder > `PACE`).
3. Open the VS Code terminal (Terminal > New Terminal) and run:

```bash
npm install
npx expo start
```

4. Install **Expo Go** from the Google Play Store on your phone.
5. Phone and laptop must be on the **same Wi-Fi**. Scan the QR code shown in the terminal with Expo Go.
   (If Wi-Fi blocks it, use `npx expo start --tunnel`.)

### If Expo Go says "project is incompatible with this version"
This project uses **Expo SDK 58** (latest when it was built). Your Expo Go app must support the same SDK. Update Expo Go from the Play Store. If your Expo Go is older, run `npx expo install expo@latest` and then `npx expo install --fix` to match your version.

## 2. What is inside (architecture for viva)

```
App.js                     Loads fonts, wraps the app in providers (Auth + Task)
navigation/AppNavigator.js Stack: Splash > Onboarding > SignIn / SignUp > Main > TaskDetails / AddEditTask
context/TaskContext.js     ONE place that holds the task list (React Context + useState)
context/AuthContext.js     Supabase sign up / sign in / sign out
lib/                       Supabase client and config
supabase/schema.sql        Database table and security rules
data/dummyTasks.js         24 sample tasks (generated relative to today's date)
utils/stats.js             All statistics/XP/levels/badges are CALCULATED from the tasks
utils/dateUtils.js         Date/time formatting helpers
constants/                 colors.js, theme.js (fonts, spacing, shadows), categories.js
components/                Reusable UI: Mascot, TaskCard, StatCard, ProgressRing, WeekChart ...
screens/                   Splash, Onboarding, SignIn, SignUp, Main (tabs), Home, Statistics, Profile,
                           AddEditTask, TaskDetails
```

### Key ideas
- **State management:** `TaskContext` stores the task list. Every screen reads it with `useTasks()`. When you add, edit, start or complete a task, the whole app (dashboard, progress ring, statistics) updates instantly. All updates are *immutable* (new arrays/objects, never changing the old ones).
- **Core feature (procrastination tracking):** each task has `plannedAt` and `startedAt`. Delay = `startedAt - plannedAt` in minutes (`getDelay` in `utils/stats.js`). Starting within **15 minutes** of the plan counts as "on time".
- **Statistics are not hard-coded:** totals, average delay, on-time %, weekly chart, trend, XP, level, streak and badges are all computed from your tasks.
- **Navigation:** React Navigation native stack. The three tabs (Home / Statistics / Profile) live inside `MainScreen` with a custom floating bottom bar.
- **Add and Edit share one screen:** if a `taskId` is passed, the form is pre-filled (edit mode).
- **Animations:** React Native `Animated` API only (splash sequence, floating PIP, press-scale buttons, fade-in cards, animated progress ring/bar, chart growth, success overlay).
- **Gamification (light layer):** 25 XP per completed task, levels, streak, 4 achievement badges.

### Backend (Supabase)
- Sign up / sign in use Supabase Auth; the session stays on the device.
- Tasks are stored in the `tasks` table with Row Level Security, so each user sees only their own.
- Setup: create a Supabase project, run `supabase/schema.sql` in the SQL Editor, turn off **Confirm email** (Authentication > Sign In / Providers > Email), then put the project URL and anon key in `lib/supabaseConfig.js`.

### Build the APK
```bash
npx eas-cli@latest login
npx eas-cli@latest build -p android --profile preview
```

## 3. Testing status (honest note)
- The project was **bundled successfully for Android** with `npx expo export` (all imports and dependencies resolve) and the statistics logic was checked with a script.
- It was **not run on a physical phone or emulator** in the build environment, so please test it in Expo Go and tell me if anything looks off.

## 4. Dependencies
expo, react-native, @react-navigation/native, @react-navigation/native-stack, react-native-screens, react-native-safe-area-context, react-native-svg, @react-native-community/datetimepicker, @expo/vector-icons, expo-font, @expo-google-fonts/plus-jakarta-sans, @supabase/supabase-js, @react-native-async-storage/async-storage.
