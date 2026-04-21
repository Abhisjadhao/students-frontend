import { useState } from "react";

const initialMarks = [
  { id:1, name:"Aryan Singh", roll:"R001", avBg:"#DBEAFE", avTx:"#1E40AF", score:88, remarks:"Excellent"          },
  { id:2, name:"Priya Kumar", roll:"R002", avBg:"#DCFCE7", avTx:"#166534", score:95, remarks:"Outstanding"        },
  { id:3, name:"Rahul Shah",  roll:"R003", avBg:"#EDE9FE", avTx:"#5B21B6", score:42, remarks:"Needs improvement"  },
  { id:4, name:"Neha Patel",  roll:"R004", avBg:"#FEF3C7", avTx:"#92400E", score:74, remarks:"Good"               },
  { id:5, name:"Amit Desai",  roll:"R005", avBg:"#DBEAFE", avTx:"#1E40AF", score:68, remarks:"Average"            },
];

const getGrade = (s) => {
  if (s >= 90) return { g:"A+", bg:"#DCFCE7", color:"#166534" };
  if (s >= 80) return { g:"A",  bg:"#DCFCE7", color:"#166534" };
  if (s >= 70) return { g:"B",  bg:"#DBEAFE", color:"#1E40AF" };
  if (s >= 60) return { g:"C",  bg:"#FEF3C7", color:"#92400E" };
  if (s >= 50) return { g:"D",  bg:"#FEF3C7", color:"#92400E" };
  return               { g:"F",  bg:"#FEE2E2", color:"#991B1B" };
};

const card = { backgroundColor:"#fff", borderRadius:"20px", border:"1px solid #e5e5e0", padding:"24px", marginBottom:"16px" };
const inputSt = { fontSize:"13px", padding:"8px 12px", borderRadius:"10px", border:"1.5px solid #e5e5e0", background:"#fafaf8", color:"#111", outline:"none" };

export default function MarksPage() {
  const [marks, setMarks]   = useState(initialMarks);
  const [course, setCourse] = useState("Mathematics");
  const [exam, setExam]     = useState("Mid-term exam");
  const [toast, setToast]   = useState("");
  const [sorted, setSorted] = useState(false);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const updateScore = (id, val) =>
    setMarks(marks.map((m) => m.id === id ? { ...m, score: Math.min(100, Math.max(0, parseInt(val) || 0)) } : m));

  const updateRemark = (id, val) =>
    setMarks(marks.map((m) => m.id === id ? { ...m, remarks: val } : m));

  const sortedMarks = sorted ? [...marks].sort((a, b) => b.score - a.score) : marks;

  const scores  = marks.map((m) => m.score);
  const avg     = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
  const highest = Math.max(...scores);
  const lowest  = Math.min(...scores);
  const passRate = Math.round((marks.filter((m) => m.score >= 50).length / marks.length) * 100);

  const gradeDist = marks.reduce((acc, m) => {
    const { g } = getGrade(m.score);
    acc[g] = (acc[g] || 0) + 1;
    return acc;
  }, {});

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
          <h1 style={{ fontSize:"24px", fontWeight:"600", color:"#111", margin:0 }}>Marks & Grades</h1>
          <p style={{ fontSize:"13px", color:"#aaa", marginTop:"2px" }}>Enter and review student exam scores</p>
        </div>
        <div style={{ display:"flex", gap:"10px" }}>
          <select value={course} onChange={(e) => setCourse(e.target.value)} style={inputSt}>
            {["Mathematics","English","Physics","History"].map((c) => <option key={c}>{c}</option>)}
          </select>
          <select value={exam} onChange={(e) => setExam(e.target.value)} style={inputSt}>
            {["Mid-term exam","Final exam","Unit test 1"].map((e) => <option key={e}>{e}</option>)}
          </select>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px", marginBottom:"20px" }}>
        {[
          { label:"Class average", value: avg + "%",     color:"#111"     },
          { label:"Highest score", value: highest,       color:"#166534"  },
          { label:"Lowest score",  value: lowest,        color:"#991B1B"  },
          { label:"Pass rate",     value: passRate + "%",color:"#111"     },
        ].map((s) => (
          <div key={s.label} style={{ background:"#eeeee8", borderRadius:"14px", padding:"16px 20px" }}>
            <p style={{ fontSize:"12px", color:"#888", margin:"0 0 4px" }}>{s.label}</p>
            <p style={{ fontSize:"30px", fontWeight:"400", color: s.color, margin:0 }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Marks table */}
      <div style={card}>
        <p style={{ fontSize:"16px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>Enter / edit marks</p>
        <p style={{ fontSize:"13px", color:"#aaa", margin:"0 0 18px" }}>Type score out of 100 — grade is auto-calculated</p>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"14px", minWidth:"580px" }}>
            <thead>
              <tr style={{ borderBottom:"1.5px solid #e5e5e0" }}>
                {["Student","Roll no.","Score /100","Grade","Progress","Remarks"].map((h) => (
                  <th key={h} style={{ textAlign:"left", padding:"9px 12px", fontSize:"12px", fontWeight:"500", color:"#aaa" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedMarks.map((m, i) => {
                const { g, bg, color } = getGrade(m.score);
                const barColor = m.score >= 70 ? "#22c55e" : m.score >= 50 ? "#f59e0b" : "#ef4444";
                return (
                  <tr key={m.id} style={{ borderBottom: i < marks.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                    <td style={{ padding:"13px 12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                        <div style={{ width:32, height:32, borderRadius:"50%", background:m.avBg, color:m.avTx, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:"600" }}>
                          {m.name.split(" ").map((w) => w[0]).join("")}
                        </div>
                        <span style={{ fontWeight:"500" }}>{m.name}</span>
                      </div>
                    </td>
                    <td style={{ padding:"13px 12px", color:"#888" }}>{m.roll}</td>
                    <td style={{ padding:"13px 12px" }}>
                      <input type="number" min="0" max="100" value={m.score}
                        onChange={(e) => updateScore(m.id, e.target.value)}
                        style={{ width:70, textAlign:"center", fontSize:"14px", padding:"6px 8px", borderRadius:"10px", border:"1.5px solid #e5e5e0", background:"#fafaf8", color:"#111", outline:"none" }} />
                    </td>
                    <td style={{ padding:"13px 12px" }}>
                      <span style={{ background: bg, color, fontSize:"12px", fontWeight:"500", padding:"3px 11px", borderRadius:"999px" }}>{g}</span>
                    </td>
                    <td style={{ padding:"13px 12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
                        <div style={{ height:6, width:80, background:"#e5e5e0", borderRadius:"999px", overflow:"hidden" }}>
                          <div style={{ height:"100%", width:`${m.score}%`, background: barColor, borderRadius:"999px" }} />
                        </div>
                        <span style={{ fontSize:"12px", color:"#888" }}>{m.score}</span>
                      </div>
                    </td>
                    <td style={{ padding:"13px 12px" }}>
                      <input type="text" value={m.remarks}
                        onChange={(e) => updateRemark(m.id, e.target.value)}
                        style={{ width:150, fontSize:"12px", padding:"6px 10px", borderRadius:"10px", border:"1.5px solid #e5e5e0", background:"#fafaf8", color:"#111", outline:"none" }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop:"16px", display:"flex", gap:"10px" }}>
          <button onClick={() => showToast("Marks saved!")} style={{ padding:"10px 22px", fontSize:"14px", fontWeight:"500", borderRadius:"12px", border:"none", background:"#111", color:"#fff", cursor:"pointer" }}>Save marks</button>
          <button onClick={() => setSorted(!sorted)} style={{ padding:"10px 22px", fontSize:"14px", fontWeight:"500", borderRadius:"12px", border:"1.5px solid #d1d5db", background:"#fff", color:"#111", cursor:"pointer" }}>
            {sorted ? "Original order" : "Sort by score"}
          </button>
        </div>
      </div>

      {/* Grade distribution */}
      <div style={card}>
        <p style={{ fontSize:"16px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>Grade distribution</p>
        <p style={{ fontSize:"13px", color:"#aaa", margin:"0 0 18px" }}>Number of students per grade</p>
        <div style={{ display:"flex", gap:"12px", flexWrap:"wrap" }}>
          {Object.entries(gradeDist).map(([g, count]) => {
            const { bg, color } = getGrade(g === "A+" ? 95 : g === "A" ? 85 : g === "B" ? 75 : g === "C" ? 65 : g === "D" ? 55 : 0);
            return (
              <div key={g} style={{ background:"#eeeee8", borderRadius:"14px", padding:"14px 20px", minWidth:"90px", textAlign:"center" }}>
                <p style={{ fontSize:"11px", color:"#888", margin:"0 0 6px" }}>Grade {g}</p>
                <p style={{ fontSize:"28px", fontWeight:"400", color:"#111", margin:"0 0 6px" }}>{count}</p>
                <span style={{ background:bg, color, fontSize:"12px", fontWeight:"500", padding:"3px 10px", borderRadius:"999px" }}>{g}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}