import { useState } from "react";
import { Habit } from "../data";

export function HabitsView({ habits, setHabits }: { habits: Habit[]; setHabits: (h: Habit[]) => void }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newHabitName, setNewHabitName] = useState("");
  const [newDifficulty, setNewDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [newColor, setNewColor] = useState("#2563eb");

  const colors = ["#2563eb", "#3b82f6", "#0ea5e9", "#06b6d4", "#0284c7", "#1d4ed8", "#10b981", "#f59e0b", "#ef4444"];

  const toggleDay = (hid: string, idx: number) => {
    setHabits(
      habits.map((h) => {
        if (h.id !== hid) return h;
        const log = [...h.log];
        log[idx] = !log[idx];
        const streak = computeStreak(log);
        return { ...h, log, streak };
      })
    );
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;
    const newHabit: Habit = {
      id: `h_${Date.now()}`,
      name: newHabitName.trim(),
      streak: 0,
      difficulty: newDifficulty,
      color: newColor,
      log: Array.from({ length: 30 }, () => Math.random() < 0.3), // Init some random logs
    };
    setHabits([...habits, newHabit]);
    setNewHabitName("");
    setNewDifficulty("easy");
    setNewColor("#2563eb");
    setShowAddModal(false);
  };

  const removeHabit = (id: string) => {
    setHabits(habits.filter((h) => h.id !== id));
  };

  const totalStreak = habits.reduce((s, h) => s + h.streak, 0);
  const longest = habits.length > 0 ? Math.max(...habits.map((h) => h.streak)) : 0;

  // Calculate overall completion rate
  const totalDaysLogged = habits.length * 30;
  const completedDays = habits.reduce((acc, h) => acc + h.log.filter(Boolean).length, 0);
  const completionRate = totalDaysLogged > 0 ? Math.round((completedDays / totalDaysLogged) * 100) : 0;

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-container-lowest h-full relative">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-headline font-black text-on-surface">Thói quen</h2>
            <p className="text-on-surface-variant mt-1 font-body text-sm">Habit Tracker</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-on-primary px-5 py-2.5 rounded-xl font-bold hover:bg-surface-tint transition-colors shadow-sm flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Thêm thói quen
          </button>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Stat 1 */}
          <div className="bg-surface rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-tertiary-fixed rounded-full opacity-20 group-hover:scale-110 transition-transform"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm text-on-surface-variant font-medium mb-1">Tổng streak</p>
                <p className="text-2xl font-bold text-on-surface">{totalStreak} ngày</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              </div>
            </div>
          </div>
          
          {/* Stat 2 */}
          <div className="bg-surface rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary-fixed rounded-full opacity-20 group-hover:scale-110 transition-transform"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm text-on-surface-variant font-medium mb-1">Streak dài nhất</p>
                <p className="text-2xl font-bold text-on-surface">{longest} ngày</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_events</span>
              </div>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="bg-surface rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary-fixed rounded-full opacity-20 group-hover:scale-110 transition-transform"></div>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <p className="text-sm text-on-surface-variant font-medium mb-1">Tỷ lệ hoàn thành</p>
                <p className="text-2xl font-bold text-on-surface">{completionRate}%</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-on-secondary">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
              </div>
            </div>
          </div>
        </div>

        {/* Habit Progress Card */}
        <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 class="text-lg font-bold text-on-surface">Tiến độ thói quen — 30 ngày gần nhất</h3>
            <button 
              onClick={() => setShowAddModal(true)}
              className="text-primary text-sm font-medium hover:underline flex items-center gap-1"
            >
              Thêm thói quen <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>

          <div className="overflow-x-auto pb-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr>
                  <th className="py-2 pr-4 font-medium text-sm text-on-surface-variant w-1/4 min-w-[200px]">Thói quen</th>
                  <th className="py-2 text-center font-medium text-xs text-on-surface-variant" colSpan={30}>
                    <div className="flex justify-between w-full min-w-[600px] px-2">
                      <span>Tháng trước</span>
                      <span>Hôm nay</span>
                    </div>
                  </th>
                  <th className="py-2 text-right font-medium text-sm text-on-surface-variant w-[80px]">Streak</th>
                  <th className="py-2 text-center font-medium text-sm text-on-surface-variant w-[50px]"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high">
                {habits.map((h) => (
                  <tr key={h.id} className="group hover:bg-surface-container-low/30 transition-colors">
                    <td className="py-3 pr-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: h.color }} />
                        <div className="min-w-0">
                          <p className="font-semibold text-sm text-on-surface truncate">{h.name}</p>
                          <span className="inline-block px-2 py-0.5 mt-1 bg-surface-container text-[10px] rounded font-medium text-secondary">
                            {difficultyLabel(h.difficulty)}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3" colSpan={30}>
                      <div className="flex space-x-1 min-w-[600px]">
                        {h.log.map((on, i) => (
                          <div
                            key={i}
                            onClick={() => toggleDay(h.id, i)}
                            className={`w-5 h-5 rounded hover:scale-125 transition-transform duration-200 cursor-pointer shrink-0 ${
                              on ? "" : "bg-surface-container-highest dark:bg-surface-container"
                            }`}
                            style={on ? { backgroundColor: h.color } : {}}
                            title={`Ngày ${i + 1}: ${on ? "Đã hoàn thành" : "Chưa hoàn thành"}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex items-center gap-1 text-sm font-bold text-orange-600">
                        <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
                        {h.streak}
                      </div>
                    </td>
                    <td className="py-3 text-center">
                      <button 
                        onClick={() => removeHabit(h.id)}
                        className="text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-error-container/30"
                        title="Xóa thói quen"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </td>
                  </tr>
                ))}
                {habits.length === 0 && (
                  <tr>
                    <td colSpan={33} className="py-8 text-center text-on-surface-variant text-sm">
                      Chưa có thói quen nào. Hãy nhấn "Thêm thói quen" để bắt đầu!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Heatmap & Badges Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Activity Heatmap */}
          <div className="lg:col-span-2 bg-surface rounded-xl border border-outline-variant shadow-sm p-6">
            <h3 className="text-lg font-bold text-on-surface mb-4">Bản đồ nhiệt hoạt động</h3>
            <div className="overflow-x-auto">
              <div className="min-w-[700px] flex gap-1">
                {/* 52 columns for weeks */}
                {Array.from({ length: 52 }).map((_, w) => (
                  <div key={w} className="flex flex-col gap-1">
                    {/* 7 rows for days */}
                    {Array.from({ length: 7 }).map((_, d) => {
                      // Generate semi-random deterministic shade of blue
                      const seed = (w * 7 + d) % 365;
                      const level = seed % 5 === 0 ? 0 : (seed % 7) % 5;
                      const c = level === 0 
                        ? "bg-surface-container-high" 
                        : level === 1 
                        ? "bg-primary-fixed-dim opacity-40" 
                        : level === 2 
                        ? "bg-primary-fixed-dim opacity-70" 
                        : level === 3 
                        ? "bg-primary-container opacity-80" 
                        : "bg-primary-container";
                      return (
                        <div 
                          key={d} 
                          className={`w-3 h-3 rounded-[2px] transition-colors hover:ring-1 hover:ring-primary ${c}`}
                          title={`Tuần ${w + 1}, ngày ${d + 1}: Mức độ ${level}`} 
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-end mt-4 text-xs text-on-surface-variant space-x-2">
              <span>Ít</span>
              <div className="flex space-x-1">
                <div className="w-3 h-3 rounded-[2px] bg-surface-container-high" />
                <div className="w-3 h-3 rounded-[2px] bg-primary-fixed-dim opacity-40" />
                <div className="w-3 h-3 rounded-[2px] bg-primary-fixed-dim opacity-70" />
                <div className="w-3 h-3 rounded-[2px] bg-primary-container opacity-80" />
                <div className="w-3 h-3 rounded-[2px] bg-primary-container" />
              </div>
              <span>Nhiều</span>
            </div>
          </div>

          {/* Badges Section */}
          <div className="lg:col-span-1 bg-surface rounded-xl border border-outline-variant shadow-sm p-6 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-on-surface">Huy hiệu đã đạt</h3>
              <span className="text-sm text-primary font-bold">2/4</span>
            </div>
            <div className="grid grid-cols-2 gap-4 flex-1">
              {/* Earned Badge 1 */}
              <div className="relative flex flex-col items-center justify-center p-4 rounded-xl bg-surface-container-low border-2 border-primary shadow-[0_0_15px_rgba(37,99,235,0.15)] transition-all hover:scale-105">
                <span className="text-3xl mb-2">⏰</span>
                <span className="text-xs font-bold text-on-surface text-center">Early Bird</span>
              </div>
              {/* Earned Badge 2 */}
              <div className="relative flex flex-col items-center justify-center p-4 rounded-xl bg-surface-container-low border-2 border-primary shadow-[0_0_15px_rgba(37,99,235,0.15)] transition-all hover:scale-105">
                <span className="text-3xl mb-2">📚</span>
                <span className="text-xs font-bold text-on-surface text-center">Bookworm</span>
              </div>
              {/* Locked Badge 1 */}
              <div className="relative flex flex-col items-center justify-center p-4 rounded-xl bg-surface opacity-60 border border-dashed border-outline-variant">
                <span className="text-3xl mb-2 grayscale">💎</span>
                <span className="text-xs font-medium text-on-surface-variant text-center">Diamond</span>
                <span className="material-symbols-outlined absolute top-2 right-2 text-sm text-outline">lock</span>
              </div>
              {/* Locked Badge 2 */}
              <div className="relative flex flex-col items-center justify-center p-4 rounded-xl bg-surface opacity-60 border border-dashed border-outline-variant">
                <span className="text-3xl mb-2 grayscale">🏃</span>
                <span className="text-xs font-medium text-on-surface-variant text-center">Marathon</span>
                <span className="material-symbols-outlined absolute top-2 right-2 text-sm text-outline">lock</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Add Habit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface">Thêm thói quen mới</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Tên thói quen</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Thiền 15 phút, Đọc sách..."
                  value={newHabitName}
                  onChange={(e) => setNewHabitName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary text-sm text-on-surface placeholder-on-surface-variant outline-none transition-shadow"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Độ khó</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["easy", "medium", "hard"] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setNewDifficulty(d)}
                      className={`py-2 px-3 rounded-lg text-xs font-bold border transition-all ${
                        newDifficulty === d 
                          ? "bg-primary text-on-primary border-primary shadow-sm" 
                          : "bg-surface border-outline-variant text-on-surface-variant hover:bg-surface-container-low"
                      }`}
                    >
                      {difficultyLabel(d)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 font-body">Màu sắc đại diện</label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setNewColor(c)}
                      className={`w-8 h-8 rounded-full border-2 transition-transform ${
                        newColor === c ? "scale-110 ring-2 ring-primary border-white" : "border-transparent hover:scale-105"
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-outline-variant flex justify-end gap-2 bg-surface-container-low">
              <button
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-high transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={addHabit}
                disabled={!newHabitName.trim()}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-primary text-on-primary hover:bg-surface-tint disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                Lưu thói quen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function computeStreak(log: boolean[]) {
  let s = 0;
  for (let i = log.length - 1; i >= 0; i--) {
    if (log[i]) s++;
    else break;
  }
  return s;
}

function difficultyLabel(d: "easy" | "medium" | "hard") {
  return d === "easy" ? "Dễ" : d === "medium" ? "Trung bình" : "Khó";
}

