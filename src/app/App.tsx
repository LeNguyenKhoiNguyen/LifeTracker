import { useState } from "react";
import { SidebarNav, View } from "./components/sidebar-nav";
import { Topbar } from "./components/topbar";
import { Dashboard } from "./components/dashboard";
import { TasksView } from "./components/tasks-view";
import { HabitsView } from "./components/habits-view";
import { CalendarView } from "./components/calendar-view";
import { JournalView } from "./components/journal-view";
import { CountdownView } from "./components/countdown-view";
import { StatsView } from "./components/stats-view";
import { AdminView } from "./components/admin-view";
import { initialTasks, initialHabits, initialJournal, initialCountdowns, initialEvents } from "./data";

const titles: Record<View, { t: string; s: string }> = {
  dashboard: { t: "Tổng quan", s: "Bảng điều khiển" },
  tasks: { t: "Công việc", s: "To-do List" },
  habits: { t: "Thói quen", s: "Habit Tracker" },
  calendar: { t: "Lịch", s: "Calendar" },
  journal: { t: "Nhật ký", s: "Journal" },
  countdown: { t: "Đếm ngược", s: "Countdown" },
  stats: { t: "Thống kê", s: "Analytics" },
  admin: { t: "Quản trị", s: "Admin" },
};

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [tasks, setTasks] = useState(initialTasks);
  const [habits, setHabits] = useState(initialHabits);
  const [journal, setJournal] = useState(initialJournal);
  const [countdowns, setCountdowns] = useState(initialCountdowns);
  const [events, setEvents] = useState(initialEvents);

  const xp = 1245;
  const level = Math.floor(xp / 100) + 1;
  const badges = 5;

  const toggleTask = (id: string) =>
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  const addTask = (title: string, category: string, priority: "low" | "med" | "high", duration: string) => {
    const newTask: Task = {
      id: `t_${Date.now()}`,
      title,
      done: false,
      category,
      priority,
      due: "2026-05-05", // today
      duration,
    };
    setTasks([newTask, ...tasks]);
  };

  return (
    <div className="size-full flex bg-slate-50">
      <SidebarNav view={view} onChange={setView} level={level} xp={xp} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Topbar title={titles[view].t} subtitle={titles[view].s} badges={badges} />
        <div className="flex-1 min-h-0">
          {view === "dashboard" && (
            <Dashboard
              tasks={tasks}
              habits={habits}
              countdowns={countdowns}
              onToggle={toggleTask}
              onAddTask={addTask}
              onViewChange={setView}
            />
          )}
          {view === "tasks" && <TasksView tasks={tasks} setTasks={setTasks} />}
          {view === "habits" && <HabitsView habits={habits} setHabits={setHabits} />}
          {view === "calendar" && <CalendarView events={events} setEvents={setEvents} />}
          {view === "journal" && <JournalView entries={journal} setEntries={setJournal} />}
          {view === "countdown" && <CountdownView items={countdowns} setItems={setCountdowns} />}
          {view === "stats" && <StatsView />}
          {view === "admin" && <AdminView />}
        </div>
      </div>
    </div>
  );
}
