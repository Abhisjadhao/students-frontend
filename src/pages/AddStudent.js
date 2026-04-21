import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./AddStudent.css";

function AddStudent() {
  const navigate = useNavigate();
  const location = useLocation();
  const editingStudent = location.state;

  const [formData, setFormData] = useState({
    name: editingStudent?.name || "",
    email: editingStudent?.email || "",
    phone: editingStudent?.phone || "",
    rollNo: editingStudent?.rollNo || "",
    course: editingStudent?.course || "",
    enrollmentDate: editingStudent?.enrollmentDate || new Date().toISOString().split('T')[0],
    status: editingStudent?.status || "active"
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const courses = [
    "Full Stack Development",
    "React.js Advanced",
    "Java Development",
    "Python Data Science",
    "Web Design",
    "Node.js Backend",
    "Mobile Development"
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.rollNo.trim()) newErrors.rollNo = "Roll number is required";
    if (!formData.course) newErrors.course = "Course is required";
    if (!formData.enrollmentDate) newErrors.enrollmentDate = "Date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    console.log("Submitted Student Data:", formData);
    setSubmitted(true);

    // Show success message for 2 seconds then redirect
    setTimeout(() => {
      navigate("/students");
    }, 2000);
  };

  if (submitted) {
    return (
      <div className="add-student-container">
        <div className="add-student-wrapper">
          <div className="success-section">
            <div className="success-icon">✓</div>
            <div className="success-message">
              {editingStudent ? "Student Updated Successfully!" : "Student Added Successfully!"}
            </div>
            <div className="success-description">
              Redirecting to student list...
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="add-student-container">
      <div className="add-student-wrapper">
        {/* Header */}
        <div className="add-student-header">
          <h2>{editingStudent ? "✏️ Edit Student" : "➕ Add New Student"}</h2>
          <p>{editingStudent ? "Update student information" : "Register a new student in the system"}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="form-content">
          {/* Error Message */}
          {Object.keys(errors).length > 0 && (
            <div className="alert alert-error">
              <span className="alert-icon">⚠️</span>
              <span>Please correct the errors below</span>
            </div>
          )}

          {/* Name Field */}
          <div className="form-group">
            <label className="form-label required-field">Full Name</label>
            <input
              type="text"
              name="name"
              className="form-input"
              placeholder="Enter student's full name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.name}</div>}
          </div>

          {/* Email & Phone Row */}
          <div className="form-row">
            {/* Email Field */}
            <div className="form-group">
              <label className="form-label required-field">Email</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="student@example.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.email}</div>}
            </div>

            {/* Phone Field */}
            <div className="form-group">
              <label className="form-label required-field">Phone Number</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.phone}</div>}
            </div>
          </div>

          {/* Roll No & Course Row */}
          <div className="form-row">
            {/* Roll Number Field */}
            <div className="form-group">
              <label className="form-label required-field">Roll Number</label>
              <input
                type="text"
                name="rollNo"
                className="form-input"
                placeholder="CS001"
                value={formData.rollNo}
                onChange={handleChange}
              />
              {errors.rollNo && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.rollNo}</div>}
            </div>

            {/* Enrollment Date Field */}
            <div className="form-group">
              <label className="form-label required-field">Enrollment Date</label>
              <input
                type="date"
                name="enrollmentDate"
                className="form-input"
                value={formData.enrollmentDate}
                onChange={handleChange}
              />
              {errors.enrollmentDate && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.enrollmentDate}</div>}
            </div>
          </div>

          {/* Course Field */}
          <div className="form-group">
            <label className="form-label required-field">Course</label>
            <select
              name="course"
              className="form-select"
              value={formData.course}
              onChange={handleChange}
            >
              <option value="">Select a course</option>
              {courses.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.course && <div className="form-hint" style={{ color: "#dc2626" }}>❌ {errors.course}</div>}
          </div>

          {/* Status Field */}
          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="active">✓ Active</option>
              <option value="inactive">✕ Inactive</option>
            </select>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-cancel"
              onClick={() => navigate("/students")}
            >
              ✕ Cancel
            </button>
            <button type="submit" className="btn btn-submit">
              💾 {editingStudent ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddStudent;
