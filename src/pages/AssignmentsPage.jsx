import { useState } from "react";

const statusColors = {
  Draft: { bg: "#F3F4F6", color: "#6B7280", border: "#D1D5DB" },
  Posted: { bg: "#DBEAFE", color: "#2563EB", border: "#93C5FD" },
  Submitted: { bg: "#FEF3C7", color: "#D97706", border: "#FCD34D" },
  Reviewed: { bg: "#DCFCE7", color: "#16A34A", border: "#86EFAC" },
  Overdue: { bg: "#FEE2E2", color: "#DC2626", border: "#FCA5A5" },
};

const subjectColors = {
  Mathematics: "#DBEAFE",
  English: "#DCFCE7",
  Physics: "#EDE9FE",
  Chemistry: "#FEF3C7",
  Biology: "#FBEAF0",
  History: "#DBEAFE",
  Geography: "#DCFCE7",
  Economics: "#EDE9FE",
};

const initialAssignments = [
  {
    id: 1,
    title: "Algebra Problem Set",
    description: "Complete exercises 1-20 from Chapter 5. Show all working steps clearly. Submit scanned copies or photos of your handwritten solutions.",
    subject: "Mathematics",
    class: "Class 10-A",
    teacher: "Mr. Sharma",
    dueDate: "2026-05-30",
    postedDate: "2026-05-20",
    status: "Posted",
    totalStudents: 30,
    submittedCount: 25,
    attachments: ["algebra_chapter5.pdf"],
    submissions: [
      { studentId: 1, studentName: "Rahul Kumar", submittedDate: "2026-05-28", grade: "A", feedback: "Excellent work! All steps are clear." },
      { studentId: 2, studentName: "Priya Singh", submittedDate: "2026-05-27", grade: "B+", feedback: "Good effort, but check calculations in question 15." }
    ]
  },
  {
    id: 2,
    title: "Physics Lab Report",
    description: "Write a complete lab report on the pendulum experiment. Include hypothesis, procedure, observations, calculations, and conclusion.",
    subject: "Physics",
    class: "Class 10-B",
    teacher: "Mr. Khan",
    dueDate: "2026-06-05",
    postedDate: "2026-05-25",
    status: "Posted",
    totalStudents: 28,
    submittedCount: 20,
    attachments: ["pendulum_lab_guidelines.pdf", "lab_template.docx"],
    submissions: []
  },
  {
    id: 3,
    title: "English Essay",
    description: "Write a 500-word essay on 'The Impact of Technology on Modern Education'. Use proper grammar, structure, and citations.",
    subject: "English",
    class: "Class 10-A",
    teacher: "Ms. Verma",
    dueDate: "2026-05-25",
    postedDate: "2026-05-15",
    status: "Overdue",
    totalStudents: 30,
    submittedCount: 28,
    attachments: [],
    submissions: []
  },
  {
    id: 4,
    title: "Chemistry Quiz Preparation",
    description: "Study organic chemistry chapters 8-10. Prepare for quiz on acid-base reactions and functional groups.",
    subject: "Chemistry",
    class: "Class 10-A",
    teacher: "Dr. Mehta",
    dueDate: "2026-06-10",
    postedDate: "2026-05-28",
    status: "Draft",
    totalStudents: 30,
    submittedCount: 0,
    attachments: ["organic_chemistry_notes.pdf"],
    submissions: []
  }
];

const emptyForm = {
  title: "",
  description: "",
  subject: "Mathematics",
  class: "Class 10-A",
  dueDate: "",
  attachments: []
};

// ── shared style tokens ──────────────────────────────────
const card = { backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px" };
const inSt = { fontSize: "13px", padding: "8px 12px", borderRadius: "10px", border: "1.5px solid #e5e5e0", background: "#fafaf8", color: "#111", outline: "none", width: "100%" };
const Pill = ({ label, bg, color, border }) => (
  <span style={{
    background: bg,
    color,
    border: border ? `1px solid ${border}` : "none",
    fontSize: "11px",
    fontWeight: "500",
    padding: "4px 10px",
    borderRadius: "999px",
    display: "inline-block"
  }}>{label}</span>
);

const SubjectPill = ({ subject }) => {
  const bg = subjectColors[subject] || "#F3F4F6";
  const color = bg === "#F3F4F6" ? "#374151" : "#1F2937";
  return <Pill label={subject} bg={bg} color={color} />;
};

// ── main component ───────────────────────────────────────
export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("All");
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showSubmissions, setShowSubmissions] = useState(false);
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addAssignment = () => {
    if (!form.title.trim() || !form.description.trim() || !form.dueDate) return;

    const newAssignment = {
      id: Date.now(),
      ...form,
      teacher: "Admin", // In a real app, this would be the logged-in teacher
      postedDate: new Date().toISOString().split('T')[0],
      status: "Posted",
      totalStudents: 30, // This would be calculated based on class
      submittedCount: 0,
      submissions: []
    };

    setAssignments([newAssignment, ...assignments]);
    setForm(emptyForm);
    setShowForm(false);
    showToast(`"${form.title}" assignment posted successfully!`);
  };

  const removeAssignment = (id) => {
    setAssignments(assignments.filter(ass => ass.id !== id));
    showToast("Assignment removed.");
  };

  const updateAssignmentStatus = (id, newStatus) => {
    setAssignments(assignments.map(ass =>
      ass.id === id ? { ...ass, status: newStatus } : ass
    ));
    showToast(`Assignment status updated to ${newStatus}.`);
  };

  const viewSubmissions = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmissions(true);
  };

  const filteredAssignments = assignments.filter(ass => {
    const matchesFilter = filter === "All" || ass.status === filter;
    const matchesSearch = !search ||
      ass.title.toLowerCase().includes(search.toLowerCase()) ||
      ass.subject.toLowerCase().includes(search.toLowerCase()) ||
      ass.class.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    return due < today;
  };

  // ── render ───────────────────────────────────────────
  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Toast */}
      {toast && (
        <div style={{ background: "#DCFCE7", color: "#166534", border: "1px solid #86efac", borderRadius: "12px", padding: "10px 18px", fontSize: "13px", marginBottom: "16px" }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Assignments</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Post, submit & review tasks for students</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ padding: "10px 20px", fontSize: "13px", fontWeight: "500", borderRadius: "12px", border: "none", background: "#1E40AF", color: "#fff", cursor: "pointer" }}>
          Add Assignment
        </button>
      </div>

      {/* Add Assignment Form */}
      {showForm && (
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Create New Assignment</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "16px" }}>
            <input
              type="text"
              placeholder="Assignment Title"
              value={form.title}
              onChange={f("title")}
              style={inSt}
            />
            <select value={form.subject} onChange={f("subject")} style={inSt}>
              {Object.keys(subjectColors).map(subject => <option key={subject}>{subject}</option>)}
            </select>
            <select value={form.class} onChange={f("class")} style={inSt}>
              <option>Class 10-A</option>
              <option>Class 10-B</option>
              <option>Class 9-A</option>
              <option>Class 9-B</option>
              <option>Class 8-A</option>
            </select>
            <input
              type="date"
              placeholder="Due Date"
              value={form.dueDate}
              onChange={f("dueDate")}
              style={inSt}
            />
          </div>
          <textarea
            placeholder="Assignment description and instructions..."
            value={form.description}
            onChange={f("description")}
            style={{
              ...inSt,
              minHeight: "100px",
              resize: "vertical",
              gridColumn: "1 / -1"
            }}
          />
          <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
            <button onClick={addAssignment} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "none", background: "#16A34A", color: "#fff", cursor: "pointer" }}>
              Post Assignment
            </button>
            <button onClick={() => { setShowForm(false); setForm(emptyForm); }} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "1.5px solid #e5e5e0", background: "#fff", color: "#666", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Submissions Modal */}
      {showSubmissions && selectedAssignment && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          padding: "20px"
        }}>
          <div style={{
            ...card,
            maxWidth: "600px",
            width: "100%",
            maxHeight: "80vh",
            overflowY: "auto",
            margin: 0
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
                Submissions: {selectedAssignment.title}
              </h3>
              <button
                onClick={() => setShowSubmissions(false)}
                style={{
                  padding: "6px",
                  border: "none",
                  background: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                  color: "#666"
                }}
              >
                ×
              </button>
            </div>

            <div style={{ marginBottom: "16px" }}>
              <div style={{ fontSize: "14px", color: "#666", marginBottom: "8px" }}>
                📊 {selectedAssignment.submittedCount} of {selectedAssignment.totalStudents} students submitted
              </div>
              <div style={{ width: "100%", height: "8px", background: "#e5e5e0", borderRadius: "4px", overflow: "hidden" }}>
                <div style={{
                  width: `${(selectedAssignment.submittedCount / selectedAssignment.totalStudents) * 100}%`,
                  height: "100%",
                  background: "#16A34A",
                  borderRadius: "4px"
                }}></div>
              </div>
            </div>

            {selectedAssignment.submissions.length > 0 ? (
              <div style={{ display: "grid", gap: "12px" }}>
                {selectedAssignment.submissions.map(submission => (
                  <div key={submission.studentId} style={{
                    padding: "16px",
                    background: "#fafaf8",
                    borderRadius: "12px",
                    border: "1px solid #e5e5e0"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <div style={{ fontWeight: "600", color: "#111" }}>{submission.studentName}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{
                          padding: "2px 8px",
                          background: "#DCFCE7",
                          color: "#16A34A",
                          borderRadius: "4px",
                          fontSize: "12px",
                          fontWeight: "500"
                        }}>
                          {submission.grade}
                        </span>
                        <span style={{ fontSize: "12px", color: "#666" }}>
                          📅 {formatDate(submission.submittedDate)}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: "13px", color: "#666", fontStyle: "italic" }}>
                      "{submission.feedback}"
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "40px", color: "#aaa" }}>
                📝 No submissions yet
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div style={card}>
        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap", marginBottom: "16px" }}>
          <div style={{ fontSize: "14px", fontWeight: "500", color: "#111" }}>Filter by Status:</div>
          {["All", "Draft", "Posted", "Submitted", "Reviewed", "Overdue"].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                borderRadius: "6px",
                border: filter === status ? "none" : "1px solid #e5e5e0",
                background: filter === status ? "#1E40AF" : "#fff",
                color: filter === status ? "#fff" : "#666",
                cursor: "pointer"
              }}
            >
              {status}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search assignments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inSt, maxWidth: "300px" }}
        />
      </div>

      {/* Assignments List */}
      <div style={{ display: "grid", gap: "16px" }}>
        {filteredAssignments.map(assignment => {
          const statusStyle = statusColors[assignment.status];
          const overdue = isOverdue(assignment.dueDate) && assignment.status !== "Reviewed";
          return (
            <div key={assignment.id} style={{
              ...card,
              borderLeft: overdue ? "4px solid #DC2626" : `4px solid ${statusStyle.color}`,
              marginBottom: "0"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
                      {assignment.title}
                    </h3>
                    <SubjectPill subject={assignment.subject} />
                    <Pill
                      label={assignment.status}
                      bg={statusStyle.bg}
                      color={statusStyle.color}
                      border={statusStyle.border}
                    />
                    {overdue && (
                      <Pill
                        label="Overdue"
                        bg="#FEE2E2"
                        color="#DC2626"
                        border="#FCA5A5"
                      />
                    )}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#666", marginBottom: "8px", flexWrap: "wrap" }}>
                    <span>📚 {assignment.class}</span>
                    <span>👨‍🏫 {assignment.teacher}</span>
                    <span>📅 Due: {formatDate(assignment.dueDate)}</span>
                    <span>📤 Posted: {formatDate(assignment.postedDate)}</span>
                  </div>
                  <div style={{ fontSize: "13px", color: "#666", marginBottom: "12px" }}>
                    📊 {assignment.submittedCount}/{assignment.totalStudents} submissions
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => viewSubmissions(assignment)}
                    style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: "500",
                      borderRadius: "6px",
                      border: "1px solid #e5e5e0",
                      background: "#fff",
                      color: "#666",
                      cursor: "pointer"
                    }}
                  >
                    View Submissions
                  </button>
                  {assignment.status === "Draft" && (
                    <button
                      onClick={() => updateAssignmentStatus(assignment.id, "Posted")}
                      style={{
                        padding: "6px 12px",
                        fontSize: "12px",
                        fontWeight: "500",
                        borderRadius: "6px",
                        border: "none",
                        background: "#16A34A",
                        color: "#fff",
                        cursor: "pointer"
                      }}
                    >
                      Post
                    </button>
                  )}
                  <button
                    onClick={() => removeAssignment(assignment.id)}
                    style={{
                      padding: "6px 12px",
                      fontSize: "12px",
                      fontWeight: "500",
                      borderRadius: "6px",
                      border: "1px solid #fca5a5",
                      background: "#fff",
                      color: "#dc2626",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div style={{
                fontSize: "14px",
                color: "#374151",
                lineHeight: "1.6",
                marginBottom: "12px"
              }}>
                {assignment.description.length > 200
                  ? `${assignment.description.substring(0, 200)}...`
                  : assignment.description
                }
              </div>
              {assignment.attachments.length > 0 && (
                <div style={{ fontSize: "12px", color: "#666" }}>
                  📎 Attachments: {assignment.attachments.join(", ")}
                </div>
              )}
            </div>
          );
        })}
        {filteredAssignments.length === 0 && (
          <div style={{
            ...card,
            textAlign: "center",
            padding: "60px 24px",
            marginBottom: "0"
          }}>
            <div style={{ fontSize: "16px", color: "#666", marginBottom: "8px" }}>
              📝 No assignments found
            </div>
            <div style={{ fontSize: "13px", color: "#aaa" }}>
              {search || filter !== "All" ? "Try adjusting your search or filter criteria" : "Create your first assignment to get started!"}
            </div>
          </div>
        )}
      </div>

      {/* Statistics Card */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Assignment Statistics</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>{assignments.length}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Assignments</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#2563EB", margin: 0 }}>
              {assignments.filter(a => a.status === "Posted").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Active</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#16A34A", margin: 0 }}>
              {assignments.reduce((sum, a) => sum + a.submittedCount, 0)}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Submissions</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#DC2626", margin: 0 }}>
              {assignments.filter(a => isOverdue(a.dueDate) && a.status !== "Reviewed").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Overdue</p>
          </div>
        </div>
      </div>

    </div>
  );
}