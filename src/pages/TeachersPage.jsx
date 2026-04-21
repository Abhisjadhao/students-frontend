import { useState } from "react";

const avColors = [
  { bg: "#DBEAFE", tx: "#1E40AF" },
  { bg: "#DCFCE7", tx: "#166534" },
  { bg: "#EDE9FE", tx: "#5B21B6" },
  { bg: "#FEF3C7", tx: "#92400E" },
  { bg: "#FBEAF0", tx: "#993556" },
];

const deptPill = {
  Science:  { bg: "#DBEAFE", color: "#1E40AF" },
  Language: { bg: "#DCFCE7", color: "#166534" },
  Arts:     { bg: "#FEF3C7", color: "#92400E" },
  Commerce: { bg: "#EDE9FE", color: "#5B21B6" },
};

const initialTeachers = [
  { id:1, name:"Mr. Sharma", empId:"T001", email:"sharma@school.com", phone:"+91 98111 11111", subject:"Mathematics", dept:"Science",  qual:"M.Sc Maths",   exp:8,  students:30, status:"Active"   },
  { id:2, name:"Ms. Verma",  empId:"T002", email:"verma@school.com",  phone:"+91 98222 22222", subject:"English",     dept:"Language", qual:"M.A English",  exp:5,  students:25, status:"Active"   },
  { id:3, name:"Mr. Khan",   empId:"T003", email:"khan@school.com",   phone:"+91 98333 33333", subject:"Physics",     dept:"Science",  qual:"M.Sc Physics", exp:10, students:20, status:"Active"   },
  { id:4, name:"Ms. Patel",  empId:"T004", email:"patel@school.com",  phone:"+91 98444 44444", subject:"History",     dept:"Arts",     qual:"M.A History",  exp:6,  students:12, status:"On Leave" },
  { id:5, name:"Dr. Mehta",  empId:"T005", email:"mehta@school.com",  phone:"+91 98555 55555", subject:"Chemistry",   dept:"Science",  qual:"Ph.D Chem",    exp:12, students:28, status:"Active"   },
];

const initialAssignments = [
  { id:1, subject:"Mathematics", cls:"Class 10-A", students:30, schedule:"Mon Wed Fri · 9am",  status:"Active"  },
  { id:2, subject:"Mathematics", cls:"Class 10-B", students:28, schedule:"Tue Thu · 10am",      status:"Active"  },
  { id:3, subject:"Algebra",     cls:"Class 9-A",  students:25, schedule:"Mon · 11am",          status:"Pending" },
];

const emptyForm = { name:"", empId:"", email:"", phone:"", subject:"Mathematics", dept:"Science", qual:"", exp:"" };

// ── shared style tokens ──────────────────────────────────
const card  = { backgroundColor:"#fff", borderRadius:"20px", border:"1px solid #e5e5e0", padding:"24px", marginBottom:"16px" };
const inSt  = { fontSize:"13px", padding:"8px 12px", borderRadius:"10px", border:"1.5px solid #e5e5e0", background:"#fafaf8", color:"#111", outline:"none", width:"100%" };
const Pill  = ({ label, bg, color }) => (
  <span style={{ background:bg, color, fontSize:"12px", fontWeight:"500", padding:"3px 11px", borderRadius:"999px", display:"inline-block" }}>{label}</span>
);
const StatusPill = ({ status }) => status === "Active"
  ? <Pill label="Active"   bg="#DCFCE7" color="#166534" />
  : <Pill label={status}   bg="#FEF3C7" color="#92400E" />;

const Avatar = ({ name, index, size = 38 }) => {
  const c   = avColors[index % avColors.length];
  const ini = name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:c.bg, color:c.tx, display:"flex", alignItems:"center", justifyContent:"center", fontSize: size > 40 ? "15px" : "12px", fontWeight:"600", flexShrink:0 }}>
      {ini}
    </div>
  );
};

// ── main component ───────────────────────────────────────
export default function TeachersPage() {
  const [teachers,     setTeachers]     = useState(initialTeachers);
  const [assignments,  setAssignments]  = useState(initialAssignments);
  const [selectedId,   setSelectedId]   = useState(1);
  const [showForm,     setShowForm]     = useState(false);
  const [form,         setForm]         = useState(emptyForm);
  const [search,       setSearch]       = useState("");
  const [deptFilter,   setDeptFilter]   = useState("");
  const [toast,        setToast]        = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };
  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const selectedTeacher = teachers.find(t => t.id === selectedId) || teachers[0];

  const addTeacher = () => {
    if (!form.name.trim() || !form.empId.trim()) return;
    const t = { id: Date.now(), ...form, exp: parseInt(form.exp) || 0, students: 0, status: "Active" };
    setTeachers([...teachers, t]);
    setForm(emptyForm);
    setShowForm(false);
    showToast(`"${t.name}" added successfully!`);
  };

  const removeTeacher = (id) => {
    const remaining = teachers.filter(t => t.id !== id);
    setTeachers(remaining);
    if (selectedId === id && remaining.length) setSelectedId(remaining[0].id);
    showToast("Teacher removed.");
  };

  const addAssignment = () => {
    const newA = {
      id: Date.now(),
      subject: selectedTeacher?.subject || "Mathematics",
      cls: "Class 10-A",
      students: 30,
      schedule: "Mon Wed Fri · 9am",
      status: "Active",
    };
    setAssignments([...assignments, newA]);
    showToast("Assignment added.");
  };

  const removeAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
    showToast("Assignment removed.");
  };

  const filtered = teachers.filter(t => {
    const q = search.toLowerCase();
    return (!q || t.name.toLowerCase().includes(q) || t.subject.toLowerCase().includes(q) || t.empId.toLowerCase().includes(q))
      && (!deptFilter || t.dept === deptFilter);
  });

  // ── render ───────────────────────────────────────────
  return (
    <div style={{ backgroundColor:"#f5f4ef", minHeight:"100vh", padding:"32px 28px", fontFamily:"sans-serif" }}>

      {/* Toast */}
      {toast && (
        <div style={{ background:"#DCFCE7", color:"#166534", border:"1px solid #86efac", borderRadius:"12px", padding:"10px 18px", fontSize:"13px", marginBottom:"16px" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"20px", flexWrap:"wrap", gap:"10px" }}>
        <div>
          <h1 style={{ fontSize:"24px", fontWeight:"600", color:"#111", margin:0 }}>Teachers</h1>
          <p style={{ fontSize:"13px", color:"#aaa", marginTop:"2px" }}>Manage teacher list and subject assignments</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ padding:"10px 20px", fontSize:"13px", fontWeight:"500", borderRadius:"12px", border:"none", background:"#1E40AF", color:"#fff", cursor:"pointer" }}>
          Add Teacher
        </button>
      </div>

      {/* Add Teacher Form */}
      {showForm && (
        <div style={card}>
          <p style={{ fontSize:"15px", fontWeight:"600", color:"#111", margin:"0 0 16px" }}>Add New Teacher</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))", gap:"12px", marginBottom:"16px" }}>
            <input type="text" placeholder="Full Name" value={form.name} onChange={f("name")} style={inSt} />
            <input type="text" placeholder="Employee ID" value={form.empId} onChange={f("empId")} style={inSt} />
            <input type="email" placeholder="Email" value={form.email} onChange={f("email")} style={inSt} />
            <input type="tel" placeholder="Phone" value={form.phone} onChange={f("phone")} style={inSt} />
            <select value={form.subject} onChange={f("subject")} style={inSt}>
              {["Mathematics","English","Physics","Chemistry","History","Biology","Geography","Economics"].map(s => <option key={s}>{s}</option>)}
            </select>
            <select value={form.dept} onChange={f("dept")} style={inSt}>
              {["Science","Language","Arts","Commerce"].map(d => <option key={d}>{d}</option>)}
            </select>
            <input type="text" placeholder="Qualification" value={form.qual} onChange={f("qual")} style={inSt} />
            <input type="number" placeholder="Experience (years)" value={form.exp} onChange={f("exp")} style={inSt} />
          </div>
          <div style={{ display:"flex", gap:"8px" }}>
            <button onClick={addTeacher} style={{ padding:"8px 16px", fontSize:"13px", fontWeight:"500", borderRadius:"8px", border:"none", background:"#16A34A", color:"#fff", cursor:"pointer" }}>
              Add Teacher
            </button>
            <button onClick={() => { setShowForm(false); setForm(emptyForm); }} style={{ padding:"8px 16px", fontSize:"13px", fontWeight:"500", borderRadius:"8px", border:"1.5px solid #e5e5e0", background:"#fff", color:"#666", cursor:"pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Teacher Profile Card */}
      <div style={card}>
        <div style={{ display:"flex", alignItems:"center", gap:"16px", marginBottom:"20px" }}>
          <Avatar name={selectedTeacher.name} index={selectedTeacher.id - 1} size={48} />
          <div>
            <p style={{ fontSize:"18px", fontWeight:"600", color:"#111", margin:0 }}>{selectedTeacher.name}</p>
            <p style={{ fontSize:"13px", color:"#666", margin:"2px 0" }}>{selectedTeacher.subject} • {selectedTeacher.dept}</p>
            <p style={{ fontSize:"12px", color:"#aaa", margin:0 }}>{selectedTeacher.qual} • {selectedTeacher.exp} years exp</p>
          </div>
          <div style={{ marginLeft:"auto" }}>
            <StatusPill status={selectedTeacher.status} />
          </div>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(120px, 1fr))", gap:"16px", marginBottom:"20px" }}>
          <div style={{ textAlign:"center" }}>
            <p style={{ fontSize:"20px", fontWeight:"600", color:"#111", margin:0 }}>{selectedTeacher.students}</p>
            <p style={{ fontSize:"12px", color:"#aaa", margin:0 }}>Students</p>
          </div>
          <div style={{ textAlign:"center" }}>
            <p style={{ fontSize:"20px", fontWeight:"600", color:"#111", margin:0 }}>{selectedTeacher.exp}</p>
            <p style={{ fontSize:"12px", color:"#aaa", margin:0 }}>Years Exp</p>
          </div>
          <div style={{ textAlign:"center" }}>
            <p style={{ fontSize:"20px", fontWeight:"600", color:"#111", margin:0 }}>{assignments.filter(a => a.subject === selectedTeacher.subject).length}</p>
            <p style={{ fontSize:"12px", color:"#aaa", margin:0 }}>Assignments</p>
          </div>
        </div>
        <div style={{ display:"flex", gap:"8px", flexWrap:"wrap" }}>
          <button onClick={addAssignment} style={{ padding:"8px 16px", fontSize:"13px", fontWeight:"500", borderRadius:"8px", border:"none", background:"#1E40AF", color:"#fff", cursor:"pointer" }}>
            Add Assignment
          </button>
          <button onClick={() => removeTeacher(selectedTeacher.id)} style={{ padding:"8px 16px", fontSize:"13px", fontWeight:"500", borderRadius:"8px", border:"1.5px solid #fca5a5", background:"#fff", color:"#dc2626", cursor:"pointer" }}>
            Remove Teacher
          </button>
        </div>
      </div>

      {/* Assignments Table */}
      <div style={card}>
        <p style={{ fontSize:"15px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>Subject Assignments</p>
        <p style={{ fontSize:"12px", color:"#aaa", margin:"0 0 16px" }}>Classes assigned to {selectedTeacher.name}</p>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"13px" }}>
            <thead>
              <tr style={{ borderBottom:"1.5px solid #e5e5e0" }}>
                {["Subject","Class","Students","Schedule","Status","Action"].map(h => (
                  <th key={h} style={{ textAlign:"left", padding:"9px 12px", fontSize:"11px", fontWeight:"500", color:"#aaa" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {assignments.map((a, i) => (
                <tr key={a.id} style={{ borderBottom: i < assignments.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                  <td style={{ padding:"13px 12px", fontWeight:"500" }}>{a.subject}</td>
                  <td style={{ padding:"13px 12px", color:"#888" }}>{a.cls}</td>
                  <td style={{ padding:"13px 12px" }}>{a.students}</td>
                  <td style={{ padding:"13px 12px", color:"#888", fontSize:"12px" }}>{a.schedule}</td>
                  <td style={{ padding:"13px 12px" }}>
                    <StatusPill status={a.status} />
                  </td>
                  <td style={{ padding:"13px 12px" }}>
                    <button onClick={() => removeAssignment(a.id)} style={{ padding:"5px 12px", fontSize:"12px", fontWeight:"500", borderRadius:"8px", border:"1.5px solid #fca5a5", background:"#fff", color:"#dc2626", cursor:"pointer" }}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
              {assignments.length === 0 && (
                <tr><td colSpan={6} style={{ padding:"28px", textAlign:"center", color:"#aaa", fontSize:"13px" }}>No assignments yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* All teachers table */}
      <div style={card}>
        <p style={{ fontSize:"15px", fontWeight:"600", color:"#111", margin:"0 0 2px" }}>All teachers</p>
        <p style={{ fontSize:"12px", color:"#aaa", margin:"0 0 16px" }}>Search and manage every teacher</p>
        <div style={{ display:"flex", gap:"10px", marginBottom:"16px", flexWrap:"wrap" }}>
          <input type="text" placeholder="Search by name, subject or ID..." value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ ...inSt, maxWidth:"260px" }} />
          <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)}
            style={{ ...inSt, width:"auto" }}>
            <option value="">All departments</option>
            {["Science","Language","Arts","Commerce"].map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <div style={{ overflowX:"auto" }}>
          <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"13px", minWidth:"600px" }}>
            <thead>
              <tr style={{ borderBottom:"1.5px solid #e5e5e0" }}>
                {["Teacher","Subject","Department","Experience","Students","Status","Action"].map(h => (
                  <th key={h} style={{ textAlign:"left", padding:"9px 12px", fontSize:"11px", fontWeight:"500", color:"#aaa" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t, i) => {
                const dp = deptPill[t.dept] || deptPill.Science;
                return (
                  <tr key={t.id} style={{ borderBottom: i < filtered.length - 1 ? "1px solid #f0f0ec" : "none" }}>
                    <td style={{ padding:"13px 12px" }}>
                      <div style={{ display:"flex", alignItems:"center", gap:"10px" }}>
                        <Avatar name={t.name} index={t.id - 1} />
                        <div>
                          <p style={{ fontSize:"13px", fontWeight:"500", color:"#111", margin:0 }}>{t.name}</p>
                          <p style={{ fontSize:"11px", color:"#888", margin:0 }}>{t.empId}</p>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding:"13px 12px", fontWeight:"500" }}>{t.subject}</td>
                    <td style={{ padding:"13px 12px" }}>
                      <Pill label={t.dept} bg={dp.bg} color={dp.color} />
                    </td>
                    <td style={{ padding:"13px 12px", color:"#888" }}>{t.exp} years</td>
                    <td style={{ padding:"13px 12px", fontWeight:"500" }}>{t.students}</td>
                    <td style={{ padding:"13px 12px" }}>
                      <StatusPill status={t.status} />
                    </td>
                    <td style={{ padding:"13px 12px" }}>
                      <button onClick={() => setSelectedId(t.id)} style={{ padding:"5px 12px", fontSize:"12px", fontWeight:"500", borderRadius:"8px", border:"1.5px solid #e5e5e0", background:"#fff", color:"#666", cursor:"pointer", marginRight:"6px" }}>
                        View
                      </button>
                      <button onClick={() => removeTeacher(t.id)} style={{ padding:"5px 12px", fontSize:"12px", fontWeight:"500", borderRadius:"8px", border:"1.5px solid #fca5a5", background:"#fff", color:"#dc2626", cursor:"pointer" }}>
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ padding:"28px", textAlign:"center", color:"#aaa", fontSize:"13px" }}>No teachers found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
