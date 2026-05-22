import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

// Mock data based on spec
const userList = [
  { id: 1, name: "Hoàng Em", email: "em@mail.com", role: "user", tasks: 156, status: "active", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCr6wwyZ7myHpZVvl3GykHgHrkWgtgKWPChAvMahBpAfS3yNuX2qoGhZoAKh0jjDmocGpRRZ13dfI2LujIEgTXW84Dc7kHKmhVVQ3QMuJB0bgcPBr7WgUQmysDIuupfbIjyMcKT0sTp6_Fb0Y-lE6Sjg7xhVPTnMrL2_CkJxf5zzE3FUvSqBNzXk6q4qskymMcODL0TFxbawLpm8mBaUDDgitD94-9mNLmUSoVmZr7n1dqFd5pGHhvsAtei4U4lumpIM4PKpJCPeg0A" },
  { id: 2, name: "Lê Anh", email: "anh.le@company.vn", role: "admin", tasks: 842, status: "active", initial: "LA", color: "#bc4800" },
  { id: 3, name: "Nguyễn An", email: "an@mail.com", role: "user", tasks: 124, status: "active", initial: "NA", color: "#2563eb" },
  { id: 4, name: "Trần Bình", email: "binh@mail.com", role: "user", tasks: 87, status: "active", initial: "TB", color: "#0ea5e9" },
  { id: 5, name: "Phạm Dung", email: "dung@mail.com", role: "user", tasks: 32, status: "inactive", initial: "PD", color: "#585f67" },
];

const templates = [
  { id: 1, name: "Morning Routine", uses: 1240, type: "habit" },
  { id: 2, name: "Pomodoro Study", uses: 892, type: "task" },
  { id: 3, name: "Weekly Review", uses: 654, type: "review" },
  { id: 4, name: "Healthy Lifestyle", uses: 1123, type: "habit" },
];

const categoriesData = [
  { id: 1, name: "Học tập", count: 4521 },
  { id: 2, name: "Công việc", count: 3210 },
  { id: 3, name: "Sức khỏe", count: 2890 },
  { id: 4, name: "Phát triển", count: 1654 },
  { id: 5, name: "Cá nhân", count: 980 },
];

const userGrowthData = [
  { name: "T1", users: 100 },
  { name: "T2", users: 180 },
  { name: "T3", users: 240 },
  { name: "T4", users: 380 },
  { name: "T5", users: 490 },
  { name: "T6", users: 650 },
  { name: "T7", users: 780 },
  { name: "T8", users: 950 },
  { name: "T9", users: 1150 },
  { name: "T10", users: 1450 },
  { name: "T11", users: 1890 },
  { name: "T12", users: 2341 },
];

export function AdminView() {
  const [activeTab, setActiveTab] = useState<"users" | "templates" | "categories" | "analytics">("users");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = userList.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto p-8 bg-surface-container-lowest h-full relative">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div>
          <h2 className="text-3xl font-headline font-black text-on-surface">Trang quản trị</h2>
          <p className="text-on-surface-variant mt-1 font-body text-sm">Quản lý người dùng, mẫu và dữ liệu hệ thống</p>
        </div>

        {/* KPI Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-semibold text-sm">Người dùng</span>
              <span className="material-symbols-outlined text-[22px]">group</span>
            </div>
            <div className="text-3.5xl font-black text-on-surface">2,341</div>
          </div>
          
          {/* Card 2 */}
          <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-semibold text-sm">Hoạt động</span>
              <span className="material-symbols-outlined text-[22px]">pulse_alert</span>
            </div>
            <div className="text-3.5xl font-black text-on-surface">1,892</div>
          </div>

          {/* Card 3 */}
          <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-semibold text-sm">Tasks tạo</span>
              <span className="material-symbols-outlined text-[22px]">task</span>
            </div>
            <div className="text-3.5xl font-black text-on-surface">84,210</div>
          </div>

          {/* Card 4 */}
          <div className="bg-surface rounded-xl border border-outline-variant p-6 flex flex-col gap-2 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center text-on-surface-variant">
              <span className="font-semibold text-sm">Tăng trưởng</span>
              <span className="material-symbols-outlined text-[22px]">trending_up</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-3.5xl font-black text-on-surface">+18%</div>
              <span className="flex items-center text-xs font-bold px-2 py-0.5 rounded-full bg-primary-fixed text-primary whitespace-nowrap">
                <span className="material-symbols-outlined text-sm mr-0.5">arrow_upward</span>
                So với tháng trước
              </span>
            </div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="flex gap-8 border-b border-outline-variant px-2 -mb-2">
          <button 
            onClick={() => setActiveTab("users")}
            className={`pb-4 font-bold text-sm transition-all relative ${
              activeTab === "users" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Người dùng
          </button>
          <button 
            onClick={() => setActiveTab("templates")}
            className={`pb-4 font-bold text-sm transition-all relative ${
              activeTab === "templates" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Mẫu
          </button>
          <button 
            onClick={() => setActiveTab("categories")}
            className={`pb-4 font-bold text-sm transition-all relative ${
              activeTab === "categories" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Danh mục
          </button>
          <button 
            onClick={() => setActiveTab("analytics")}
            className={`pb-4 font-bold text-sm transition-all relative ${
              activeTab === "analytics" ? "text-primary border-b-2 border-primary" : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            Thống kê
          </button>
        </div>

        {/* Tab Contents */}
        {activeTab === "users" && (
          <div className="bg-surface rounded-xl border border-outline-variant shadow-sm overflow-hidden flex flex-col animate-in fade-in duration-200">
            {/* Table Header/Toolbar */}
            <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-surface-bright">
              <h3 className="text-lg font-headline font-bold text-on-surface">Danh sách người dùng</h3>
              <div className="flex gap-3">
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface w-[220px]"
                  />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-outline-variant rounded-xl text-sm font-semibold hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined text-[18px]">filter_list</span>
                  Lọc
                </button>
              </div>
            </div>

            {/* User List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-outline-variant bg-surface-container-low text-on-surface-variant text-xs font-semibold uppercase tracking-wider">
                    <th className="py-4 px-6 font-semibold">Người dùng</th>
                    <th className="py-4 px-6 font-semibold">Email</th>
                    <th className="py-4 px-6 font-semibold">Vai trò</th>
                    <th className="py-4 px-6 font-semibold">Tasks</th>
                    <th className="py-4 px-6 font-semibold">Trạng thái</th>
                    <th className="py-4 px-6 font-semibold text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-outline-variant">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-surface-container-low/30 transition-colors group">
                      {/* User Column */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          {user.avatar ? (
                            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-outline-variant">
                              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div 
                              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
                              style={{ backgroundColor: user.color }}
                            >
                              {user.initial}
                            </div>
                          )}
                          <span className="font-semibold text-on-surface group-hover:text-primary transition-colors">
                            {user.name}
                          </span>
                        </div>
                      </td>
                      
                      {/* Email Column */}
                      <td className="py-4 px-6 text-on-surface-variant font-medium">
                        {user.email}
                      </td>

                      {/* Role Column */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          user.role === "admin" 
                            ? "bg-primary-container/10 text-primary border-primary/20" 
                            : "bg-surface-container text-on-surface-variant border-outline-variant"
                        }`}>
                          {user.role}
                        </span>
                      </td>

                      {/* Tasks Column */}
                      <td className="py-4 px-6 text-on-surface-variant font-bold">
                        {user.tasks}
                      </td>

                      {/* Status Column */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          user.status === "active"
                            ? "bg-primary-fixed text-primary"
                            : "bg-surface-container text-on-surface-variant border border-outline-variant"
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === "active" ? "bg-primary animate-pulse" : "bg-outline"}`}></span>
                          {user.status}
                        </span>
                      </td>

                      {/* Actions Column */}
                      <td className="py-4 px-6 text-right">
                        <button className="text-on-surface-variant hover:text-primary transition-colors p-1.5 rounded-full hover:bg-surface-container">
                          <span className="material-symbols-outlined block text-[20px]">more_vert</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-outline-variant bg-surface-container-low flex justify-between items-center text-sm text-on-surface-variant">
              <span>Hiển thị 1 - {filteredUsers.length} trong số 2,341 người dùng</span>
              <div className="flex gap-2">
                <button className="p-1 rounded-lg bg-surface border border-outline-variant hover:bg-surface-variant disabled:opacity-50 transition-colors" disabled>
                  <span className="material-symbols-outlined block text-sm">chevron_left</span>
                </button>
                <button className="p-1 rounded-lg bg-surface border border-outline-variant hover:bg-surface-variant transition-colors">
                  <span className="material-symbols-outlined block text-sm">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "templates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
            {templates.map((t) => (
              <div key={t.id} className="bg-surface rounded-xl border border-outline-variant p-6 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-fixed text-primary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[24px]">layers</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-on-surface">{t.name}</h4>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">{t.uses.toLocaleString()} lượt sử dụng</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-surface-container border border-outline-variant text-on-surface-variant uppercase tracking-wider">
                  {t.type}
                </span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "categories" && (
          <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-6 space-y-3 animate-in fade-in duration-200">
            {categoriesData.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/30">
                <div className="flex items-center gap-4">
                  <div className="w-2.5 h-8 rounded-full bg-primary" />
                  <span className="font-semibold text-on-surface text-base">{c.name}</span>
                </div>
                <div className="text-sm font-bold text-on-surface-variant bg-surface-container px-3 py-1 rounded-lg">
                  {c.count.toLocaleString()} mục
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="bg-surface rounded-xl border border-outline-variant shadow-sm p-6 space-y-6 animate-in fade-in duration-200">
            <div>
              <h3 className="text-lg font-bold text-on-surface">Tăng trưởng người dùng 12 tháng</h3>
              <p className="text-sm text-on-surface-variant mt-0.5">Thống kê số lượng đăng ký thành viên</p>
            </div>
            
            <div className="w-full h-[320px] relative">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userGrowthData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis 
                    dataKey="name" 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: "#737686", fontSize: 11, fontWeight: 500 }}
                  />
                  <YAxis 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: "#737686", fontSize: 11, fontWeight: 500 }}
                  />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="users" 
                    stroke="#2563eb" 
                    strokeWidth={4} 
                    dot={{ fill: "#2563eb", r: 4, stroke: "#ffffff", strokeWidth: 2 }} 
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
