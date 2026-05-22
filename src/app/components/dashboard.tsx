import { Task, Habit, Countdown } from "../data";

function daysUntil(date: string) {
  const d = new Date(date);
  const today = new Date(2026, 4, 5);
  return Math.max(0, Math.ceil((d.getTime() - today.getTime()) / 86400000));
}

function getCategoryIcon(cat: string) {
  switch (cat) {
    case "Học tập": return "school";
    case "Sức khỏe": return "fitness_center";
    case "Công việc": return "work";
    case "Phát triển": return "trending_up";
    default: return "person";
  }
}

function getPriorityBadge(priority: "low" | "med" | "high") {
  switch (priority) {
    case "high":
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-error/10 text-error flex items-center gap-1 select-none">
          <span className="material-symbols-outlined text-[12px] font-bold">priority_high</span> Cao
        </span>
      );
    case "med":
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-700 flex items-center gap-1 select-none">
          <span className="material-symbols-outlined text-[12px] font-bold">signal_cellular_alt_2_bar</span> Trung bình
        </span>
      );
    default:
      return (
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-slate-100 text-slate-500 flex items-center gap-1 select-none">
          <span className="material-symbols-outlined text-[12px] font-bold">keyboard_double_arrow_down</span> Thấp
        </span>
      );
  }
}

export function Dashboard({
  tasks,
  habits,
  countdowns,
  onToggle,
  onAddTask,
  onViewChange,
}: {
  tasks: Task[];
  habits: Habit[];
  countdowns: Countdown[];
  onToggle: (id: string) => void;
  onAddTask?: (title: string, category: string, priority: "low" | "med" | "high", duration: string) => void;
  onViewChange?: (view: "dashboard" | "tasks" | "habits" | "calendar" | "journal" | "countdown" | "stats" | "admin") => void;
}) {
  const todayTasks = tasks.filter((t) => t.due === "2026-05-05");
  const completed = todayTasks.filter((t) => t.done).length;
  const completion = todayTasks.length ? Math.round((completed / todayTasks.length) * 100) : 0;
  const maxStreak = habits.length ? Math.max(...habits.map((h) => h.streak)) : 0;

  const handleApplyTemplate = (title: string, category: string, priority: "low" | "med" | "high", duration: string) => {
    if (onAddTask) {
      onAddTask(title, category, priority, duration);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-container-lowest h-full">
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
        
        {/* Hero Banner */}
        <section className="relative rounded-xl overflow-hidden p-8 flex flex-col md:flex-row md:items-center justify-between shadow-sm bg-white border border-outline-variant/10">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-tertiary-container/5 -z-10"></div>
          <div className="z-10 mb-4 md:mb-0">
            <h2 className="text-3xl font-headline font-bold text-on-surface mb-2">Chào buổi sáng, Nam 👋</h2>
            <p className="text-on-surface-variant text-sm">
              Hôm nay bạn có <span className="font-semibold text-primary">{todayTasks.length - completed} công việc</span> và <span className="font-semibold text-primary">{habits.length} thói quen</span> cần hoàn thành.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 z-10">
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-xl flex items-center gap-2 border border-white/50 shadow-sm text-sm">
              <span className="material-symbols-outlined text-primary font-semibold select-none">military_tech</span>
              <span className="font-bold text-on-surface">+45 XP</span>
            </div>
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-xl flex items-center gap-2 border border-white/50 shadow-sm text-sm">
              <span className="material-symbols-outlined text-tertiary font-semibold select-none">local_fire_department</span>
              <span className="font-bold text-on-surface">Chuỗi {maxStreak} ngày</span>
            </div>
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-xl flex items-center gap-2 border border-white/50 shadow-sm text-sm">
              <span className="material-symbols-outlined text-primary font-semibold select-none">donut_large</span>
              <span className="font-bold text-on-surface">Hoàn thành {completion}%</span>
            </div>
          </div>
        </section>

        {/* KPI Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-primary/10 rounded-lg text-primary flex items-center justify-center">
                <span className="material-symbols-outlined select-none">task_alt</span>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">Hôm nay</span>
            </div>
            <h3 className="text-sm font-label text-on-surface-variant mb-1">Công việc hoàn thành</h3>
            <p className="text-2xl font-headline font-bold text-on-surface">{completed}<span className="text-lg text-outline">/{todayTasks.length}</span></p>
            <div className="w-full bg-surface-container mt-3 rounded-full h-1.5 overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${completion}%` }}></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-tertiary/10 rounded-lg text-tertiary flex items-center justify-center">
                <span className="material-symbols-outlined select-none">repeat</span>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">Hiện tại</span>
            </div>
            <h3 className="text-sm font-label text-on-surface-variant mb-1">Chuỗi thói quen</h3>
            <p className="text-2xl font-headline font-bold text-on-surface">{maxStreak} <span className="text-base font-normal text-on-surface-variant">ngày</span></p>
            <p className="text-xs text-tertiary font-medium mt-2 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">trending_up</span> Tốt hơn tuần trước
            </p>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-primary/10 rounded-lg text-primary flex items-center justify-center">
                <span className="material-symbols-outlined select-none">flag</span>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">Tuần này</span>
            </div>
            <h3 className="text-sm font-label text-on-surface-variant mb-1">Mục tiêu tuần</h3>
            <p className="text-2xl font-headline font-bold text-on-surface">68%</p>
            <div className="w-full bg-surface-container mt-3 rounded-full h-1.5 flex overflow-hidden">
              <div className="bg-primary h-full" style={{ width: "40%" }}></div>
              <div className="bg-tertiary/50 h-full" style={{ width: "28%" }}></div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-outline-variant/30 hover:shadow-md transition-all duration-200">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-secondary/10 rounded-lg text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined select-none">bolt</span>
              </div>
              <span className="text-xs font-semibold px-2 py-1 bg-surface-container-high rounded text-on-surface-variant">So với T7</span>
            </div>
            <h3 className="text-sm font-label text-on-surface-variant mb-1">Năng suất</h3>
            <p className="text-2xl font-headline font-bold text-primary">+12%</p>
            <div className="mt-2 h-8 w-full flex items-end gap-1 opacity-70">
              <div className="w-1/6 bg-surface-variant h-1/3 rounded-t-sm"></div>
              <div className="w-1/6 bg-surface-variant h-1/2 rounded-t-sm"></div>
              <div className="w-1/6 bg-surface-variant h-2/3 rounded-t-sm"></div>
              <div className="w-1/6 bg-surface-variant h-1/2 rounded-t-sm"></div>
              <div className="w-1/6 bg-primary/40 h-5/6 rounded-t-sm animate-pulse"></div>
              <div className="w-1/6 bg-primary h-full rounded-t-sm"></div>
            </div>
          </div>
        </section>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column: Tasks & Templates */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Today's Tasks */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/30">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-headline font-bold text-on-surface">Công việc hôm nay</h3>
                <button
                  onClick={() => onViewChange && onViewChange("tasks")}
                  className="text-primary hover:bg-primary/5 px-2.5 py-1 rounded-md transition-colors text-sm font-medium"
                >
                  Xem tất cả
                </button>
              </div>
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {todayTasks.length === 0 ? (
                  <p className="text-center text-on-surface-variant text-sm py-8">Bạn không có công việc nào hôm nay!</p>
                ) : (
                  todayTasks.map((t) => (
                    <div
                      key={t.id}
                      onClick={() => onToggle(t.id)}
                      className="flex items-center gap-4 p-3.5 rounded-xl hover:bg-surface-container-low transition-all border border-transparent hover:border-outline-variant/20 group cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        readOnly
                        className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className={t.done ? "text-on-surface-variant font-medium line-through" : "text-on-surface font-semibold truncate"}>
                            {t.title}
                          </span>
                          {getPriorityBadge(t.priority)}
                        </div>
                        <div className="flex items-center gap-3 text-xs text-outline">
                          <span className="flex items-center gap-1 select-none">
                            <span className="material-symbols-outlined text-[14px]">{getCategoryIcon(t.category)}</span>
                            {t.category}
                          </span>
                          <span className="flex items-center gap-1 select-none">
                            <span className="material-symbols-outlined text-[14px]">schedule</span>
                            {t.duration}
                          </span>
                        </div>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 p-1 text-outline hover:text-primary transition-all rounded">
                        <span className="material-symbols-outlined select-none text-base">more_vert</span>
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Templates */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/30 overflow-hidden relative">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <h3 className="text-lg font-headline font-bold text-on-surface">Tạo nhanh từ mẫu</h3>
                <p className="text-sm text-on-surface-variant mb-6">Nhấn để thêm nhanh một công việc phổ biến</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => handleApplyTemplate("Thủ tục buổi sáng routine 🌅", "Cá nhân", "low", "30m")}
                    className="flex items-center justify-between p-3 rounded-xl border border-outline-variant/20 bg-surface-container-low hover:bg-primary/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Morning Routine 🌅</p>
                      <p className="text-[10px] text-outline">30m • Cá nhân • Thấp</p>
                    </div>
                    <span className="material-symbols-outlined text-primary scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all select-none">add_circle</span>
                  </button>

                  <button
                    onClick={() => handleApplyTemplate("Học Pomodoro tập trung ⏱️", "Học tập", "high", "25m")}
                    className="flex items-center justify-between p-3 rounded-xl border border-outline-variant/20 bg-surface-container-low hover:bg-primary/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Pomodoro Study ⏱️</p>
                      <p className="text-[10px] text-outline">25m • Học tập • Cao</p>
                    </div>
                    <span className="material-symbols-outlined text-primary scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all select-none">add_circle</span>
                  </button>

                  <button
                    onClick={() => handleApplyTemplate("Đánh giá tổng kết tuần 📊", "Công việc", "med", "1h")}
                    className="flex items-center justify-between p-3 rounded-xl border border-outline-variant/20 bg-surface-container-low hover:bg-primary/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Weekly Review 📊</p>
                      <p className="text-[10px] text-outline">1h • Công việc • Trung bình</p>
                    </div>
                    <span className="material-symbols-outlined text-primary scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all select-none">add_circle</span>
                  </button>

                  <button
                    onClick={() => handleApplyTemplate("Chạy bộ ngoài trời rèn luyện 🏃", "Sức khỏe", "med", "45m")}
                    className="flex items-center justify-between p-3 rounded-xl border border-outline-variant/20 bg-surface-container-low hover:bg-primary/10 hover:border-primary/30 transition-all group"
                  >
                    <div className="text-left">
                      <p className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Healthy Lifestyle 🏃</p>
                      <p className="text-[10px] text-outline">45m • Sức khỏe • Trung bình</p>
                    </div>
                    <span className="material-symbols-outlined text-primary scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all select-none">add_circle</span>
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Habits & Events */}
          <div className="space-y-6">
            
            {/* Today's Habits */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/30">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-headline font-bold text-on-surface">Thói quen hôm nay</h3>
                <button
                  onClick={() => onViewChange && onViewChange("habits")}
                  className="text-primary hover:bg-primary/5 px-2.5 py-1 rounded-md transition-colors text-sm font-medium"
                >
                  Chi tiết
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 max-h-[380px] overflow-y-auto pr-1">
                {habits.slice(0, 6).map((h) => {
                  const difficultyLabels: Record<string, string> = {
                    easy: "Dễ",
                    medium: "Vừa",
                    hard: "Khó",
                  };
                  const difficultyColors: Record<string, string> = {
                    easy: "bg-green-100 text-green-700",
                    medium: "bg-blue-100 text-blue-700",
                    hard: "bg-red-100 text-red-700",
                  };

                  let iconName = "repeat";
                  if (h.name.includes("nước")) iconName = "water_drop";
                  else if (h.name.includes("Thiền")) iconName = "self_improvement";
                  else if (h.name.includes("thể dục") || h.name.includes("chạy")) iconName = "fitness_center";
                  else if (h.name.includes("Đọc")) iconName = "menu_book";
                  else if (h.name.includes("từ vựng")) iconName = "translate";
                  else if (h.name.includes("Ngủ")) iconName = "bedtime";

                  return (
                    <div key={h.id} className="bg-surface-container-low p-3 rounded-xl border border-outline-variant/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="material-symbols-outlined select-none shrink-0" style={{ color: h.color }}>
                            {iconName}
                          </span>
                          <span className="text-sm font-bold truncate text-on-surface">{h.name}</span>
                        </div>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${difficultyColors[h.difficulty]}`}>
                          {difficultyLabels[h.difficulty]}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-on-surface-variant mb-1.5">
                        <span>Chuỗi {h.streak} ngày</span>
                        <span>{h.streak}/30 ngày</span>
                      </div>
                      <div className="w-full bg-surface-container rounded-full h-1.5 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-500" style={{ backgroundColor: h.color, width: `${Math.min(100, (h.streak / 30) * 100)}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-outline-variant/30">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-headline font-bold text-on-surface">Sự kiện sắp tới</h3>
                <button
                  onClick={() => onViewChange && onViewChange("countdown")}
                  className="text-primary hover:bg-primary/5 px-2.5 py-1 rounded-md transition-colors text-sm font-medium"
                >
                  Xem thêm
                </button>
              </div>
              <div className="space-y-4">
                {countdowns.slice(0, 4).map((c) => {
                  const days = daysUntil(c.date);
                  // Dynamic background tones for countdown circles
                  const styleColor = c.color;
                  return (
                    <div key={c.id} className="flex items-center gap-4 group cursor-pointer">
                      <div
                        className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-sm text-white shrink-0 group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: styleColor }}
                      >
                        <span className="text-lg font-black leading-none">{days}</span>
                        <span className="text-[9px] font-bold uppercase mt-0.5">Ngày</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                          {c.title}
                        </h4>
                        <p className="text-xs text-outline flex items-center gap-1 mt-0.5">
                          <span className="material-symbols-outlined text-[14px] select-none">event</span>
                          {c.date}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
