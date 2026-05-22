export type Task = {
  id: string;
  title: string;
  done: boolean;
  category: string;
  priority: "low" | "med" | "high";
  due: string;
  duration: string;
  endDate?: string;
};

export type Habit = {
  id: string;
  name: string;
  streak: number;
  difficulty: "easy" | "medium" | "hard";
  color: string;
  log: boolean[];
};

export type JournalEntry = {
  id: string;
  date: string;
  title: string;
  content: string;
};

export type Countdown = {
  id: string;
  title: string;
  date: string;
  color: string;
};

export type CalendarEvent = {
  id: string;
  title: string;
  start: number;
  end: number;
  day: number;
  color: string;
};

export const initialTasks: Task[] = [
  { id: "t1", title: "Hoàn thành báo cáo đồ án", done: false, category: "Học tập", priority: "high", due: "2026-05-05", duration: "2h" },
  { id: "t2", title: "Tập thể dục buổi sáng", done: true, category: "Sức khỏe", priority: "med", due: "2026-05-05", duration: "30m" },
  { id: "t3", title: "Đọc sách 20 trang", done: false, category: "Phát triển", priority: "low", due: "2026-05-05", duration: "45m" },
  { id: "t4", title: "Họp nhóm dự án", done: false, category: "Công việc", priority: "high", due: "2026-05-06", duration: "1h" },
  { id: "t5", title: "Viết nhật ký", done: true, category: "Phát triển", priority: "low", due: "2026-05-05", duration: "15m" },
  { id: "t6", title: "Mua đồ tạp hóa", done: false, category: "Cá nhân", priority: "med", due: "2026-05-07", duration: "1h" },
  { id: "t7", title: "Ôn thi cuối kỳ", done: false, category: "Học tập", priority: "high", due: "2026-05-04", duration: "3h", endDate: "2026-05-15" },
  { id: "t9", title: "Hoàn thiện đồ án tốt nghiệp", done: false, category: "Học tập", priority: "high", due: "2026-04-20", duration: "20h", endDate: "2026-06-15" },
  { id: "t10", title: "Đọc sách Atomic Habits", done: false, category: "Phát triển", priority: "med", due: "2026-05-01", duration: "8h", endDate: "2026-05-30" },
  { id: "t8", title: "Gọi điện về nhà", done: true, category: "Cá nhân", priority: "med", due: "2026-05-04", duration: "30m" },
];

const genLog = (n: number, p: number) =>
  Array.from({ length: n }, () => Math.random() < p);

export const initialHabits: Habit[] = [
  { id: "h1", name: "Uống 2L nước", streak: 12, difficulty: "easy", color: "#3b82f6", log: genLog(30, 0.8) },
  { id: "h2", name: "Thiền 10 phút", streak: 7, difficulty: "medium", color: "#06b6d4", log: genLog(30, 0.65) },
  { id: "h3", name: "Tập thể dục", streak: 23, difficulty: "hard", color: "#1d4ed8", log: genLog(30, 0.7) },
  { id: "h4", name: "Đọc sách", streak: 5, difficulty: "easy", color: "#0ea5e9", log: genLog(30, 0.55) },
  { id: "h5", name: "Học từ vựng", streak: 18, difficulty: "medium", color: "#2563eb", log: genLog(30, 0.75) },
  { id: "h6", name: "Ngủ trước 11h", streak: 3, difficulty: "hard", color: "#0284c7", log: genLog(30, 0.5) },
];

export const initialJournal: JournalEntry[] = [
  { id: "j1", date: "2026-05-05", title: "Ngày đầy năng lượng", content: "Hôm nay tôi hoàn thành xong phần lớn công việc. Cảm thấy rất hài lòng với chính mình." },
  { id: "j2", date: "2026-05-04", title: "Suy nghĩ cuối tuần", content: "Cuối tuần dành thời gian cho gia đình, đi dạo công viên." },
  { id: "j3", date: "2026-05-03", title: "Một khởi đầu mới", content: "Bắt đầu áp dụng phương pháp pomodoro vào học tập." },
  { id: "j4", date: "2026-05-02", title: "Học được điều mới", content: "Đọc xong chương 3 cuốn sách Atomic Habits." },
];

export const initialCountdowns: Countdown[] = [
  { id: "c1", title: "Bảo vệ đồ án", date: "2026-06-15", color: "#2563eb" },
  { id: "c2", title: "Sinh nhật mẹ", date: "2026-05-20", color: "#0ea5e9" },
  { id: "c3", title: "Du lịch Đà Lạt", date: "2026-07-01", color: "#06b6d4" },
  { id: "c4", title: "Thi cuối kỳ", date: "2026-05-25", color: "#1d4ed8" },
];

export const initialEvents: CalendarEvent[] = [
  { id: "e1", title: "Họp nhóm", start: 9, end: 10, day: 1, color: "#3b82f6" },
  { id: "e2", title: "Học React", start: 14, end: 16, day: 1, color: "#06b6d4" },
  { id: "e3", title: "Tập gym", start: 18, end: 19, day: 2, color: "#1d4ed8" },
  { id: "e4", title: "Cà phê bạn", start: 10, end: 11, day: 3, color: "#0ea5e9" },
  { id: "e5", title: "Đồ án", start: 13, end: 17, day: 4, color: "#2563eb" },
  { id: "e6", title: "Yoga", start: 7, end: 8, day: 5, color: "#0284c7" },
];

export const categories = ["Học tập", "Công việc", "Sức khỏe", "Phát triển", "Cá nhân"];
