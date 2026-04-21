import { useState } from "react";
// import { Bar } from "react-chartjs-2";
// import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip } from "chart.js";

// ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip);

const card = {
  backgroundColor: "#fff", borderRadius: "20px",
  border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px",
};
const inputSt = {
  fontSize: "13px", padding: "8px 12px", borderRadius: "10px",
  border: "1.5px solid #e5e5e0", background: "#fafaf8",
  color: "#111", outline: "none", width: "100%",
};

const subjects = [
  { name: "Mathematics", score: 88, color: "#3b82f6" },
  { name: "Physics",     score: 74, color: "#f59e0b" },
  { name: "English",     score: 92, color: "#22c55e" },
];

const months = [
  { name: "January",  pct: 96, color: "#22c55e", textColor: "#166534" },
  { name: "February", pct: 88, color: "#22c55e", textColor: "#166534" },
  { name: "March",    pct: 72, color: "#f59e0b", textColor: "#92400E" },
  { name: "April",    pct: 94, color: "#22c55e", textColor: "#166534" },
];

const getGrade = (s) => {
  if (s >= 90) return { g: "A+", bg: "#DCFCE7", color: "#166534" };
  if (s >= 80) return { g: "A",  bg: "#DCFCE7", color: "#166534" };
  if (s >= 70) return { g: "B",  bg: "#DBEAFE", color: "#1E40AF" };
  if (s >= 60) return { g: "C",  bg: "#FEF3C7", color: "#92400E" };
  return              { g: "F",  bg: "#FEE2E2", color: "#991B1B" };
};

const InfoRow = ({ label, value, valueColor }) => (
  <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", fontSize: "13px" }}>
    <span style={{ color: "#888" }}>{label}</span>
    <span style={{ color: valueColor || "#111" }}>{value}</span>
  </div>
);

export default function StudentProfilePage() {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    firstName: "Aryan", lastName: "Singh",
    email: "aryan@school.com", phone: "+91 98765 43210",
    dob: "2006-03-12", gender: "Male", address: "Pune, Maharashtra",
  });

  const scoreData = {
    labels: subjects.map((s) => s.name),
    datasets: [{
      label: "Score",
      data: subjects.map((s) => s.score),
      backgroundColor: subjects.map((s) => s.color),
      borderRadius: 6,
    }],
  };

  const InfoRow = ({ label, value, valueColor }) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f0f0ec", fontSize: "13px" }}>
      <span style={{ color: "#888" }}>{label}</span>
      <span style={{ color: valueColor || "#111" }}>{value}</span>
    </div>
  );

  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Student Profile</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>View and edit student information</p>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button onClick={() => setEditing(!editing)} style={{ padding: "10px 20px", fontSize: "13px", fontWeight: "500", borderRadius: "12px", border: "1.5px solid #d1d5db", background: "#fff", color: "#111", cursor: "pointer" }}>
            {editing ? "Cancel" : "Edit profile"}
          </button>
          <button style={{ padding: "10px 20px", fontSize: "13px", fontWeight: "500", borderRadius: "12px", border: "none", background: "#111", color: "#fff", cursor: "pointer" }}>
            Save changes
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: "16px", alignItems: "start" }}>

        {/* Left column */}
        <div>
          <div style={{ ...card, textAlign: "center" }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#DBEAFE", color: "#1E40AF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", fontWeight: "600", margin: "0 auto 12px" }}>AS</div>
            <p style={{ fontSize: "17px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Aryan Singh</p>
            <p style={{ fontSize: "13px", color: "#aaa", margin: "0 0 12px" }}>Student · Roll R001</p>
            <span style={{ background: "#DCFCE7", color: "#166534", fontSize: "12px", fontWeight: "500", padding: "3px 12px", borderRadius: "999px", display: "inline-block", marginBottom: "16px" }}>Active</span>
            <div style={{ borderTop: "1px solid #f0f0ec", paddingTop: "14px", textAlign: "left" }}>
              <InfoRow label="Email"   value="aryan@school.com"   valueColor="#3b82f6" />
              <InfoRow label="Phone"   value="+91 98765 43210" />
              <InfoRow label="DOB"     value="12 Mar 2006" />
              <InfoRow label="Gender"  value="Male" />
              <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", fontSize: "13px" }}>
                <span style={{ color: "#888" }}>Address</span>
                <span style={{ fontSize: "12px" }}>Pune, Maharashtra</span>
              </div>
            </div>
          </div>

          <div style={card}>
            <p style={{ fontSize: "14px", fontWeight: "600", color: "#111", margin: "0 0 14px" }}>Enrolled courses</p>
            {[{ name: "Mathematics", code: "CS-101", pill: { bg: "#DBEAFE", color: "#1E40AF" } },
              { name: "Physics",     code: "PH-201", pill: { bg: "#DBEAFE", color: "#1E40AF" } },
              { name: "English",     code: "EN-102", pill: { bg: "#DCFCE7", color: "#166534" } },
            ].map((c) => (
              <div key={c.code} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                <span style={{ fontSize: "13px" }}>{c.name}</span>
                <span style={{ background: c.pill.bg, color: c.pill.color, fontSize: "12px", fontWeight: "500", padding: "3px 10px", borderRadius: "999px" }}>{c.code}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginBottom: "16px" }}>
            {[
              { label: "Attendance", value: "92%",  color: "#166534" },
              { label: "Avg marks",  value: "78",   color: "#111"    },
              { label: "Grade",      value: "B+",   color: "#1E40AF" },
            ].map((s) => (
              <div key={s.label} style={{ background: "#eeeee8", borderRadius: "14px", padding: "16px 20px" }}>
                <p style={{ fontSize: "12px", color: "#888", margin: "0 0 4px" }}>{s.label}</p>
                <p style={{ fontSize: "30px", fontWeight: "400", color: s.color, margin: 0 }}>{s.value}</p>
              </div>
            ))}
          </div>

          {/* Edit / View form */}
          <div style={card}>
            <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Personal details</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Update student information</p>
            {editing ? (
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
                  {[["First name","firstName"],["Last name","lastName"],["Email","email"],["Phone","phone"],["Date of birth","dob"],].map(([label, key]) => (
                    <div key={key}>
                      <label style={{ fontSize: "12px", color: "#888", display: "block", marginBottom: "4px" }}>{label}</label>
                      <input type={key === "dob" ? "date" : "text"} value={form[key]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })} style={inputSt} />
                    </div>
                  ))}
                  <div>
                    <label style={{ fontSize: "12px", color: "#888", display: "block", marginBottom: "4px" }}>Gender</label>
                    <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} style={inputSt}>
                      {["Male", "Female", "Other"].map((g) => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "#888", display: "block", marginBottom: "4px" }}>Address</label>
                  <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                    style={{ ...inputSt, resize: "none" }} />
                </div>
              </div>
            ) : (
              <div>
                <InfoRow label="Full name" value={`${form.firstName} ${form.lastName}`} />
                <InfoRow label="Email"     value={form.email}   valueColor="#3b82f6" />
                <InfoRow label="Phone"     value={form.phone} />
                <InfoRow label="DOB"       value={form.dob} />
                <InfoRow label="Gender"    value={form.gender} />
                <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", fontSize: "13px" }}>
                  <span style={{ color: "#888" }}>Address</span><span>{form.address}</span>
                </div>
              </div>
            )}
          </div>

          {/* Marks table + chart */}
          <div style={card}>
            <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Subject-wise marks</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Scores across all subjects</p>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
              <thead>
                <tr style={{ borderBottom: "1.5px solid #e5e5e0" }}>
                  {["Subject", "Score", "Grade", "Progress", "Status"].map((h) => (
                    <th key={h} style={{ textAlign: "left", padding: "8px 12px", fontSize: "11px", fontWeight: "500", color: "#aaa" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {subjects.map((s, i) => {
                  const { g, bg, color } = getGrade(s.score);
                  return (
                    <tr key={s.name} style={{ borderBottom: i < subjects.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                      <td style={{ padding: "12px" }}>{s.name}</td>
                      <td style={{ padding: "12px" }}>{s.score}</td>
                      <td style={{ padding: "12px" }}><span style={{ background: bg, color, fontSize: "12px", fontWeight: "500", padding: "3px 10px", borderRadius: "999px" }}>{g}</span></td>
                      <td style={{ padding: "12px" }}>
                        <div style={{ height: 6, width: 120, background: "#e5e5e0", borderRadius: "999px", overflow: "hidden" }}>
                          <div style={{ height: "100%", width: `${s.score}%`, background: s.color, borderRadius: "999px" }} />
                        </div>
                      </td>
                      <td style={{ padding: "12px" }}><span style={{ background: "#DCFCE7", color: "#166534", fontSize: "12px", fontWeight: "500", padding: "3px 10px", borderRadius: "999px" }}>Pass</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div style={{ position: "relative", height: "160px", marginTop: "20px" }}>
              {/* <Bar data={scoreData} options={{ responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false } }, y: { min: 0, max: 100, grid: { color: "#f0f0ec" } } } }} /> */}
              <p style={{ textAlign: "center", color: "#aaa" }}>Chart not available</p>
            </div>
          </div>

          {/* Attendance monthly */}
          <div style={card}>
            <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>Attendance record</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Monthly breakdown</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {months.map((m) => (
                <div key={m.name}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", marginBottom: "4px" }}>
                    <span>{m.name}</span>
                    <span style={{ color: m.textColor, fontWeight: "500" }}>{m.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: "#e5e5e0", borderRadius: "999px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${m.pct}%`, background: m.color, borderRadius: "999px" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}