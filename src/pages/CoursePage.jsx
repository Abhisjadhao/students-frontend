import { useState } from "react";
import { downloadCourseEnrollmentPDF } from "../utils/pdfExport";
import "./CoursePage.css";

const initialCourses = [
  { id: 1, name: "Mathematics", code: "CS-101", teacher: "Mr. Sharma", category: "Science", students: 30, capacity: 40 },
  { id: 2, name: "English",     code: "EN-102", teacher: "Ms. Verma",  category: "Language", students: 25, capacity: 40 },
  { id: 3, name: "Physics",     code: "PH-201", teacher: "Mr. Khan",   category: "Science",  students: 20, capacity: 40 },
  { id: 4, name: "History",     code: "HI-301", teacher: "Ms. Patel",  category: "Arts",     students: 12, capacity: 40 },
  { id: 5, name: "Computer Science", code: "CS-301", teacher: "Mr. Singh", category: "Science", students: 35, capacity: 40 },
];

const initialStudents = [
  { id: 1, name: "Aryan Singh", roll: "R001", status: "Enrolled", courseId: 1 },
  { id: 2, name: "Priya Kumar", roll: "R002", status: "Enrolled", courseId: 1 },
  { id: 3, name: "Rahul Shah",  roll: "R003", status: "Pending", courseId: 2  },
  { id: 4, name: "Neha Patel",  roll: "R004", status: "Enrolled", courseId: 2 },
  { id: 5, name: "Aditya Gupta", roll: "R005", status: "Enrolled", courseId: 3 },
  { id: 6, name: "Vikram Singh", roll: "R006", status: "Enrolled", courseId: 5 },
  { id: 7, name: "Swati Kulkarni", roll: "R007", status: "Enrolled", courseId: 5 },
  { id: 8, name: "Harsh Verma", roll: "R008", status: "Pending", courseId: 1 },
];

const categoryConfig = {
  Science:  "badge-science",
  Language: "badge-language",
  Arts:     "badge-arts",
  Commerce: "badge-commerce",
};

const categoryEmoji = {
  Science:  "🔬",
  Language: "📚",
  Arts:     "🎨",
  Commerce: "💼",
};

export default function CoursesPage() {
  const [courses, setCourses]         = useState(initialCourses);
  const [students]                    = useState(initialStudents);
  const [selectedCourse, setSelected] = useState(initialCourses[0]);
  const [showForm, setShowForm]       = useState(false);
  const [search, setSearch]           = useState("");
  const [toast, setToast]             = useState("");
  const [form, setForm] = useState({ name: "", code: "", teacher: "", category: "Science" });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const addCourse = () => {
    if (!form.name || !form.code) return;
    const newCourse = { id: Date.now(), ...form, students: 0, capacity: 40 };
    setCourses([...courses, newCourse]);
    setForm({ name: "", code: "", teacher: "", category: "Science" });
    setShowForm(false);
    showToast(`"${newCourse.name}" added successfully! ✓`);
  };

  const deleteCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
    showToast("Course removed successfully!");
  };

  const filtered = students
    .filter((s) => s.courseId === selectedCourse?.id)
    .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  const getCapacityClass = (pct) => {
    if (pct < 50) return "capacity-low";
    if (pct < 80) return "capacity-medium";
    return "capacity-high";
  };

  const handleViewCourse = (course) => {
    setSelected(course);
    // Scroll to enrolled section after a short delay
    setTimeout(() => {
      document.getElementById('enrolled-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const totalEnrolled = courses.reduce((a, c) => a + c.students, 0);
  const activeTeachers = new Set(courses.map((c) => c.teacher)).size;

  return (
    <div className="course-container">
      {/* Toast */}
      {toast && (
        <div className="toast toast-success">
          <span style={{ fontSize: "18px" }}>✓</span>
          <span>{toast}</span>
        </div>
      )}

      <div className="course-wrapper">
        {/* Header */}
        <div className="course-header">
          <h1>📚 Courses & Subjects</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-add-course"
          >
            ➕ Add Course
          </button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📖</div>
            <p className="stat-label">Total Courses</p>
            <p className="stat-value">{courses.length}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <p className="stat-label">Total Enrolled</p>
            <p className="stat-value">{totalEnrolled}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon">👨‍🏫</div>
            <p className="stat-label">Active Teachers</p>
            <p className="stat-value">{activeTeachers}</p>
          </div>
        </div>

        {/* Add Course Form */}
        {showForm && (
          <div className="add-course-form">
            <p className="form-title">➕ Add New Course</p>
            <div className="form-grid">
              <input
                placeholder="Course name (e.g., Web Development)"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="form-input"
              />
              <input
                placeholder="Course code (e.g., CS-401)"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="form-input"
              />
              <input
                placeholder="Teacher name"
                value={form.teacher}
                onChange={(e) => setForm({ ...form, teacher: e.target.value })}
                className="form-input"
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="form-select"
              >
                {["Science", "Language", "Arts", "Commerce"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-actions">
              <button
                onClick={addCourse}
                className="btn btn-primary"
              >
                💾 Save Course
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="btn btn-secondary"
              >
                ✕ Cancel
              </button>
            </div>
          </div>
        )}

        {/* Course Cards Grid */}
        <div className="courses-grid">
          {courses.map((c) => {
            const pct = Math.round((c.students / c.capacity) * 100);
            return (
              <div key={c.id} className="course-card">
                <div className="course-header-info">
                  <div>
                    <p className="course-title">{c.name}</p>
                    <p className="course-code">{c.code}</p>
                  </div>
                  <span className={`course-badge ${categoryConfig[c.category]}`}>
                    {categoryEmoji[c.category]} {c.category}
                  </span>
                </div>

                <div className="course-meta">
                  <div className="meta-item">
                    <span className="meta-icon">👨‍🏫</span>
                    <span>{c.teacher}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-icon">👥</span>
                    <span>{c.students} of {c.capacity} students</span>
                  </div>
                </div>

                <div className="capacity-section">
                  <div className="capacity-label">
                    <span>Capacity</span>
                    <span style={{ fontWeight: "700", color: "#212529" }}>{pct}%</span>
                  </div>
                  <div className="capacity-bar">
                    <div
                      className={`capacity-fill ${getCapacityClass(pct)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="course-actions">
                  <button
                    onClick={() => handleViewCourse(c)}
                    className="btn btn-sm"
                    style={{
                      background: selectedCourse?.id === c.id ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' : '#e9ecef',
                      color: selectedCourse?.id === c.id ? 'white' : '#495057',
                      fontWeight: selectedCourse?.id === c.id ? '700' : '500',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '8px 14px',
                      fontSize: '12px',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      flex: 1
                    }}
                  >
                    👁️ {selectedCourse?.id === c.id ? 'Selected' : 'View'}
                  </button>
                  <button
                    onClick={() => deleteCourse(c.id)}
                    className="btn btn-danger btn-sm"
                  >
                    🗑️ Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Enrolled Students Section */}
        <div className="enrolled-section" id="enrolled-section">
          <div className="enrolled-header">
            <h2 className="enrolled-title">
              👥 Enrolled Students — <span style={{ color: "#667eea" }}>{selectedCourse?.name}</span>
            </h2>
            <div className="enrolled-controls">
              <input
                type="text"
                placeholder="🔍 Search student by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
              <button
                className="btn btn-secondary"
                onClick={() => downloadCourseEnrollmentPDF(selectedCourse, filtered, search)}
                title="Download the current course enrollment list as PDF"
              >
                📄 Export PDF
              </button>
              <button className="btn btn-primary">
                ➕ Enroll Student
              </button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📭</div>
              <h3>No Students Found</h3>
              <p>
                {search
                  ? "Try adjusting your search criteria"
                  : "No students enrolled in this course yet"}
              </p>
            </div>
          ) : (
            <div className="students-table-wrapper">
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <tr key={s.id}>
                      <td className="student-name">{s.name}</td>
                      <td>{s.roll}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            s.status === "Enrolled"
                              ? "status-enrolled"
                              : "status-pending"
                          }`}
                        >
                          {s.status === "Enrolled" ? "✓ Enrolled" : "⏳ Pending"}
                        </span>
                      </td>
                      <td>
                        <button className="btn btn-danger btn-sm">
                          🗑️ Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
