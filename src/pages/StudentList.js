import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { downloadStudentListPDF } from "../utils/pdfExport";
import "./StudentList.css";

function StudentList() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Abhishek Jadhav",
      email: "abhishek.j@gmail.com",
      course: "Full Stack Development",
      phone: "+91 9876543210",
      enrollmentDate: "2024-01-15",
      status: "active",
      rollNo: "CS001"
    },
    {
      id: 2,
      name: "Rahul Sharma",
      email: "rahul.sharma@gmail.com",
      course: "React.js Advanced",
      phone: "+91 9876543211",
      enrollmentDate: "2024-02-20",
      status: "active",
      rollNo: "CS002"
    },
    {
      id: 3,
      name: "Priya Patel",
      email: "priya.patel@gmail.com",
      course: "Java Development",
      phone: "+91 9876543212",
      enrollmentDate: "2024-03-10",
      status: "active",
      rollNo: "CS003"
    },
    {
      id: 4,
      name: "Arjun Kumar",
      email: "arjun.kumar@gmail.com",
      course: "Python Data Science",
      phone: "+91 9876543213",
      enrollmentDate: "2023-12-05",
      status: "active",
      rollNo: "CS004"
    },
    {
      id: 5,
      name: "Neha Singh",
      email: "neha.singh@gmail.com",
      course: "Web Design",
      phone: "+91 9876543214",
      enrollmentDate: "2024-01-22",
      status: "inactive",
      rollNo: "CS005"
    }
  ]);

  // Filter students based on search
  const filteredStudents = useMemo(() => {
    return students.filter((s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.rollNo.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [students, searchTerm]);

  const deleteStudent = (id) => {
    const updatedList = students.filter((s) => s.id !== id);
    setStudents(updatedList);
  };

  const editStudent = (student) => {
    navigate("/add-student", { state: student });
  };

  return (
    <div className="student-list-container">
      <div className="student-list-wrapper">
        {/* Header */}
        <div className="student-list-header">
          <div>
            <h2>👥 Student List</h2>
          </div>
          <div className="student-count">
            {filteredStudents.length} of {students.length} Students
          </div>
        </div>

        {/* Controls */}
        <div className="student-list-controls">
          <input
            type="text"
            className="search-box"
            placeholder="🔍 Search by name, email, or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="action-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/add-student")}
            >
              ➕ Add Student
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => downloadStudentListPDF(filteredStudents, searchTerm)}
              title="Download filtered student results as PDF"
            >
              📄 Export PDF
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/dashboard")}
            >
              ⬅️ Dashboard
            </button>
          </div>
        </div>

        {/* Table Content */}
        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📚</div>
            <h3>No Students Found</h3>
            <p>
              {searchTerm
                ? "Try adjusting your search criteria"
                : "No students in the system yet"}
            </p>
            <button className="btn btn-primary" style={{ marginTop: "20px" }}>
              Add First Student
            </button>
          </div>
        ) : (
          <div className="table-content">
            <table className="student-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Phone</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <span style={{ fontWeight: 700, color: "#667eea" }}>
                        {student.rollNo}
                      </span>
                    </td>
                    <td>
                      <div className="student-name">{student.name}</div>
                      <div className="student-email">
                        Enrolled: {new Date(student.enrollmentDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td>{student.email}</td>
                    <td>
                      <span className="course-badge">{student.course}</span>
                    </td>
                    <td>{student.phone}</td>
                    <td>
                      <span
                        className={`status-badge ${
                          student.status === "active"
                            ? "status-active"
                            : "status-inactive"
                        }`}
                      >
                        {student.status === "active" ? "✓ Active" : "✕ Inactive"}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        <button
                          className="btn btn-edit btn-sm"
                          onClick={() => editStudent(student)}
                          title="Edit student"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          className="btn btn-delete btn-sm"
                          onClick={() => deleteStudent(student.id)}
                          title="Delete student"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Footer */}
        {filteredStudents.length > 0 && (
          <div className="pagination">
            <span style={{ color: "#6c757d", fontSize: "14px" }}>
              Showing {filteredStudents.length} results
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentList;
