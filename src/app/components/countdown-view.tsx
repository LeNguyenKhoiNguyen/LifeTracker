import { useState } from "react";
import { Countdown } from "../data";

export function CountdownView({ items, setItems }: { items: Countdown[]; setItems: (i: Countdown[]) => void }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("2026-06-15");
  const [newColor, setNewColor] = useState("#2563eb");

  const colors = [
    { name: "Royal Blue", value: "#2563eb" },
    { name: "Emerald", value: "#10b981" },
    { name: "Amber", value: "#f59e0b" },
    { name: "Violet", value: "#8b5cf6" },
    { name: "Rose", value: "#ef4444" },
    { name: "Cyan", value: "#06b6d4" },
  ];

  // Base date is May 30, 2026 (month 4 is May)
  const today = new Date(2026, 4, 30);

  const parseDate = (dStr: string) => {
    const [y, m, d] = dStr.split("-").map(Number);
    return new Date(y, m - 1, d);
  };

  const remove = (id: string) => setItems(items.filter((i) => i.id !== id));

  const addEvent = () => {
    if (!newTitle.trim()) return;
    const newEvent: Countdown = {
      id: `c_${Date.now()}`,
      title: newTitle.trim(),
      date: newDate,
      color: newColor,
    };
    setItems([...items, newEvent]);
    setNewTitle("");
    setNewDate("2026-06-15");
    setNewColor("#2563eb");
    setShowAddModal(false);
  };

  const getProgressPct = (days: number) => {
    if (days <= 0) return 100;
    if (days <= 16) return 85;
    if (days <= 42) return 60;
    if (days <= 88) return 20;
    if (days <= 215) return 5;
    return Math.max(2, Math.min(95, Math.round((1 - days / 300) * 100)));
  };

  const formatDateString = (dStr: string) => {
    try {
      const [y, m, d] = dStr.split("-");
      return `${d}/${m}/${y}`;
    } catch {
      return dStr;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-container-lowest h-full relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-headline font-black text-on-surface">Đếm ngược sự kiện</h2>
            <p className="text-on-surface-variant mt-1 font-body text-sm">Theo dõi các sự kiện quan trọng của bạn</p>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-on-primary px-5 py-2.5 rounded-xl font-bold hover:bg-surface-tint transition-all active:scale-98 flex items-center gap-2 group shadow-sm"
          >
            <span className="material-symbols-outlined group-hover:rotate-90 transition-transform duration-300 text-[20px]">add</span>
            Thêm sự kiện
          </button>
        </div>

        {/* Grid Layout for Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((c) => {
            const targetDate = parseDate(c.date);
            const diffTime = targetDate.getTime() - today.getTime();
            const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            const pct = getProgressPct(days);
            
            return (
              <div 
                key={c.id} 
                className="bg-surface rounded-[12px] border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group flex flex-col h-[280px] border-t-4"
                style={{ borderTopColor: c.color }}
              >
                {/* Delete Button */}
                <button 
                  onClick={() => remove(c.id)}
                  className="absolute top-3 right-3 text-on-surface-variant hover:text-error opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-full hover:bg-error-container/20"
                >
                  <span className="material-symbols-outlined text-sm block">close</span>
                </button>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-on-surface-variant mb-3">
                    <span className="material-symbols-outlined text-sm">calendar_month</span>
                    <span className="text-sm font-medium">{formatDateString(c.date)}</span>
                  </div>
                  
                  <h3 className="text-lg font-headline font-bold text-on-surface mb-6 line-clamp-2 h-[56px]">
                    {c.title}
                  </h3>
                  
                  <div className="mt-auto flex flex-col items-center justify-center py-4 bg-surface-container-low rounded-xl">
                    <div className="text-5xl font-black font-display text-primary tracking-tight">
                      {Math.max(0, days)}
                    </div>
                    <div className="text-xs font-medium text-on-surface-variant uppercase tracking-wider mt-1">
                      {days < 0 ? "đã diễn ra" : "ngày còn lại"}
                    </div>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 w-full bg-surface-container-highest">
                  <div 
                    className="h-full transition-all duration-500" 
                    style={{ width: `${pct}%`, backgroundColor: c.color }} 
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Add Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm transition-opacity">
          <div className="bg-surface rounded-xl max-w-md w-full border border-outline-variant shadow-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-surface-container-high flex justify-between items-center bg-surface-container-low">
              <h3 className="text-xl font-headline font-bold text-on-surface">Thêm sự kiện mới</h3>
              <button 
                onClick={() => setShowAddModal(false)}
                className="text-on-surface-variant hover:bg-surface-container-high p-1.5 rounded-full transition-colors"
              >
                <span className="material-symbols-outlined block">close</span>
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              {/* Title input */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-on-surface-variant">Tên sự kiện</label>
                <input 
                  type="text" 
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Nhập tên sự kiện... (VD: Bảo vệ đồ án)"
                  className="w-full px-4 py-2.5 bg-surface-container border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                />
              </div>

              {/* Date input */}
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-on-surface-variant">Ngày diễn ra</label>
                <input 
                  type="date" 
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                />
              </div>

              {/* Color selection */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-on-surface-variant">Màu sắc chủ đề</label>
                <div className="flex gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() => setNewColor(color.value)}
                      className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                        newColor === color.value ? "border-primary scale-110 shadow-sm" : "border-transparent"
                      }`}
                      style={{ backgroundColor: color.value }}
                      title={color.name}
                    >
                      {newColor === color.value && (
                        <span className="material-symbols-outlined text-white text-[18px] font-bold">check</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface-container-low border-t border-surface-container-high flex justify-end gap-3">
              <button 
                onClick={() => setShowAddModal(false)}
                className="px-5 py-2.5 text-sm font-bold text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-colors"
              >
                Hủy
              </button>
              <button 
                onClick={addEvent}
                className="px-5 py-2.5 text-sm font-bold bg-primary text-on-primary rounded-xl hover:bg-surface-tint active:scale-98 transition-all"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
