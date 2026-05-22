import { cn } from "./ui/utils";

export type View = "dashboard" | "tasks" | "habits" | "calendar" | "journal" | "countdown" | "stats" | "admin";

const items: { id: View; label: string; icon: string }[] = [
  { id: "dashboard", label: "Tổng quan", icon: "dashboard" },
  { id: "tasks", label: "Công việc", icon: "work" },
  { id: "habits", label: "Thói quen", icon: "checklist" },
  { id: "calendar", label: "Lịch", icon: "calendar_today" },
  { id: "journal", label: "Nhật ký", icon: "edit_note" },
  { id: "countdown", label: "Đếm ngược", icon: "timer" },
  { id: "stats", label: "Thống kê", icon: "analytics" },
  { id: "admin", label: "Quản trị", icon: "admin_panel_settings" },
];

export function SidebarNav({
  view,
  onChange,
  level,
  xp,
  collapsed,
  onToggle,
}: {
  view: View;
  onChange: (v: View) => void;
  level: number;
  xp: number;
  collapsed: boolean;
  onToggle: () => void;
}) {
  return (
    <aside className={cn("shrink-0 bg-surface-container-low flex flex-col h-full border-r border-outline-variant transition-all duration-300", collapsed ? "w-16 py-4 px-2" : "w-64 py-6 px-4")}>
      <div className={cn("flex items-center gap-2 mb-8 select-none", collapsed ? "justify-center px-0" : "px-2 justify-between")}>
        {!collapsed ? (
          <h1 className="text-xl font-headline font-black text-primary">LifeTracker</h1>
        ) : (
          <span className="material-symbols-outlined text-primary font-black text-xl">track_changes</span>
        )}
        <button
          onClick={onToggle}
          className="p-1 rounded-md hover:bg-surface-container-highest text-on-surface-variant transition-colors"
          title={collapsed ? "Mở rộng" : "Thu gọn"}
        >
          <span className="material-symbols-outlined text-sm select-none">
            {collapsed ? "menu" : "menu_open"}
          </span>
        </button>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto">
        {items.map((it) => {
          const active = view === it.id;
          return (
            <button
              key={it.id}
              onClick={() => onChange(it.id)}
              title={collapsed ? it.label : undefined}
              className={cn(
                "w-full flex items-center rounded-lg transition-all duration-150",
                collapsed ? "justify-center py-3" : "px-4 py-3",
                active
                  ? "text-primary font-bold bg-surface-container-highest border-r-4 border-primary scale-[0.98]"
                  : "text-on-surface-variant hover:bg-surface-container-highest"
              )}
            >
              <span
                className="material-symbols-outlined select-none mr-0 min-w-[24px] text-center"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {it.icon}
              </span>
              {!collapsed && (
                <span className="font-body text-label-sm font-label-sm ml-3 truncate">
                  {it.label}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className={cn("mt-auto space-y-4 pt-4 border-t border-outline-variant flex flex-col", collapsed ? "items-center" : "")}>
        <button
          title={collapsed ? "Cài đặt" : undefined}
          className={cn(
            "w-full flex items-center rounded-lg text-on-surface-variant hover:bg-surface-container-highest transition-colors",
            collapsed ? "justify-center py-3" : "px-4 py-3"
          )}
        >
          <span className="material-symbols-outlined select-none min-w-[24px] text-center">settings</span>
          {!collapsed && <span className="font-body text-label-sm font-label-sm ml-3">Cài đặt</span>}
        </button>

        <div className={cn("flex items-center w-full", collapsed ? "justify-center px-0" : "px-2")}>
          <div className="w-10 h-10 rounded-full bg-primary-fixed overflow-hidden flex-shrink-0 border border-outline-variant">
            <img
              alt="User Avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuChfE7Fo9R-rcTTtrkyyIN7JKHO2AeQrB7yZn-vqhVWnp-TFUDdx7ag-FM7yaG9EyzNwktb9ga3N7CewShev86d-xEb4ngEHQBzM82tVBmqjKvBkoHhOaCg4Cc2cNLFxuKpkL9H3_9DjY2dbRC_nHYbpYbcMMKTkYz5TulVbqTjijuQeBzz76yFcYUonGu87l3u170jBYIFV0B-XOEpOpwY_7VrFjisD2z-9SqUbrtsnpCBrG1vyZeSTmP-bn62SonwhG5L3NeV231C"
            />
          </div>
          {!collapsed && (
            <div className="ml-3 min-w-0">
              <p className="text-sm font-bold text-on-surface truncate">LifeTracker</p>
              <p className="text-xs text-on-surface-variant truncate">Lv {level} • {xp} XP</p>
            </div>
          )}
        </div>

        {!collapsed ? (
          <button className="w-full py-2 px-4 bg-primary text-on-primary rounded-lg font-bold text-sm hover:bg-on-primary-fixed-variant transition-all duration-150 shadow-sm transform hover:scale-[1.02]">
            Nâng cấp Premium
          </button>
        ) : (
          <button
            className="w-10 h-10 bg-primary text-on-primary rounded-full flex items-center justify-center font-bold text-sm hover:bg-on-primary-fixed-variant transition-all duration-150 shadow-sm"
            title="Nâng cấp Premium"
          >
            <span className="material-symbols-outlined select-none text-base">star</span>
          </button>
        )}
      </div>
    </aside>
  );
}
