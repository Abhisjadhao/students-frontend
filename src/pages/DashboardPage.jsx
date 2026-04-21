import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const card = {
  backgroundColor: "#fff", borderRadius: "20px",
  border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px",
};

const recentStudents = [
  { name: "Aryan Singh",  av: "AS", avBg: "#DBEAFE", avTx: "#1E40AF", course: "Mathematics", att: "92%", grade: "A",  gStyle: { bg: "#DCFCE7", color: "#166534" } },
  { name: "Priya Kumar",  av: "PK", avBg: "#DCFCE7", avTx: "#166634", course: "English",     att: "98%", grade: "A+", gStyle: { bg: "#DCFCE7", color: "#166534" } },
  { name: "Rahul Shah",   av: "RS", avBg: "#EDE9FE", avTx: "#5B21B6", course: "Physics",     att: "71%", grade: "F",  gStyle: { bg: "#FEE2E2", color: "#991B1B" } },
  { name: "Neha Patel",   av: "NP", avBg: "#FEF3C7", avTx: "#92400E", course: "History",     att: "88%", grade: "B",  gStyle: { bg: "#DBEAFE", color: "#1E40AF" } },
  { name: "Amit Desai",   av: "AD", avBg: "#DBEAFE", avTx: "#1E40AF", course: "Mathematics", att: "81%", grade: "C",  gStyle: { bg: "#FEF3C7", color: "#92400E" } },
];

const activity = [
  { text: <>Priya Kumar enrolled in <b>English</b></>,          time: "2 mins ago"   },
  { text: <>Attendance marked for <b>Mathematics</b></>,        time: "18 mins ago"  },
  { text: <>Marks updated for <b>Physics — Mid-term</b></>,     time: "1 hr ago"     },
  { text: <>New course <b>Chemistry</b> added</>,               time: "3 hrs ago"    },
  { text: <>Rahul Shah profile updated</>,                      time: "Yesterday"    },
];

const attendanceChartData = [
  { day: "Mon", Present: 118, Absent: 24 },
  { day: "Tue", Present: 125, Absent: 17 },
  { day: "Wed", Present: 112, Absent: 30 },
  { day: "Thu", Present: 130, Absent: 12 },
  { day: "Fri", Present: 121, Absent: 21 },
];

const gradeChartData = [
  { grade: "A+", Students: 12 },
  { grade: "A", Students: 28 },
  { grade: "B", Students: 35 },
  { grade: "C", Students: 30 },
  { grade: "D", Students: 20 },
  { grade: "F", Students: 17 },
];

const gradeColorMap = ["#22c55e", "#22c55e", "#3b82f6", "#f59e0b", "#f59e0b", "#f87171"];

const attendancePieData = [
  { name: "Present", value: 118 + 125 + 112 + 130 + 121, fill: "#22c55e" },
  { name: "Absent", value: 24 + 17 + 30 + 12 + 21, fill: "#f87171" },
];

const courses = [
  { name: "Mathematics", pct: 76, color: "#3b82f6" },
  { name: "English",     pct: 60, color: "#22c55e" },
  { name: "Physics",     pct: 50, color: "#f59e0b" },
  { name: "History",     pct: 30, color: "#f87171" },
];

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });

  const attData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      { label: "Present", data: [118, 125, 112, 130, 121], backgroundColor: "#22c55e", borderRadius: 6 },
      { label: "Absent",  data: [24,  17,  30,  12,  21],  backgroundColor: "#f87171", borderRadius: 6 },
    ],
  };

  const gradeData = {
    labels: ["A+", "A", "B", "C", "D", "F"],
    datasets: [{
      label: "Students",
      data: [12, 28, 35, 30, 20, 17],
      backgroundColor: ["#22c55e","#22c55e","#3b82f6","#f59e0b","#f59e0b","#f87171"],
      borderRadius: 6,
    }],
  };

  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Dashboard</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Welcome back, Admin</p>
        </div>
        <span style={{ fontSize: "13px", color: "#888", background: "#eeeee8", padding: "8px 16px", borderRadius: "10px" }}>{today}</span>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "12px", marginBottom: "16px" }}>
        {[
          { label: "Total students",  value: "142",  color: "#111"    },
          { label: "Total courses",   value: "8",    color: "#111"    },
          { label: "Teachers",        value: "12",   color: "#111"    },
          { label: "Avg attendance",  value: "86%",  color: "#166534" },
        ].map((s) => (
          <div key={s.label} style={{ background: "#eeeee8", borderRadius: "14px", padding: "16px 20px" }}>
            <p style={{ fontSize: "12px", color: "#888", margin: "0 0 4px" }}>{s.label}</p>
            <p style={{ fontSize: "30px", fontWeight: "400", color: s.color, margin: 0 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }}>
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Attendance this week</p>
          <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Daily present vs absent</p>
          <div style={{ position: "relative", height: "220px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#777" }} />
                <YAxis tick={{ fontSize: 12, fill: "#777" }} />
                <Tooltip formatter={(value) => [`${value}`, 'Students']} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Present" fill="#22c55e" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Absent" fill="#f87171" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Grade distribution</p>
          <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Students per grade band</p>
          <div style={{ position: "relative", height: "220px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gradeChartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                <XAxis dataKey="grade" tick={{ fontSize: 12, fill: "#777" }} />
                <YAxis tick={{ fontSize: 12, fill: "#777" }} />
                <Tooltip formatter={(value) => [`${value}`, 'Students']} />
                <Bar dataKey="Students" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Table + Capacity */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "16px", marginBottom: "16px" }}>
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Recent students</p>
          <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Last 5 enrolled students</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
            <thead>
              <tr style={{ borderBottom: "1.5px solid #e5e5e0" }}>
                {["Student", "Course", "Attendance", "Grade"].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: "11px", fontWeight: "500", color: "#aaa" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentStudents.map((s, i) => (
                <tr key={s.name} style={{ borderBottom: i < recentStudents.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                  <td style={{ padding: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: 32, height: 32, borderRadius: "50%", background: s.avBg, color: s.avTx, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: "600" }}>{s.av}</div>
                      <span style={{ fontWeight: "500" }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "12px", color: "#888" }}>{s.course}</td>
                  <td style={{ padding: "12px" }}>{s.att}</td>
                  <td style={{ padding: "12px" }}>
                    <span style={{ background: s.gStyle.bg, color: s.gStyle.color, fontSize: "12px", fontWeight: "500", padding: "3px 10px", borderRadius: "999px" }}>{s.grade}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Course capacity</p>
          <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Enrollment fill rate</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {courses.map((c) => (
              <div key={c.name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "5px" }}>
                  <span>{c.name}</span><span style={{ color: "#888" }}>{c.pct}%</span>
                </div>
                <div style={{ height: 6, background: "#e5e5e0", borderRadius: "999px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${c.pct}%`, background: c.color, borderRadius: "999px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Recent activity</p>
        <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Latest actions in the system</p>
        {activity.map((a, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < activity.length - 1 ? "1px solid #f0f0ec" : "none", fontSize: "13px" }}>
            <span style={{ color: "#555" }}>{a.text}</span>
            <span style={{ color: "#aaa", fontSize: "12px" }}>{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}