import { useEffect, useMemo, useState } from "react";
import { Task, categories as initialCategories } from "../data";

const PAGE_SIZE = 5;
const TODAY = "2026-05-05";

type TimerState = { elapsed: number; running: boolean; startedAt?: number };

function getCategoryIcon(cat: string) {
  switch (cat) {
    case "Học tập": return "school";
    case "Sức khỏe": return "fitness_center";
    case "Công việc": return "work";
    case "Phát triển": return "trending_up";
    default: return "person";
  }
}

function formatTime(ms: number) {
  const s = Math.floor(ms / 1000);
  const hh = String(Math.floor(s / 3600)).padStart(2, "0");
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const ss = String(s % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
}

export function TasksView({ tasks, setTasks }: { tasks: Task[]; setTasks: (t: Task[]) => void }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const [pri, setPri] = useState<string>("all");
  const [status, setStatus] = useState<string>("all");
  const [pageA, setPageA] = useState(0);
  const [pageB, setPageB] = useState(0);
  const [newTitle, setNewTitle] = useState("");
  const [timers, setTimers] = useState<Record<string, TimerState>>({});
  const [categories, setCategories] = useState<string[]>(initialCategories);
  const [, setTick] = useState(0);

  // Keep timers ticking if any is running
  useEffect(() => {
    const anyRunning = Object.values(timers).some((t) => t.running);
    if (!anyRunning) return;
    const interval = setInterval(() => setTick((x) => x + 1), 1000);
    return () => clearInterval(interval);
  }, [timers]);

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      if (q && !t.title.toLowerCase().includes(q.toLowerCase())) return false;
      if (cat !== "all" && t.category !== cat) return false;
      if (pri !== "all" && t.priority !== pri) return false;
      if (status === "done" && !t.done) return false;
      if (status === "todo" && t.done) return false;
      return true;
    });
  }, [tasks, q, cat, pri, status]);

  const todayTasks = filtered.filter((t) => !t.endDate && t.due === TODAY);
  const multiTasks = filtered.filter((t) => t.endDate);

  const toggle = (id: string) => {
    const cur = tasks.find((t) => t.id === id);
    if (!cur) return;
    const willBeDone = !cur.done;
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: willBeDone } : t)));
    
    // Stop running timer on completion
    if (willBeDone) {
      setTimers((prev) => {
        const t = prev[id];
        if (!t) return prev;
        const elapsed = t.running && t.startedAt ? t.elapsed + (Date.now() - t.startedAt) : t.elapsed;
        return { ...prev, [id]: { elapsed, running: false } };
      });
    }
  };

  const setPriority = (id: string, p: "low" | "med" | "high") => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, priority: p } : t)));
  };

  const remove = (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id));
    setTimers((prev) => {
      const n = { ...prev };
      delete n[id];
      return n;
    });
  };

  const add = (multi: boolean) => {
    if (!newTitle.trim()) return;
    const base: Task = {
      id: `t${Date.now()}`,
      title: newTitle,
      done: false,
      category: "Cá nhân",
      priority: "med",
      due: TODAY,
      duration: "30m",
    };
    setTasks([multi ? { ...base, endDate: "2026-05-30" } : base, ...tasks]);
    setNewTitle("");
  };

  const applyTemplate = (title: string, category: string, priority: "low" | "med" | "high", duration: string) => {
    const newTask: Task = {
      id: `t${Date.now()}`,
      title,
      done: false,
      category,
      priority,
      due: TODAY,
      duration,
    };
    setTasks([newTask, ...tasks]);
  };

  const startTimer = (id: string) => {
    setTimers((prev) => {
      const cur = prev[id] ?? { elapsed: 0, running: false };
      return { ...prev, [id]: { elapsed: cur.elapsed, running: true, startedAt: Date.now() } };
    });
  };

  const pauseTimer = (id: string) => {
    setTimers((prev) => {
      const cur = prev[id];
      if (!cur || !cur.running || !cur.startedAt) return prev;
      const elapsed = cur.elapsed + (Date.now() - cur.startedAt);
      return { ...prev, [id]: { elapsed, running: false } };
    });
  };

  const totalPagesToday = Math.max(1, Math.ceil(todayTasks.length / PAGE_SIZE));
  const totalPagesMulti = Math.max(1, Math.ceil(multiTasks.length / PAGE_SIZE));

  const slicedTodayTasks = todayTasks.slice(pageA * PAGE_SIZE, (pageA + 1) * PAGE_SIZE);
  const slicedMultiTasks = multiTasks.slice(pageB * PAGE_SIZE, (pageB + 1) * PAGE_SIZE);

  return (
    <div className="flex-1 flex flex-col h-full relative overflow-hidden bg-surface-container-lowest">
      <main className="flex-1 p-8 overflow-y-auto custom-scrollbar">
        
        {/* Page Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-headline font-bold text-on-surface tracking-tight">Công việc</h1>
            <p className="text-on-surface-variant mt-1 text-sm font-medium">To-do List & Quản lý thời gian</p>
          </div>
          <span className="bg-primary/10 text-primary text-xs font-black uppercase px-3 py-1.5 rounded-full select-none">
            {filtered.length} Công việc
          </span>
        </div>

        {/* Task Insertion Card */}
        <div className="bg-white rounded-xl shadow-sm border border-outline-variant/30 p-2 mb-8 flex items-center gap-2 transition-all focus-within:ring-2 focus-within:ring-primary/20">
          <div className="pl-3 flex items-center justify-center">
            <span className="material-symbols-outlined text-outline select-none">add_task</span>
          </div>
          <input
            className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline text-sm font-medium outline-none py-3 px-1"
            placeholder="Gõ việc cần làm và ấn Enter..."
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add(false)}
          />
          <div className="flex items-center gap-2 pr-2">
            <button
              onClick={() => add(false)}
              className="bg-primary hover:bg-primary/95 text-on-primary px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-sm flex items-center gap-2 transform active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px] select-none">today</span>
              Trong ngày
            </button>
            <button
              onClick={() => add(true)}
              className="border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary bg-transparent px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 transform active:scale-95"
            >
              <span className="material-symbols-outlined text-[20px] select-none">date_range</span>
              Nhiều ngày
            </button>
          </div>
        </div>

        {/* Popular Templates */}
        <div className="mb-10">
          <h3 className="text-lg font-headline font-bold text-on-surface mb-5">Mẫu công việc phổ biến</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Morning Routine */}
            <div className="bg-white rounded-xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Morning Routine 🌅</h4>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-slate-100 text-slate-600">Thấp</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-5">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">person</span> Cá nhân</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">schedule</span> 30m</span>
                </div>
              </div>
              <button
                onClick={() => applyTemplate("Thủ tục buổi sáng routine 🌅", "Cá nhân", "low", "30m")}
                className="w-full py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] select-none">add_circle</span> Áp dụng
              </button>
            </div>

            {/* Pomodoro Study */}
            <div className="bg-white rounded-xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Pomodoro Study ⏱️</h4>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-error/10 text-error">Cao</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-5">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">school</span> Học tập</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">schedule</span> 25m</span>
                </div>
              </div>
              <button
                onClick={() => applyTemplate("Học Pomodoro tập trung ⏱️", "Học tập", "high", "25m")}
                className="w-full py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] select-none">add_circle</span> Áp dụng
              </button>
            </div>

            {/* Weekly Review */}
            <div className="bg-white rounded-xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Weekly Review 📊</h4>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-amber-100 text-amber-700">TB</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-5">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">work</span> Công việc</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">schedule</span> 1h</span>
                </div>
              </div>
              <button
                onClick={() => applyTemplate("Đánh giá tổng kết tuần 📊", "Công việc", "med", "1h")}
                className="w-full py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] select-none">add_circle</span> Áp dụng
              </button>
            </div>

            {/* Healthy Lifestyle */}
            <div className="bg-white rounded-xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md transition-shadow group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors">Healthy Lifestyle 🏃</h4>
                  <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-amber-100 text-amber-700">TB</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-on-surface-variant mb-5">
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">fitness_center</span> Sức khỏe</span>
                  <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-[16px] select-none">schedule</span> 45m</span>
                </div>
              </div>
              <button
                onClick={() => applyTemplate("Chạy bộ ngoài trời rèn luyện 🏃", "Sức khỏe", "med", "45m")}
                className="w-full py-2 bg-primary text-on-primary rounded-lg text-xs font-bold hover:bg-primary/95 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] select-none">add_circle</span> Áp dụng
              </button>
            </div>

          </div>
        </div>

        {/* Filters and Search Row */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="relative bg-white border border-outline-variant/40 rounded-xl flex items-center px-4 py-2 min-w-[240px] shadow-sm focus-within:ring-2 focus-within:ring-primary/20">
            <span className="material-symbols-outlined text-outline text-[20px] mr-2 select-none">search</span>
            <input
              className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full outline-none p-0"
              placeholder="Tìm kiếm công việc..."
              type="text"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPageA(0);
                setPageB(0);
              }}
            />
          </div>

          <div className="relative">
            <select
              className="appearance-none bg-white border border-outline-variant/40 pl-4 pr-10 py-2 rounded-xl text-sm font-bold text-on-surface hover:bg-surface-container transition-colors shadow-sm outline-none cursor-pointer"
              value={cat}
              onChange={(e) => {
                setCat(e.target.value);
                setPageA(0);
                setPageB(0);
              }}
            >
              <option value="all">Tất cả danh mục</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none select-none">expand_more</span>
          </div>

          {/* Priority Tabs */}
          <div className="flex bg-white border border-outline-variant/40 rounded-xl p-1 shadow-sm select-none">
            <button
              onClick={() => { setPri("all"); setPageA(0); setPageB(0); }}
              className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all ${pri === "all" ? "bg-primary text-on-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              Tất cả
            </button>
            <button
              onClick={() => { setPri("high"); setPageA(0); setPageB(0); }}
              className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${pri === "high" ? "bg-error text-on-error" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              <div className={`w-2 h-2 rounded-full ${pri === "high" ? "bg-white" : "bg-error"}`}></div> Cao
            </button>
            <button
              onClick={() => { setPri("med"); setPageA(0); setPageB(0); }}
              className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${pri === "med" ? "bg-amber-500 text-white" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              <div className={`w-2 h-2 rounded-full ${pri === "med" ? "bg-white" : "bg-amber-500"}`}></div> Trung bình
            </button>
            <button
              onClick={() => { setPri("low"); setPageA(0); setPageB(0); }}
              className={`px-4 py-1.5 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${pri === "low" ? "bg-slate-500 text-white" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              <div className={`w-2 h-2 rounded-full ${pri === "low" ? "bg-white" : "bg-slate-400"}`}></div> Thấp
            </button>
          </div>

          {/* Status filter Select */}
          <div className="relative ml-auto">
            <select
              className="appearance-none bg-white border border-outline-variant/40 pl-4 pr-10 py-2 rounded-xl text-sm font-bold text-on-surface hover:bg-surface-container transition-colors shadow-sm outline-none cursor-pointer"
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPageA(0);
                setPageB(0);
              }}
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="todo">Chưa hoàn thành</option>
              <option value="done">Đã hoàn thành</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-outline pointer-events-none select-none">expand_more</span>
          </div>
        </div>

        {/* Bento Grid Layout for Lists */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start mb-12">
          
          {/* Daily Tasks Card */}
          <section className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-outline-variant/20 flex items-center justify-between bg-slate-50/50">
              <h2 className="font-headline font-bold text-on-surface flex items-center gap-3">
                <span className="material-symbols-outlined text-amber-500 font-bold text-[24px] select-none" style={{ fontVariationSettings: "'FILL' 1" }}>wb_sunny</span>
                Công việc trong ngày
              </h2>
              <span className="bg-primary/10 text-primary text-[11px] font-black uppercase px-3 py-1 rounded-full select-none">
                {todayTasks.length} công việc
              </span>
            </div>
            
            <div className="p-2 space-y-1 min-h-[300px]">
              {slicedTodayTasks.length === 0 ? (
                <div className="text-center py-20 text-on-surface-variant text-sm">Không có công việc nào</div>
              ) : (
                slicedTodayTasks.map((t) => {
                  const tm = timers[t.id] ?? { elapsed: 0, running: false };
                  const live = tm.running && tm.startedAt ? tm.elapsed + (Date.now() - tm.startedAt) : tm.elapsed;
                  const isRunning = tm.running;

                  return (
                    <div
                      key={t.id}
                      className="group flex items-center gap-4 p-4 rounded-xl hover:bg-surface-container-low transition-all border border-transparent hover:border-outline-variant/20"
                    >
                      <input
                        type="checkbox"
                        checked={t.done}
                        onChange={() => toggle(t.id)}
                        className="w-5 h-5 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1.5 flex-wrap">
                          <p
                            onClick={() => toggle(t.id)}
                            className={`text-sm font-bold cursor-pointer truncate transition-colors ${t.done ? "text-on-surface-variant line-through font-medium" : "text-on-surface hover:text-primary"}`}
                          >
                            {t.title}
                          </p>
                          {t.priority === "high" && (
                            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-error/10 text-error select-none">Cao</span>
                          )}
                          {t.priority === "med" && (
                            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-amber-100 text-amber-700 select-none">Vừa</span>
                          )}
                          {t.priority === "low" && (
                            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-slate-100 text-slate-500 select-none">Thấp</span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-outline font-medium">
                          <span className="flex items-center gap-1.5 select-none">
                            <span className="material-symbols-outlined text-[16px]">{getCategoryIcon(t.category)}</span>
                            {t.category}
                          </span>
                          <span className="flex items-center gap-1.5 select-none">
                            <span className="material-symbols-outlined text-[16px]">schedule</span>
                            dự kiến: {t.duration}
                          </span>
                          {live > 0 && (
                            <span className={`font-mono font-bold ${isRunning ? "text-primary animate-pulse" : "text-on-surface-variant"}`}>
                              Đã chạy: {formatTime(live)}
                            </span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        {t.done ? (
                          <div className="flex items-center gap-1 text-green-600 font-bold text-xs pr-2 select-none">
                            <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                            Xong
                          </div>
                        ) : isRunning ? (
                          <button
                            onClick={() => pauseTimer(t.id)}
                            className="w-10 h-10 rounded-full bg-amber-500 hover:bg-amber-600 text-white flex items-center justify-center transition-all shadow-sm transform hover:scale-105 active:scale-95"
                            title="Tạm dừng pomodoro"
                          >
                            <span className="material-symbols-outlined text-[24px] select-none">pause</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => startTimer(t.id)}
                            className="w-10 h-10 rounded-full bg-surface-container-high text-on-surface hover:bg-primary hover:text-on-primary flex items-center justify-center transition-all shadow-sm transform hover:scale-105 active:scale-95"
                            title="Bắt đầu pomodoro"
                          >
                            <span className="material-symbols-outlined text-[24px] select-none">play_arrow</span>
                          </button>
                        )}
                        <button
                          onClick={() => remove(t.id)}
                          className="p-2 rounded-full text-outline hover:text-error hover:bg-error/10 transition-colors opacity-0 group-hover:opacity-100"
                          title="Xóa công việc"
                        >
                          <span className="material-symbols-outlined text-[20px] select-none">delete</span>
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination Today */}
            {totalPagesToday > 1 && (
              <div className="px-6 py-4 border-t border-outline-variant/10 flex items-center justify-between select-none">
                <span className="text-xs text-on-surface-variant font-medium">Trang {pageA + 1} / {totalPagesToday}</span>
                <div className="flex gap-1.5">
                  <button
                    disabled={pageA === 0}
                    onClick={() => setPageA(pageA - 1)}
                    className="p-1.5 border border-outline-variant rounded-md hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-sm select-none">chevron_left</span>
                  </button>
                  <button
                    disabled={pageA >= totalPagesToday - 1}
                    onClick={() => setPageA(pageA + 1)}
                    className="p-1.5 border border-outline-variant rounded-md hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-sm select-none">chevron_right</span>
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Multi-day Tasks Card */}
          <section className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-outline-variant/20 overflow-hidden flex flex-col">
            <div className="px-6 py-5 border-b border-outline-variant/20 flex items-center justify-between bg-slate-50/50">
              <h2 className="font-headline font-bold text-on-surface flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-[24px] select-none">calendar_month</span>
                Công việc nhiều ngày
              </h2>
              <button
                onClick={() => add(true)}
                className="w-8 h-8 rounded-full hover:bg-surface-container-high flex items-center justify-center text-primary transition-colors border border-outline-variant/20"
                title="Tạo việc nhiều ngày"
              >
                <span className="material-symbols-outlined text-[20px] select-none">add</span>
              </button>
            </div>
            
            <div className="p-5 space-y-4 min-h-[300px]">
              {slicedMultiTasks.length === 0 ? (
                <div className="text-center py-20 text-on-surface-variant text-sm">Không có công việc nhiều ngày</div>
              ) : (
                slicedMultiTasks.map((t) => {
                  const tm = timers[t.id] ?? { elapsed: 0, running: false };
                  const live = tm.running && tm.startedAt ? tm.elapsed + (Date.now() - tm.startedAt) : tm.elapsed;
                  const isRunning = tm.running;

                  return (
                    <div
                      key={t.id}
                      className="bg-surface-bright border border-outline-variant/30 rounded-xl p-5 hover:border-primary transition-colors group flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={t.done}
                            onChange={() => toggle(t.id)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary border-outline-variant cursor-pointer"
                          />
                          <h3 className={`text-sm font-bold leading-tight truncate ${t.done ? "text-on-surface-variant line-through font-medium" : "text-on-surface"}`}>
                            {t.title}
                          </h3>
                        </div>
                        {t.priority === "high" ? (
                          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-error/10 text-error select-none">Cao</span>
                        ) : (
                          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full bg-amber-100 text-amber-700 select-none">TB</span>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-4">
                        <div className="flex justify-between items-center text-outline text-xs font-bold select-none">
                          <span className="flex items-center gap-1">
                            <span className="material-symbols-outlined text-[16px]">{getCategoryIcon(t.category)}</span>
                            {t.category}
                          </span>
                          {live > 0 && (
                            <span className={`font-mono font-bold ${isRunning ? "text-primary animate-pulse" : "text-on-surface-variant"}`}>
                              Đã chạy: {formatTime(live)}
                            </span>
                          )}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 bg-surface-container text-on-surface-variant text-[11px] font-black px-3 py-1.5 rounded-lg select-none">
                            <span className="material-symbols-outlined text-[16px]">event</span>
                            Đến: {t.endDate}
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] font-bold text-outline uppercase tracking-wider select-none">{t.duration} dự kiến</span>
                            
                            {t.done ? (
                              <div className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center shadow-sm select-none">
                                <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                              </div>
                            ) : isRunning ? (
                              <button
                                onClick={() => pauseTimer(t.id)}
                                className="w-9 h-9 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform"
                                title="Tạm dừng"
                              >
                                <span className="material-symbols-outlined text-[20px] select-none">pause</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => startTimer(t.id)}
                                className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform"
                                title="Chạy pomodoro"
                              >
                                <span className="material-symbols-outlined text-[20px] select-none">play_arrow</span>
                              </button>
                            )}
                            
                            <button
                              onClick={() => remove(t.id)}
                              className="p-1.5 rounded text-outline hover:text-error hover:bg-error/10 transition-colors opacity-0 group-hover:opacity-100"
                              title="Xóa"
                            >
                              <span className="material-symbols-outlined text-[18px] select-none">delete</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Pagination Multi */}
            {totalPagesMulti > 1 && (
              <div className="px-6 py-4 border-t border-outline-variant/10 flex items-center justify-between select-none mt-auto">
                <span className="text-xs text-on-surface-variant font-medium">Trang {pageB + 1} / {totalPagesMulti}</span>
                <div className="flex gap-1.5">
                  <button
                    disabled={pageB === 0}
                    onClick={() => setPageB(pageB - 1)}
                    className="p-1.5 border border-outline-variant rounded-md hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-sm select-none">chevron_left</span>
                  </button>
                  <button
                    disabled={pageB >= totalPagesMulti - 1}
                    onClick={() => setPageB(pageB + 1)}
                    className="p-1.5 border border-outline-variant rounded-md hover:bg-slate-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-sm select-none">chevron_right</span>
                  </button>
                </div>
              </div>
            )}
          </section>

        </div>

      </main>
    </div>
  );
}
