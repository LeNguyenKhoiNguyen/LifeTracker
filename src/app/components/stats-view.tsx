import { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

// Mock data
const productivityData = [
  { name: "1/5", value: 30 },
  { name: "4/5", value: 45 },
  { name: "7/5", value: 65 },
  { name: "10/5", value: 80 },
  { name: "14/5", value: 85 },
];

const habitBalanceData = [
  { subject: "Nước", A: 80, fullMark: 100 },
  { subject: "Thiền", A: 50, fullMark: 100 },
  { subject: "Tập", A: 85, fullMark: 100 },
  { subject: "Đọc", A: 70, fullMark: 100 },
  { subject: "Học", A: 90, fullMark: 100 },
  { subject: "Ngủ", A: 60, fullMark: 100 },
];

const xpData = [
  { day: "T2", total: 320, taskPct: 70, habitPct: 30 },
  { day: "T3", total: 450, taskPct: 60, habitPct: 40 },
  { day: "T4", total: 280, taskPct: 80, habitPct: 20 },
  { day: "T5", total: 510, taskPct: 55, habitPct: 45 },
  { day: "T6", total: 420, taskPct: 65, habitPct: 35 },
  { day: "T7", total: 150, taskPct: 50, habitPct: 50 },
  { day: "CN", total: 320, taskPct: 75, habitPct: 25, highlight: true },
];

export function StatsView() {
  const [activeTab, setActiveTab] = useState<"overview" | "daily" | "weekly">("overview");

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-container-lowest h-full relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex justify-between items-end border-b border-outline-variant/20 pb-5">
          <div>
            <h2 className="text-3xl font-headline font-black text-on-surface">Thống kê & Đánh giá</h2>
            <p className="text-on-surface-variant mt-1 font-body text-sm">Phân tích hiệu suất và tiến độ phát triển</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined block text-[20px]">download</span>
            </button>
            <button className="p-2.5 rounded-full text-on-surface-variant hover:bg-surface-container-high transition-colors">
              <span className="material-symbols-outlined block text-[20px]">filter_list</span>
            </button>
          </div>
        </div>

        {/* Tab Bar */}
        <div className="flex gap-8 border-b border-outline-variant/30 px-2 -mt-4">
          <button 
            onClick={() => setActiveTab("overview")}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === "overview" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Tổng quan
          </button>
          <button 
            onClick={() => setActiveTab("daily")}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === "daily" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Đánh giá ngày
          </button>
          <button 
            onClick={() => setActiveTab("weekly")}
            className={`pb-4 text-sm font-bold transition-all relative ${
              activeTab === "weekly" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Đánh giá tuần
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "overview" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Top Grid: 2 Columns */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Productivity Area Chart Card */}
              <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col h-[380px] shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold text-on-surface">Năng suất 14 ngày</h3>
                  <span className="text-xs font-semibold bg-surface-container-high px-2.5 py-1 rounded-md text-on-surface-variant">
                    Tuần này vs Tuần trước
                  </span>
                </div>
                
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-black text-primary">85%</span>
                  <span className="text-sm font-medium text-on-surface-variant">trung bình</span>
                  <span className="flex items-center text-xs font-bold text-primary ml-2 bg-primary-fixed px-2.5 py-0.5 rounded-full gap-0.5">
                    <span className="material-symbols-outlined text-[14px]">trending_up</span> +12%
                  </span>
                </div>

                {/* Recharts Area Chart */}
                <div className="flex-1 w-full min-h-0 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={productivityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#2563eb" stopOpacity={0.4} />
                          <stop offset="100%" stopColor="#2563eb" stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="name" 
                        tickLine={false} 
                        axisLine={false}
                        tick={{ fill: "#737686", fontSize: 10, fontWeight: 500 }}
                      />
                      <YAxis 
                        tickLine={false} 
                        axisLine={false}
                        tick={{ fill: "#737686", fontSize: 10, fontWeight: 500 }}
                        domain={[0, 100]}
                      />
                      <Tooltip />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#2563eb" 
                        strokeWidth={3} 
                        fillOpacity={1} 
                        fill="url(#blueGradient)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Habits Radar Chart Card */}
              <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col h-[380px] shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-bold text-on-surface">Cân bằng thói quen</h3>
                  <button className="text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined block text-[20px]">more_vert</span>
                  </button>
                </div>

                <div className="flex-1 flex justify-center items-center relative min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="75%" data={habitBalanceData}>
                      <PolarGrid stroke="#e1e2ed" />
                      <PolarAngleAxis 
                        dataKey="subject" 
                        tick={{ fill: "#434655", fontSize: 11, fontWeight: 600 }}
                      />
                      <Radar 
                        name="Thói quen" 
                        dataKey="A" 
                        stroke="#2563eb" 
                        fill="#2563eb" 
                        fillOpacity={0.2} 
                        strokeWidth={2}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Bottom Row: Custom Interactive Weekly XP Card */}
            <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col h-[340px] shadow-sm hover:shadow-md transition-shadow">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-on-surface">XP nhận trong tuần</h3>
                  <p className="text-sm text-on-surface-variant mt-0.5">Tổng 2,450 XP đạt được</p>
                </div>
                <div className="flex gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-surface-container rounded-md text-on-surface-variant">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary"></div> Nhiệm vụ
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-surface-container rounded-md text-on-surface-variant">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary-fixed"></div> Thói quen
                  </span>
                </div>
              </div>

              {/* Bar Chart Flex Representation */}
              <div className="flex-1 relative w-full h-full flex items-end justify-between px-4 pb-6 pt-4 gap-4">
                
                {/* Horizontal Guide Lines */}
                <div className="absolute inset-x-0 top-4 bottom-6 flex flex-col justify-between z-0 pointer-events-none">
                  <div className="border-t border-outline-variant/20 w-full h-0"></div>
                  <div className="border-t border-outline-variant/20 w-full h-0"></div>
                  <div className="border-t border-outline-variant/20 w-full h-0"></div>
                  <div className="border-t border-outline-variant/20 w-full h-0"></div>
                  <div className="border-t border-outline-variant/40 w-full h-0"></div>
                </div>

                {/* Columns */}
                {xpData.map((d) => {
                  // Calculate height based on XP (max out at 550 XP)
                  const heightPercent = Math.min(100, Math.round((d.total / 550) * 100));
                  return (
                    <div 
                      key={d.day} 
                      className="relative flex flex-col justify-end items-center h-full w-full max-w-[40px] z-10 group cursor-pointer"
                    >
                      {/* Tooltip */}
                      <div className="absolute -top-8 opacity-0 group-hover:opacity-100 transition-all bg-inverse-surface text-on-tertiary text-xs py-1 px-2.5 rounded-lg whitespace-nowrap shadow-md pointer-events-none scale-95 group-hover:scale-100 duration-150">
                        {d.total} XP
                      </div>

                      {/* Stacked Bar Container */}
                      <div 
                        className="w-full flex flex-col justify-end gap-0.5" 
                        style={{ height: `${heightPercent}%` }}
                      >
                        {/* Habit XP Part (Top Segment) */}
                        <div 
                          className="w-full bg-primary-fixed rounded-t-[4px] hover:brightness-95 transition-all" 
                          style={{ height: `${d.habitPct}%` }}
                          title={`Thói quen: ${Math.round(d.total * (d.habitPct / 100))} XP`}
                        />
                        {/* Task XP Part (Bottom Segment) */}
                        <div 
                          className="w-full bg-primary rounded-b-[4px] hover:brightness-110 transition-all" 
                          style={{ height: `${d.taskPct}%` }}
                          title={`Công việc: ${Math.round(d.total * (d.taskPct / 100))} XP`}
                        />
                      </div>

                      {/* Day Label */}
                      <span className={`absolute -bottom-6 text-xs font-medium ${d.highlight ? "text-primary font-bold" : "text-on-surface-variant"}`}>
                        {d.day}
                      </span>
                    </div>
                  );
                })}

              </div>
            </div>
          </div>
        )}

        {activeTab === "daily" && (
          <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-8 space-y-6 max-w-3xl mx-auto w-full animate-in fade-in duration-200">
            <h3 className="text-xl font-bold text-on-surface">Tổng kết ngày 04/05/2026</h3>
            <p className="text-sm text-on-surface-variant -mt-4">Báo cáo hiệu suất ngày</p>
            
            <div className="space-y-5 pt-4">
              <ReviewRow label="Công việc đã làm" value="6/8 nhiệm vụ" pct={75} color="#2563eb" />
              <ReviewRow label="Habits hoàn thành" value="5/6 thói quen" pct={83} color="#10b981" />
              <ReviewRow label="Thời gian tập trung" value="4 giờ 30 phút" pct={70} color="#f59e0b" />
              <ReviewRow label="Tâm trạng" value="Tích cực 😊" pct={85} color="#8b5cf6" />
            </div>

            <div className="border-t border-outline-variant/30 pt-6">
              <div className="text-sm font-semibold text-on-surface mb-2">Ghi chú đánh giá:</div>
              <div className="bg-surface-container-low p-4 rounded-xl text-sm text-on-surface-variant leading-relaxed border border-outline-variant/30">
                Một ngày năng suất cao. Hoàn thành phần lớn công việc quan trọng. Cần cải thiện thời gian đi ngủ sớm hơn để tránh mệt mỏi vào sáng hôm sau.
              </div>
            </div>
          </div>
        )}

        {activeTab === "weekly" && (
          <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-8 space-y-8 max-w-4xl mx-auto w-full animate-in fade-in duration-200">
            <div>
              <h3 className="text-xl font-bold text-on-surface">Tổng kết tuần 28/04 — 04/05</h3>
              <p className="text-sm text-on-surface-variant mt-0.5">Báo cáo phân tích tuần</p>
            </div>

            {/* Bento Grid Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Stat label="Nhiệm vụ" value="42/55" />
              <Stat label="Thói quen" value="89%" />
              <Stat label="XP đạt được" value="+520 XP" />
              <Stat label="Ngày năng suất nhất" value="Thứ Tư" />
            </div>

            {/* Achievements List */}
            <div className="border-t border-outline-variant/30 pt-6 space-y-4">
              <h4 className="text-sm font-bold text-on-surface">Điểm nổi bật & Bài học rút ra:</h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-emerald-500 font-bold text-[20px] shrink-0">check_circle</span>
                  <span>Duy trì chuỗi streak tập thể dục liên tục trong 23 ngày.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-emerald-500 font-bold text-[20px] shrink-0">check_circle</span>
                  <span>Hoàn thành xuất sắc đồ án báo cáo giữa kỳ trước thời hạn.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-amber-500 font-bold text-[20px] shrink-0">info</span>
                  <span>Lùi thời hạn deadline cá nhân 2 lần đối với mục tiêu đọc sách.</span>
                </div>
                <div className="flex items-start gap-3 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-primary font-bold text-[20px] shrink-0">arrow_right_alt</span>
                  <span>Mục tiêu tuần tới: Tập trung cao độ ôn luyện chuẩn bị cho các kỳ thi học kỳ.</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

function ReviewRow({ label, value, pct, color }: { label: string; value: string; pct: number; color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="font-semibold text-on-surface">{label}</span>
        <span className="text-on-surface-variant font-medium">{value}</span>
      </div>
      <div className="h-3 rounded-full bg-surface-container-high overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-500" 
          style={{ width: `${pct}%`, backgroundColor: color }} 
        />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface-container-low border border-outline-variant/30 rounded-xl p-5 text-center shadow-sm">
      <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">{label}</div>
      <div className="text-xl font-black text-primary mt-2">{value}</div>
    </div>
  );
}
