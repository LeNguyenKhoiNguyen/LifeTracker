import { useState } from "react";
import { JournalEntry } from "../data";

export function JournalView({ entries, setEntries }: { entries: JournalEntry[]; setEntries: (e: JournalEntry[]) => void }) {
  const [selected, setSelected] = useState<string | null>(entries[0]?.id ?? null);
  const [q, setQ] = useState("");

  const cur = entries.find((e) => e.id === selected) ?? entries[0];
  const filtered = entries.filter(
    (e) =>
      e.title.toLowerCase().includes(q.toLowerCase()) ||
      e.content.toLowerCase().includes(q.toLowerCase())
  );

  const update = (field: "title" | "content", val: string) => {
    if (!cur) return;
    setEntries(entries.map((e) => (e.id === cur.id ? { ...e, [field]: val } : e)));
  };

  const add = () => {
    const todayStr = new Date().toISOString().split("T")[0];
    const ne: JournalEntry = {
      id: `j_${Date.now()}`,
      date: todayStr,
      title: "Ghi chép mới",
      content: "",
    };
    setEntries([ne, ...entries]);
    setSelected(ne.id);
  };

  const removeEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const remaining = entries.filter((item) => item.id !== id);
    setEntries(remaining);
    if (selected === id) {
      setSelected(remaining[0]?.id ?? null);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-surface relative overflow-hidden">
      
      {/* Header */}
      <header className="h-20 flex items-center justify-between px-8 bg-surface border-b border-outline-variant/20 shrink-0 z-10">
        <div>
          <h2 className="font-headline font-bold text-2xl text-on-surface">Nhật ký cá nhân</h2>
          <p className="text-on-surface-variant text-sm mt-1">Ghi lại suy nghĩ và cảm xúc mỗi ngày</p>
        </div>
        <button 
          onClick={add}
          className="flex items-center gap-2 bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-semibold hover:bg-primary transition-all hover:text-on-primary shadow-sm hover:shadow-md"
        >
          <span className="material-symbols-outlined text-sm">add</span>
          Bài mới
        </button>
      </header>

      {/* Split View Canvas */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Left Sidebar: Entry List */}
        <div className="w-80 bg-surface-container-lowest border-r border-outline-variant/20 flex flex-col shrink-0 overflow-hidden">
          <div className="p-4 border-b border-outline-variant/20">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-on-surface-variant text-sm">search</span>
              <input 
                type="text"
                placeholder="Tìm nhật ký..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="w-full bg-surface-container-low border-none rounded-lg py-2 pl-9 pr-4 text-sm focus:ring-1 focus:ring-primary outline-none text-on-surface placeholder:text-on-surface-variant/70"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {filtered.map((e) => {
              const isActive = cur?.id === e.id;
              return (
                <div 
                  key={e.id}
                  onClick={() => setSelected(e.id)}
                  className={`p-4 rounded-xl cursor-pointer transition-all duration-200 group border-l-4 ${
                    isActive 
                      ? "bg-primary-fixed/20 border-primary shadow-sm" 
                      : "border-transparent hover:bg-surface-container-low"
                  }`}
                >
                  <div className="flex justify-between items-start mb-1 gap-2">
                    <h4 className={`font-bold text-sm truncate ${isActive ? "text-primary" : "text-on-surface"}`}>
                      {e.title || "Không có tiêu đề"}
                    </h4>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-on-surface-variant whitespace-nowrap pt-0.5">
                      {formatDate(e.date)}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                    {e.content || "Chưa có nội dung..."}
                  </p>
                  
                  {/* Delete button */}
                  <div className="flex justify-end mt-2 h-0 overflow-hidden group-hover:h-5 transition-all duration-200">
                    <button 
                      onClick={(evt) => removeEntry(e.id, evt)}
                      className="text-on-surface-variant hover:text-error text-[10px] font-bold flex items-center gap-0.5"
                    >
                      <span className="material-symbols-outlined text-xs">delete</span>
                      Xóa
                    </button>
                  </div>
                </div>
              );
            })}

            {filtered.length === 0 && (
              <div className="text-center py-12 text-on-surface-variant text-sm">
                Không tìm thấy bài nhật ký nào.
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Editor */}
        <div className="flex-1 bg-surface-container-low p-6 lg:p-10 overflow-y-auto">
          {cur ? (
            <div className="max-w-3xl mx-auto bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col h-full min-h-[500px]">
              
              {/* Editor Header */}
              <div className="p-8 pb-4">
                <p className="text-xs font-semibold text-on-surface-variant mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">calendar_today</span>
                  {formatFullDate(cur.date)}
                </p>
                <input 
                  type="text"
                  placeholder="Tiêu đề nhật ký..."
                  value={cur.title}
                  onChange={(e) => update("title", e.target.value)}
                  className="w-full text-3xl lg:text-4xl font-headline font-bold text-on-surface bg-transparent border-none outline-none p-0 focus:ring-0 placeholder:text-outline-variant"
                />
              </div>

              {/* Editor Body */}
              <div className="px-8 flex-1">
                <textarea 
                  placeholder="Hôm nay bạn thế nào? Viết những suy nghĩ, cảm xúc hay mục tiêu của bạn..."
                  value={cur.content}
                  onChange={(e) => update("content", e.target.value)}
                  className="w-full h-full min-h-[300px] resize-none text-base text-on-surface bg-transparent border-none outline-none p-0 focus:ring-0 placeholder:text-outline-variant/60 leading-relaxed"
                />
              </div>

              {/* Editor Toolbar */}
              <div className="p-4 px-6 border-t border-outline-variant/20 bg-surface-container flex items-center gap-2 rounded-b-2xl">
                <button aria-label="Định dạng văn bản" className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest hover:text-primary transition-colors relative group">
                  <span className="material-symbols-outlined text-xl">text_format</span>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Định dạng</span>
                </button>
                <button aria-label="Vẽ/Phác thảo" className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest hover:text-primary transition-colors relative group">
                  <span className="material-symbols-outlined text-xl">edit</span>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Phác thảo</span>
                </button>
                <div className="w-px h-6 bg-outline-variant/40 mx-2"></div>
                <button aria-label="Tải ảnh" className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest hover:text-primary transition-colors relative group">
                  <span className="material-symbols-outlined text-xl">image</span>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Tải ảnh</span>
                </button>
                <button aria-label="Ghi âm" className="p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-highest hover:text-primary transition-colors relative group">
                  <span className="material-symbols-outlined text-xl">mic</span>
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Ghi âm</span>
                </button>
                
                <div className="ml-auto">
                  <button className="text-sm font-bold text-primary hover:text-on-primary-fixed-variant transition-colors px-4 py-2 rounded-lg hover:bg-primary-fixed/20">
                    Lưu nháp
                  </button>
                </div>
              </div>

            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-on-surface-variant p-6 border border-dashed border-outline-variant/50 rounded-2xl bg-surface-container-lowest">
              <span className="material-symbols-outlined text-5xl opacity-40 mb-3">edit_note</span>
              <p className="font-medium text-sm">Chọn một bài nhật ký hoặc tạo bài mới để bắt đầu viết!</p>
              <button 
                onClick={add}
                className="mt-4 bg-primary text-on-primary px-5 py-2 rounded-xl text-sm font-bold hover:bg-surface-tint transition-all shadow-sm"
              >
                Tạo bài nhật ký đầu tiên
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}

function formatDate(s: string) {
  if (!s) return "";
  const [yr, mo, dy] = s.split("-");
  return `${dy} Th${Number(mo)}`;
}

function formatFullDate(s: string) {
  if (!s) return "";
  const d = new Date(s);
  const weekday = d.toLocaleDateString("vi-VN", { weekday: "long" });
  const [yr, mo, dy] = s.split("-");
  return `${weekday}, Ngày ${dy} Tháng ${mo}, Năm ${yr}`;
}

