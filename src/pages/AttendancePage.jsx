import { useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, CartesianGrid, XAxis, YAxis, Bar } from "recharts";

const initialStudents = [
  { id: 1, name: "Aryan Singh", roll: "R001", av: "AS", avBg: "#DBEAFE", avTx: "#1E40AF", present: 18, absent: 2, late: 1, att: "" },
  { id: 2, name: "Priya Kumar", roll: "R002", av: "PK", avBg: "#DCFCE7", avTx: "#166534", present: 20, absent: 0, late: 1, att: "" },
  { id: 3, name: "Rahul Shah",  roll: "R003", av: "RS", avBg: "#EDE9FE", avTx: "#5B21B6", present: 15, absent: 4, late: 2, att: "" },
  { id: 4, name: "Neha Patel",  roll: "R004", av: "NP", avBg: "#FEF3C7", avTx: "#92400E", present: 19, absent: 1, late: 1, att: "" },
  { id: 5, name: "Amit Desai",  roll: "R005", av: "AD", avBg: "#DBEAFE", avTx: "#1E40AF", present: 17, absent: 3, late: 1, att: "" },
];

const pillStyle = { P: { bg:"#DCFCE7", color:"#166534" }, A: { bg:"#FEE2E2", color:"#991B1B" }, L: { bg:"#FEF3C7", color:"#92400E" } };
const btnStyle  = { P: { bg:"#DCFCE7", border:"#86efac", color:"#166534" }, A: { bg:"#FEE2E2", border:"#fca5a5", color:"#991B1B" }, L: { bg:"#FEF3C7", border:"#fcd34d", color:"#92400E" } };

const card = { backgroundColor:"#fff", borderRadius:"20px", border:"1px solid #e5e5e0", padding:"24px", marginBottom:"16px" };
const inputSt = { fontSize:"13px", padding:"8px 12px", borderRadius:"10px", border:"1.5px solid #e5e5e0", background:"#fafaf8", color:"#111", outline:"none" };

export default function AttendancePage() {
  const [students, setStudents] = useState(initialStudents);
  const [date, setDate]         = useState(new Date().toISOString().split("T")[0]);
  const [course, setCourse]     = useState("Mathematics");
  const [toast, setToast]       = useState("");

  const courses = ["Mathematics", "English", "Physics", "History"];

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const setAtt = (id, val) =>
    setStudents(students.map((s) => s.id === id ? { ...s, att: s.att === val ? "" : val } : s));

  const markAll = (val) => setStudents(students.map((s) => ({ ...s, att: val })));

  const present  = students.filter((s) => s.att === "P").length;
  const absent   = students.filter((s) => s.att === "A").length;
  const late     = students.filter((s) => s.att === "L").length;
  const avgAtt   = Math.round(students.reduce((a, s) => {
    const t = s.present + s.absent + s.late;
    return a + (s.present / t) * 100;
  }, 0) / students.length);

  const attendanceSummary = [
    { name: "Present", value: present, fill: "#22c55e" },
    { name: "Absent",  value: absent,  fill: "#f87171" },
    { name: "Late",    value: late,    fill: "#f59e0b" },
  ];

  return (
    <div style={{ backgroundColor:"#f5f4ef", minHeight:"100vh", padding:"32px 28px", fontFamily:"sans-serif" }}>

      {toast && (
        <div style={{ background:"#DCFCE7", color:"#166534", border:"1px solid #86efac", borderRadius:"12px", padding:"10px 18px", fontSize:"13px", marginBottom:"16px" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px", flexWrap:"wrap", gap:"12px" }}>
        <div>
          <h1 style={{ fontSize:"24px", fontWeight:"600", color:"#111", margin:0 }}>Attendance</h1>
          <p style={{ fontSize:"13px", color:"#aaa", marginTop:"2px" }}>Mark daily attendance for each student</p>
        </div>
        <div style={{ display:"flex", gap:"10px" }}>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={inputSt} />
          <select value={course} onChange={(e) => setCourse(e.target.value)} style={inputSt}>
            {courses.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px", marginBottom:"20px" }}>
        {[
          { label:"Total students", value: students.length, color:"#111" },
          { label:"Present today",  value: present,          color:"#166534" },
          { label:"Absent today",   value: absent,           color:"#991B1B" },
          { label:"Avg attendance", value: avgAtt + "%",     color:"#111" },
        ].map((s) => (
          <div key={s.label} style={{ background:"#eeeee8", borderRadius:"14px", padding:"16px 20px" }}>
            <p style={{ fontSize:"12px", color:"#888", margin:"0 0 4px" }}>{s.label}</p>
            <p style={{ fontSize:"30px", fontWeight:"400", color: s.color, margin:0 }}>{s.value}</p>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"20px" }}>
        <div style={card}>
          <p style={{ fontSize:"15px", fontWeight:"600", color:"#111", margin:"0 0 8px" }}>Attendance split</p>
          <div style={{ position:"relative", height:"240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendanceSummary}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  innerRadius={50}
                  paddingAngle={4}
                  stroke="none"
                >
                  {attendanceSummary.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}`, 'Students']} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div style={card}>
          <p style={{ fontSize:"15px", fontWeight:"600", color:"#111", margin:"0 0 8px" }}>Daily trend</p>
          <p style={{ fontSize:"12px", color:"#aaa", margin:"0 0 16px" }}>Use attendance buttons to update status instantly</p>
          <div style={{ position:"relative", height:"240px" }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={students.map((s) => ({ name: s.name, Present: s.present, Absent: s.absent, Late: s.late })) } margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0ec" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#777" }} interval={0} angle={-30} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 11, fill: "#777" }} />
                <Tooltip formatter={(value) => [`${value}`, 'Days']} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Present" stackId="a" fill="#22c55e" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Absent" stackId="a" fill="#f87171" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Late" stackId="a" fill="#f59e0b" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Mark attendance table */}
      <div style={card}>
        <p style={{ fontSize:"16px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>Mark attendance</p>
        <p style={{ fontSize:"13px", color:"#aaa", margin:"0 0 18px" }}>P = Present &nbsp;·&nbsp; A = Absent &nbsp;·&nbsp; L = Late</p>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"14px" }}>
            <thead>
              <tr style={{ borderBottom:"1.5px solid #e5e5e0" }}>
                {["Student","Roll no.","Overall %","Mark","Status"].map((h) => (
                  <th key={h} style={{ textAlign:"left", padding:"9px 12px", fontSize:"12px", fontWeight:"500", color:"#aaa" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => {
                const total = s.present + s.absent + s.late;
                const pct   = Math.round((s.present / total) * 100);
                const pill  = pillStyle[s.att] || { bg:"#DBEAFE", color:"#1E40AF" };
                return (
                  <tr key={s.id} style={{ borderBottom: i < students.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                    <td style={{ padding:"13px 12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                        <div style={{ width:32, height:32, borderRadius:"50%", background:s.avBg, color:s.avTx, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"600" }}>{s.av}</div>
                        <span style={{ fontWeight:"500" }}>{s.name}</span>
                      </div>
                    </td>
                    <td style={{ padding:"13px 12px", color:"#888" }}>{s.roll}</td>
                    <td style={{ padding:"13px 12px" }}>{pct}%</td>
                    <td style={{ padding:"13px 12px" }}>
                      <div style={{ display:"flex", gap:"6px" }}>
                        {["P","A","L"].map((v) => {
                          const active = s.att === v;
                          const bs = btnStyle[v];
                          return (
                            <button key={v} onClick={() => setAtt(s.id, v)} style={{
                              width:36, height:36, borderRadius:"8px", fontSize:"13px", fontWeight:"600", cursor:"pointer",
                              background: active ? bs.bg : "#fff",
                              border: `1.5px solid ${active ? bs.border : "#e5e5e0"}`,
                              color: active ? bs.color : "#888",
                            }}>{v}</button>
                          );
                        })}
                      </div>
                    </td>
                    <td style={{ padding:"13px 12px" }}>
                      <span style={{ background: pill.bg, color: pill.color, fontSize:"12px", fontWeight:"500", padding:"3px 11px", borderRadius:"999px" }}>
                        {s.att || "Not marked"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop:"16px", display:"flex", gap:"10px" }}>
          <button onClick={() => showToast("Attendance saved!")} style={{ padding:"10px 22px", fontSize:"14px", fontWeight:"500", borderRadius:"12px", border:"none", background:"#111", color:"#fff", cursor:"pointer" }}>Save attendance</button>
          <button onClick={() => markAll("P")} style={{ padding:"10px 22px", fontSize:"14px", fontWeight:"500", borderRadius:"12px", border:"1.5px solid #d1d5db", background:"#fff", color:"#111", cursor:"pointer" }}>Mark all present</button>
        </div>
      </div>

      {/* Summary table */}
      <div style={card}>
        <p style={{ fontSize:"16px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>Attendance summary</p>
        <p style={{ fontSize:"13px", color:"#aaa", margin:"0 0 18px" }}>Monthly overview per student</p>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"14px" }}>
          <thead>
            <tr style={{ borderBottom:"1.5px solid #e5e5e0" }}>
              {["Student","Present","Absent","Late","Attendance %","Status"].map((h) => (
                <th key={h} style={{ textAlign:"left", padding:"9px 12px", fontSize:"12px", fontWeight:"500", color:"#aaa" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => {
              const total = s.present + s.absent + s.late;
              const pct   = Math.round((s.present / total) * 100);
              const st    = pct >= 85 ? { bg:"#DCFCE7", color:"#166534", label:"Good" } : pct >= 70 ? { bg:"#FEF3C7", color:"#92400E", label:"Average" } : { bg:"#FEE2E2", color:"#991B1B", label:"Low" };
              const barColor = pct >= 85 ? "#22c55e" : pct >= 70 ? "#f59e0b" : "#ef4444";
              return (
                <tr key={s.id} style={{ borderBottom: i < students.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                  <td style={{ padding:"13px 12px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                      <div style={{ width:32, height:32, borderRadius:"50%", background:s.avBg, color:s.avTx, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"600" }}>{s.av}</div>
                      <span style={{ fontWeight:"500" }}>{s.name}</span>
                    </div>
                  </td>
                  <td style={{ padding:"13px 12px", color:"#166534", fontWeight:"500" }}>{s.present}</td>
                  <td style={{ padding:"13px 12px", color:"#991B1B", fontWeight:"500" }}>{s.absent}</td>
                  <td style={{ padding:"13px 12px", color:"#92400E", fontWeight:"500" }}>{s.late}</td>
                  <td style={{ padding:"13px 12px" }}>
                    <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                      <span>{pct}%</span>
                      <div style={{ height:6, width:80, background:"#e5e5e0", borderRadius:"999px", overflow:"hidden" }}>
                        <div style={{ height:"100%", width:`${pct}%`, background: barColor, borderRadius:"999px" }} />
                      </div>
                    </div>
                  </td>
                  <td style={{ padding:"13px 12px" }}>
                    <span style={{ background:st.bg, color:st.color, fontSize:"12px", fontWeight:"500", padding:"3px 11px", borderRadius:"999px" }}>{st.label}</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}