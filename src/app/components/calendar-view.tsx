import { useState } from "react";
import { CalendarEvent } from "../data";

const days = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "CN"];
const dates = [4, 5, 6, 7, 8, 9, 10];
const hours = Array.from({ length: 12 }, (_, i) => i + 7); // 7:00 to 18:00
const colors = ["#2563eb", "#3b82f6", "#0ea5e9", "#06b6d4", "#0284c7", "#1d4ed8", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

export function CalendarView({ events, setEvents }: { events: CalendarEvent[]; setEvents: (e: CalendarEvent[]) => void }) {
  const [drag, setDrag] = useState<string | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDay, setNewDay] = useState(0);
  const [newStart, setNewStart] = useState(9);
  const [newDuration, setNewDuration] = useState(1);
  const [newColor, setNewColor] = useState("#2563eb");

  const handleDrop = (id: string, day: number, hour: number) => {
    setEvents(
      events.map((e) => {
        if (e.id === id) {
          const duration = e.end - e.start;
          const end = Math.min(19, hour + duration);
          return { ...e, day, start: hour, end };
        }
        return e;
      })
    );
  };

  const addEvent = () => {
    if (!newTitle.trim()) return;
    const newEv: CalendarEvent = {
      id: `e_${Date.now()}`,
      title: newTitle.trim(),
      start: newStart,
      end: Math.min(19, newStart + newDuration),
      day: newDay,
      color: newColor,
    };
    setEvents([...events, newEv]);
    setNewTitle("");
    setNewDay(0);
    setNewStart(9);
    setNewDuration(1);
    setNewColor("#2563eb");
    setShowAddModal(false);
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter((e) => e.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-surface-bright overflow-hidden relative">
      
      {/* Page Header & Controls */}
      <header className="px-8 py-6 shrink-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface border-b border-surface-variant relative shadow-sm z-10">
        <div>
          <h2 className="text-2xl font-headline font-bold text-on-surface">Lịch tuần</h2>
          <p className="text-sm text-on-surface-variant mt-1">Lập kế hoạch với drag & drop</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-surface-container-low rounded-lg p-1 border border-outline-variant">
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <span className="px-4 text-sm font-medium text-on-surface font-body">04/05 — 10/05/2026</span>
            <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant transition-colors">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-on-primary px-4 py-2 rounded-lg font-medium text-sm flex items-center gap-2 hover:bg-surface-tint transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Thêm sự kiện
          </button>
        </div>
      </header>

      {/* Calendar Container */}
      <div className="flex-1 overflow-auto bg-surface-bright p-6 md:p-8 relative">
        <div className="bg-surface rounded-2xl shadow-sm border border-surface-variant overflow-hidden flex flex-col min-w-[800px] h-full relative">
          
          {/* Calendar Header (Days) */}
          <div className="grid grid-cols-[60px_repeat(7,1fr)] bg-surface-container-lowest border-b border-surface-variant shrink-0">
            <div className="p-4 flex items-end justify-center text-xs text-on-surface-variant border-r border-surface-variant">
              <span className="material-symbols-outlined text-[16px]">schedule</span>
            </div>
            {days.map((d, i) => {
              const isToday = i === 1; // Tuesday is today in mock data
              return (
                <div 
                  key={d} 
                  className={`p-3 text-center border-r border-surface-variant flex flex-col items-center justify-center gap-1 relative ${
                    isToday ? "border-r-primary-fixed-dim bg-primary-fixed/20" : ""
                  }`}
                >
                  {isToday && <div className="absolute top-0 left-0 w-full h-1 bg-primary" />}
                  <span className={`text-xs uppercase tracking-wider ${isToday ? "font-bold text-primary" : "font-medium text-on-surface-variant"} ${i === 6 ? "text-error" : ""}`}>
                    {d}
                  </span>
                  <span className={`text-lg font-body ${isToday ? "font-bold text-primary bg-primary/10 w-8 h-8 rounded-full flex items-center justify-center" : "text-on-surface"}`}>
                    {dates[i]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Calendar Body */}
          <div className="flex-1 overflow-y-auto relative bg-surface-container-lowest">
            
            {/* Hour Grid Lines */}
            <div className="absolute inset-0 w-full h-full z-0 flex flex-col">
              {hours.map((h) => (
                <div key={h} className="grid grid-cols-[60px_repeat(7,1fr)] h-[60px] border-b border-surface-variant/40 relative group">
                  {/* Time label */}
                  <div className="text-xs text-on-surface-variant text-right pr-3 py-2 -mt-3 select-none">
                    {h}:00
                  </div>
                  {/* Day Droppable Zones */}
                  {days.map((_, di) => {
                    const isToday = di === 1;
                    return (
                      <div
                        key={di}
                        className={`border-l border-surface-variant/40 h-full relative hover:bg-primary-fixed/5 transition-colors`}
                        style={isToday ? { backgroundColor: "rgba(37,99,235,0.02)" } : {}}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => drag && handleDrop(drag, di, h)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Event Overlay Blocks */}
            <div className="absolute left-[60px] right-0 top-0 bottom-0 z-10 pointer-events-none select-none">
              <div className="relative w-full h-full">
                {events.map((ev) => {
                  const top = (ev.start - 7) * 60;
                  const height = (ev.end - ev.start) * 60 - 2;
                  const left = `calc(${ev.day} * 100% / 7 + 6px)`;
                  const width = `calc(100% / 7 - 12px)`;
                  
                  return (
                    <div
                      key={ev.id}
                      draggable
                      onDragStart={() => setDrag(ev.id)}
                      onDragEnd={() => setDrag(null)}
                      className="absolute rounded-xl p-3 shadow-sm border cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow group pointer-events-auto flex flex-col justify-between overflow-hidden"
                      style={{
                        top: `${top}px`,
                        height: `${height}px`,
                        left,
                        width,
                        backgroundColor: `${ev.color}15`,
                        borderColor: ev.color,
                        color: ev.color,
                      }}
                    >
                      {/* Left accent strip */}
                      <div className="absolute left-0 top-0 w-1 h-full rounded-l-xl" style={{ backgroundColor: ev.color }} />
                      
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold leading-tight truncate font-headline" style={{ color: ev.color }}>
                          {ev.title}
                        </h4>
                        <p className="text-[10px] font-medium flex items-center gap-1 mt-1 opacity-85">
                          <span className="material-symbols-outlined text-[12px]">schedule</span>
                          {ev.start}:00 - {ev.end}:00
                        </p>
                      </div>
                      
                      {/* Delete button */}
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteEvent(ev.id);
                        }}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-0.5 rounded transition-all hover:bg-slate-200"
                        title="Xóa sự kiện"
                      >
                        <span className="material-symbols-outlined text-[14px]">close</span>
                      </button>
                    </div>
                  );
                })}

                {/* Today Current Time Indicator Line (Set to 10:30 for mockup) */}
                <div 
                  className="absolute left-[calc(1 * 100% / 7)] w-[calc(100% / 7)] top-[210px] h-px bg-primary z-30 pointer-events-none"
                  title="Giờ hiện tại"
                >
                  <div className="absolute -left-1.5 -top-1.5 w-3.5 h-3.5 rounded-full bg-primary shadow border-2 border-surface" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface">Thêm sự kiện mới</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-on-surface-variant hover:text-on-surface p-1 rounded-full hover:bg-surface-container-high transition-colors"
              >
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Tên sự kiện</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Họp nhóm dự án, Học tập..."
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary text-sm text-on-surface placeholder-on-surface-variant outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2 font-body">Thứ</label>
                  <select
                    value={newDay}
                    onChange={(e) => setNewDay(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary text-sm text-on-surface outline-none"
                  >
                    {days.map((d, idx) => (
                      <option key={d} value={idx}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Bắt đầu lúc</label>
                  <select
                    value={newStart}
                    onChange={(e) => setNewStart(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary text-sm text-on-surface outline-none"
                  >
                    {hours.map((h) => (
                      <option key={h} value={h}>{h}:00</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Thời lượng (giờ)</label>
                  <input
                    type="number"
                    min={1}
                    max={6}
                    value={newDuration}
                    onChange={(e) => setNewDuration(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-surface-container-low border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary text-sm text-on-surface outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">Màu sắc</label>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {colors.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setNewColor(c)}
                        className={`w-6 h-6 rounded-full border transition-transform ${
                          newColor === c ? "scale-110 ring-2 ring-primary border-white" : "border-transparent"
                        }`}
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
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
                onClick={addEvent}
                disabled={!newTitle.trim()}
                className="px-5 py-2 rounded-xl text-sm font-bold bg-primary text-on-primary hover:bg-surface-tint disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                Lưu sự kiện
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

