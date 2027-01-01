// Realistic preloaded data. Dates are generated relative to "now" so the dashboard
// always shows tasks for TODAY and the statistics always cover the LAST 7 DAYS.
const at = (dayOffset, h, m = 0) => {
  const d = new Date();
  d.setDate(d.getDate() - dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
};
const plus = (date, minutes) => new Date(date.getTime() + minutes * 60000);

// status: 'pending' | 'started' | 'completed'. delay = minutes between planned and actual start.
const make = (id, title, description, category, priority, dayOffset, h, m, status, delay = 0) => {
  const planned = at(dayOffset, h, m);
  const started = status === 'pending' ? null : plus(planned, delay);
  const completed = status === 'completed' ? plus(started, 40) : null;
  return {
    id,
    title,
    description,
    category,
    priority,
    status,
    plannedAt: planned.toISOString(),
    startedAt: started ? started.toISOString() : null,
    completedAt: completed ? completed.toISOString() : null,
  };
};

export function createDummyTasks() {
  return [
    // ---- Today (6 tasks: 3 completed, 1 started, 2 pending) ----
    make('t1', 'Complete React Native Assignment', 'Finish the PACE UI screens and test them on a real phone through Expo Go.', 'University', 'High', 0, 9, 0, 'completed', 0),
    make('t2', 'Study Database Systems', 'Revise normalisation and practise five SQL join queries.', 'Study', 'Medium', 0, 11, 0, 'pending'),
    make('t3', 'Work on Final Year Project', 'Write the system design section and sketch the database tables.', 'Project', 'High', 0, 14, 0, 'started', 25),
    make('t4', 'Read Software Engineering Notes', 'Chapters on agile methods and software testing.', 'Study', 'Low', 0, 17, 0, 'pending'),
    make('t5', 'Morning Walk & Planning', 'Twenty minutes outside, then plan the top three tasks for the day.', 'Personal', 'Low', 0, 7, 30, 'completed', 2),
    make('t6', 'Reply to Group Emails', 'Answer the project group and the lab instructor.', 'University', 'Medium', 0, 10, 0, 'completed', 20),

    // ---- Previous six days (18 tasks: 15 completed, 3 missed) ----
    make('t7', 'Revise Data Structures', 'Trees and graph traversal practice.', 'Study', 'Medium', 6, 9, 30, 'completed', 0),
    make('t8', 'Gym Session', 'Upper body workout.', 'Personal', 'Low', 6, 18, 0, 'completed', 10),
    make('t9', 'Prepare Lab Report', 'Add screenshots and conclusion.', 'University', 'High', 6, 20, 0, 'completed', 5),
    make('t10', 'Write Project Proposal', 'One-page summary for the supervisor.', 'Project', 'High', 5, 10, 0, 'completed', 22),
    make('t11', 'Call Parents', 'Weekly catch-up call.', 'Personal', 'Low', 5, 19, 0, 'pending'),
    make('t12', 'Practice Algorithms', 'Sorting and searching problems.', 'Study', 'Medium', 5, 15, 30, 'completed', 15),
    make('t13', 'Mobile App Lecture Notes', 'Summarise navigation and state.', 'University', 'Medium', 4, 9, 0, 'completed', 8),
    make('t14', 'Build Login Screen', 'Design the login UI for the final project.', 'Project', 'High', 4, 13, 0, 'completed', 30),
    make('t15', 'Read Research Paper', 'Skim the paper assigned by the supervisor.', 'Study', 'Low', 4, 16, 30, 'completed', 12),
    make('t16', 'Submit Quiz Answers', 'Upload to the LMS before noon.', 'University', 'High', 3, 8, 30, 'completed', 0),
    make('t17', 'Organise Desk', 'Clear the study space.', 'Personal', 'Low', 3, 12, 0, 'pending'),
    make('t18', 'Database Practice Set', 'Past paper questions.', 'Study', 'Medium', 3, 17, 0, 'completed', 18),
    make('t19', 'Group Meeting Prep', 'Prepare progress points for the team.', 'University', 'Medium', 2, 10, 30, 'completed', 9),
    make('t20', 'Design App Mockups', 'Sketch the main screens.', 'Project', 'High', 2, 14, 30, 'completed', 14),
    make('t21', 'Evening Reading', 'Thirty pages of a novel.', 'Personal', 'Low', 2, 20, 0, 'completed', 6),
    make('t22', 'Revise OS Concepts', 'Scheduling and memory management.', 'Study', 'Medium', 1, 9, 0, 'completed', 0),
    make('t23', 'Plan Weekly Goals', 'Write goals for the week.', 'Personal', 'Medium', 1, 12, 30, 'pending'),
    make('t24', 'Test Project Build', 'Run the app on the phone and note bugs.', 'Project', 'High', 1, 16, 0, 'completed', 9),
  ];
}
