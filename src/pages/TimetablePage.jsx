import { useState } from "react";

const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

const subjectColors = {
  Mathematics: "#DBEAFE",
  English: "#DCFCE7",
  Physics: "#EDE9FE",
  Chemistry: "#FEF3C7",
  Biology: "#FBEAF0",
  History: "#DBEAFE",
  Geography: "#DCFCE7",
  Economics: "#EDE9FE",
  "Physical Education": "#FEF3C7",
  Art: "#FBEAF0",
  Music: "#DBEAFE",
};

const initialTimetable = [
  { id: 1, day: "Monday", time: "9:00 AM", subject: "Mathematics", teacher: "Mr. Sharma", class: "Class 10-A", room: "Room 101" },
  { id: 2, day: "Monday", time: "10:00 AM", subject: "English", teacher: "Ms. Verma", class: "Class 10-A", room: "Room 102" },
  { id: 3, day: "Monday", time: "11:00 AM", subject: "Physics", teacher: "Mr. Khan", class: "Class 10-A", room: "Lab 1" },
  { id: 4, day: "Tuesday", time: "9:00 AM", subject: "Chemistry", teacher: "Dr. Mehta", class: "Class 10-A", room: "Lab 2" },
  { id: 5, day: "Tuesday", time: "10:00 AM", subject: "History", teacher: "Ms. Patel", class: "Class 10-A", room: "Room 103" },
  { id: 6, day: "Wednesday", time: "9:00 AM", subject: "Mathematics", teacher: "Mr. Sharma", class: "Class 10-B", room: "Room 101" },
  { id: 7, day: "Wednesday", time: "10:00 AM", subject: "Biology", teacher: "Ms. Singh", class: "Class 10-B", room: "Lab 3" },
  { id: 8, day: "Thursday", time: "9:00 AM", subject: "English", teacher: "Ms. Verma", class: "Class 10-B", room: "Room 102" },
];

const emptyForm = { day: "Monday", time: "9:00 AM", subject: "Mathematics", teacher: "Mr. Sharma", class: "Class 10-A", room: "Room 101" };

// ── shared style tokens ──────────────────────────────────
const card = { backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px" };
const inSt = { fontSize: "13px", padding: "8px 12px", borderRadius: "10px", border: "1.5px solid #e5e5e0", background: "#fafaf8", color: "#111", outline: "none", width: "100%" };
const Pill = ({ label, bg, color }) => (
  <span style={{ background: bg, color, fontSize: "12px", fontWeight: "500", padding: "3px 11px", borderRadius: "999px", display: "inline-block" }}>{label}</span>
);

const SubjectPill = ({ subject }) => {
  const bg = subjectColors[subject] || "#F3F4F6";
  const color = bg === "#F3F4F6" ? "#374151" : "#1F2937";
  return <Pill label={subject} bg={bg} color={color} />;
};

// ── main component ───────────────────────────────────────
export default function TimetablePage() {
  const [timetable, setTimetable] = useState(initialTimetable);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [selectedDay, setSelectedDay] = useState("Monday");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addSchedule = () => {
    if (!form.subject.trim() || !form.teacher.trim()) return;

    // Check for conflicts
    const conflict = timetable.find(slot =>
      slot.day === form.day && slot.time === form.time && slot.room === form.room
    );

    if (conflict) {
      showToast(`Conflict! ${conflict.subject} is already scheduled in ${conflict.room} at ${conflict.time}`);
      return;
    }

    const newEntry = { id: Date.now(), ...form };
    setTimetable([...timetable, newEntry]);
    setForm(emptyForm);
    setShowForm(false);
    showToast(`"${form.subject}" scheduled successfully!`);
  };

  const removeSchedule = (id) => {
    setTimetable(timetable.filter(slot => slot.id !== id));
    showToast("Schedule removed.");
  };

  const getScheduleForDay = (day) => {
    return timetable.filter(slot => slot.day === day).sort((a, b) => {
      const timeA = new Date(`2000-01-01 ${a.time}`);
      const timeB = new Date(`2000-01-01 ${b.time}`);
      return timeA - timeB;
    });
  };

  const getScheduleForTime = (day, time) => {
    return timetable.find(slot => slot.day === day && slot.time === time);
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
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Timetable</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Manage class schedules and subject assignments</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ padding: "10px 20px", fontSize: "13px", fontWeight: "500", borderRadius: "12px", border: "none", background: "#1E40AF", color: "#fff", cursor: "pointer" }}>
          Add Schedule
        </button>
      </div>

      {/* Add Schedule Form */}
      {showForm && (
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Add New Schedule</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px", marginBottom: "16px" }}>
            <select value={form.day} onChange={f("day")} style={inSt}>
              {daysOfWeek.map(day => <option key={day}>{day}</option>)}
            </select>
            <select value={form.time} onChange={f("time")} style={inSt}>
              {timeSlots.map(time => <option key={time}>{time}</option>)}
            </select>
            <select value={form.subject} onChange={f("subject")} style={inSt}>
              {Object.keys(subjectColors).map(subject => <option key={subject}>{subject}</option>)}
            </select>
            <input type="text" placeholder="Teacher Name" value={form.teacher} onChange={f("teacher")} style={inSt} />
            <input type="text" placeholder="Class (e.g., Class 10-A)" value={form.class} onChange={f("class")} style={inSt} />
            <input type="text" placeholder="Room (e.g., Room 101)" value={form.room} onChange={f("room")} style={inSt} />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <button onClick={addSchedule} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "none", background: "#16A34A", color: "#fff", cursor: "pointer" }}>
              Add Schedule
            </button>
            <button onClick={() => { setShowForm(false); setForm(emptyForm); }} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "1.5px solid #e5e5e0", background: "#fff", color: "#666", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Day Selector */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Select Day</p>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {daysOfWeek.map(day => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              style={{
                padding: "8px 16px",
                fontSize: "13px",
                fontWeight: "500",
                borderRadius: "8px",
                border: selectedDay === day ? "none" : "1.5px solid #e5e5e0",
                background: selectedDay === day ? "#1E40AF" : "#fff",
                color: selectedDay === day ? "#fff" : "#666",
                cursor: "pointer"
              }}
            >
              {day}
            </button>
          ))}
        </div>
      </div>

      {/* Weekly Timetable Grid */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Weekly Timetable</p>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", minWidth: "800px" }}>
            <thead>
              <tr style={{ borderBottom: "1.5px solid #e5e5e0" }}>
                <th style={{ textAlign: "left", padding: "12px", fontSize: "11px", fontWeight: "500", color: "#aaa", width: "120px" }}>Time</th>
                {daysOfWeek.map(day => (
                  <th key={day} style={{ textAlign: "left", padding: "12px", fontSize: "11px", fontWeight: "500", color: "#aaa" }}>{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map(time => (
                <tr key={time} style={{ borderBottom: "1px solid #f0f0ec" }}>
                  <td style={{ padding: "16px 12px", fontWeight: "600", color: "#111", borderRight: "1px solid #e5e5e0" }}>
                    {time}
                  </td>
                  {daysOfWeek.map(day => {
                    const schedule = getScheduleForTime(day, time);
                    return (
                      <td key={`${day}-${time}`} style={{ padding: "12px", verticalAlign: "top" }}>
                        {schedule ? (
                          <div style={{
                            background: subjectColors[schedule.subject] || "#F3F4F6",
                            borderRadius: "8px",
                            padding: "12px",
                            border: "1px solid #e0e0e0"
                          }}>
                            <div style={{ fontWeight: "600", color: "#111", marginBottom: "4px" }}>
                              {schedule.subject}
                            </div>
                            <div style={{ fontSize: "12px", color: "#666", marginBottom: "2px" }}>
                              {schedule.teacher}
                            </div>
                            <div style={{ fontSize: "11px", color: "#888", marginBottom: "2px" }}>
                              {schedule.class}
                            </div>
                            <div style={{ fontSize: "11px", color: "#888" }}>
                              {schedule.room}
                            </div>
                            <button
                              onClick={() => removeSchedule(schedule.id)}
                              style={{
                                marginTop: "8px",
                                padding: "4px 8px",
                                fontSize: "10px",
                                fontWeight: "500",
                                borderRadius: "4px",
                                border: "1px solid #fca5a5",
                                background: "#fff",
                                color: "#dc2626",
                                cursor: "pointer"
                              }}
                            >
                              Remove
                            </button>
                          </div>
                        ) : (
                          <div style={{ color: "#ccc", fontSize: "12px", fontStyle: "italic" }}>
                            No class
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Daily Schedule List */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 2px" }}>{selectedDay} Schedule</p>
        <p style={{ fontSize: "12px", color: "#aaa", margin: "0 0 16px" }}>Detailed view of classes for {selectedDay}</p>
        <div style={{ display: "grid", gap: "12px" }}>
          {getScheduleForDay(selectedDay).map(schedule => (
            <div key={schedule.id} style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#fafaf8",
              borderRadius: "12px",
              padding: "16px",
              border: "1px solid #e5e5e0"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ fontSize: "16px", fontWeight: "600", color: "#111", minWidth: "80px" }}>
                  {schedule.time}
                </div>
                <div>
                  <div style={{ fontWeight: "600", color: "#111", marginBottom: "2px" }}>
                    {schedule.subject}
                  </div>
                  <div style={{ fontSize: "13px", color: "#666" }}>
                    {schedule.teacher} • {schedule.class} • {schedule.room}
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <SubjectPill subject={schedule.subject} />
                <button
                  onClick={() => removeSchedule(schedule.id)}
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
          ))}
          {getScheduleForDay(selectedDay).length === 0 && (
            <div style={{ textAlign: "center", padding: "40px", color: "#aaa", fontSize: "14px" }}>
              No classes scheduled for {selectedDay}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}