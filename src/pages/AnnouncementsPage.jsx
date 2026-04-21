import { useState } from "react";

const priorityColors = {
  High: { bg: "#FEE2E2", color: "#DC2626", border: "#FCA5A5" },
  Medium: { bg: "#FEF3C7", color: "#D97706", border: "#FCD34D" },
  Low: { bg: "#DBEAFE", color: "#2563EB", border: "#93C5FD" },
  Info: { bg: "#F3F4F6", color: "#374151", border: "#D1D5DB" },
};

const initialAnnouncements = [
  {
    id: 1,
    title: "School Reopens After Summer Vacation",
    content: "Dear students and parents, school will reopen on Monday, June 1st, 2026. All students are expected to report by 8:30 AM. Please bring all required books and stationery.",
    priority: "High",
    date: "2026-05-25",
    author: "Principal",
    category: "Academic"
  },
  {
    id: 2,
    title: "Parent-Teacher Meeting Scheduled",
    content: "The annual parent-teacher meeting is scheduled for June 15th, 2026, from 9:00 AM to 4:00 PM. Parents are requested to meet their ward's teachers during the allocated time slots.",
    priority: "Medium",
    date: "2026-05-20",
    author: "Administration",
    category: "Meeting"
  },
  {
    id: 3,
    title: "Sports Day Celebration",
    content: "Annual Sports Day will be celebrated on June 25th, 2026. All students are encouraged to participate in various events. Registration forms are available in the sports office.",
    priority: "Low",
    date: "2026-05-18",
    author: "Sports Committee",
    category: "Events"
  },
  {
    id: 4,
    title: "Library Book Return Reminder",
    content: "All library books must be returned by May 30th, 2026. Late returns will incur a fine of ₹5 per day. Please clear all dues before the deadline.",
    priority: "Info",
    date: "2026-05-15",
    author: "Librarian",
    category: "Library"
  },
];

const emptyForm = {
  title: "",
  content: "",
  priority: "Medium",
  category: "General",
  author: "Administration"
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

// ── main component ───────────────────────────────────────
export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState(initialAnnouncements);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const f = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const addAnnouncement = () => {
    if (!form.title.trim() || !form.content.trim()) return;

    const newAnnouncement = {
      id: Date.now(),
      ...form,
      date: new Date().toISOString().split('T')[0]
    };

    setAnnouncements([newAnnouncement, ...announcements]);
    setForm(emptyForm);
    setShowForm(false);
    showToast(`"${form.title}" posted successfully!`);
  };

  const removeAnnouncement = (id) => {
    setAnnouncements(announcements.filter(ann => ann.id !== id));
    showToast("Announcement removed.");
  };

  const filteredAnnouncements = announcements.filter(ann => {
    const matchesFilter = filter === "All" || ann.priority === filter;
    const matchesSearch = !search ||
      ann.title.toLowerCase().includes(search.toLowerCase()) ||
      ann.content.toLowerCase().includes(search.toLowerCase()) ||
      ann.category.toLowerCase().includes(search.toLowerCase());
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
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Announcements</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Notice board for school updates and important information</p>
        </div>
        <button onClick={() => setShowForm(true)} style={{ padding: "10px 20px", fontSize: "13px", fontWeight: "500", borderRadius: "12px", border: "none", background: "#1E40AF", color: "#fff", cursor: "pointer" }}>
          Add Announcement
        </button>
      </div>

      {/* Add Announcement Form */}
      {showForm && (
        <div style={card}>
          <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Post New Announcement</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginBottom: "16px" }}>
            <input
              type="text"
              placeholder="Announcement Title"
              value={form.title}
              onChange={f("title")}
              style={inSt}
            />
            <select value={form.priority} onChange={f("priority")} style={inSt}>
              <option value="High">High Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="Low">Low Priority</option>
              <option value="Info">Information</option>
            </select>
            <select value={form.category} onChange={f("category")} style={inSt}>
              <option value="Academic">Academic</option>
              <option value="Events">Events</option>
              <option value="Meeting">Meeting</option>
              <option value="Library">Library</option>
              <option value="Sports">Sports</option>
              <option value="General">General</option>
            </select>
            <input
              type="text"
              placeholder="Author/Publisher"
              value={form.author}
              onChange={f("author")}
              style={inSt}
            />
          </div>
          <textarea
            placeholder="Announcement content..."
            value={form.content}
            onChange={f("content")}
            style={{
              ...inSt,
              minHeight: "100px",
              resize: "vertical",
              gridColumn: "1 / -1"
            }}
          />
          <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
            <button onClick={addAnnouncement} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "none", background: "#16A34A", color: "#fff", cursor: "pointer" }}>
              Post Announcement
            </button>
            <button onClick={() => { setShowForm(false); setForm(emptyForm); }} style={{ padding: "8px 16px", fontSize: "13px", fontWeight: "500", borderRadius: "8px", border: "1.5px solid #e5e5e0", background: "#fff", color: "#666", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div style={card}>
        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap", marginBottom: "16px" }}>
          <div style={{ fontSize: "14px", fontWeight: "500", color: "#111" }}>Filter by Priority:</div>
          {["All", "High", "Medium", "Low", "Info"].map(priority => (
            <button
              key={priority}
              onClick={() => setFilter(priority)}
              style={{
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                borderRadius: "6px",
                border: filter === priority ? "none" : "1px solid #e5e5e0",
                background: filter === priority ? "#1E40AF" : "#fff",
                color: filter === priority ? "#fff" : "#666",
                cursor: "pointer"
              }}
            >
              {priority}
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search announcements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ ...inSt, maxWidth: "300px" }}
        />
      </div>

      {/* Announcements List */}
      <div style={{ display: "grid", gap: "16px" }}>
        {filteredAnnouncements.map(announcement => {
          const priorityStyle = priorityColors[announcement.priority];
          return (
            <div key={announcement.id} style={{
              ...card,
              borderLeft: `4px solid ${priorityStyle.color}`,
              marginBottom: "0"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px", flexWrap: "wrap" }}>
                    <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
                      {announcement.title}
                    </h3>
                    <Pill
                      label={announcement.priority}
                      bg={priorityStyle.bg}
                      color={priorityStyle.color}
                      border={priorityStyle.border}
                    />
                    <Pill
                      label={announcement.category}
                      bg="#F3F4F6"
                      color="#374151"
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#666", marginBottom: "12px" }}>
                    <span>📅 {formatDate(announcement.date)}</span>
                    <span>👤 {announcement.author}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeAnnouncement(announcement.id)}
                  style={{
                    padding: "6px 12px",
                    fontSize: "12px",
                    fontWeight: "500",
                    borderRadius: "6px",
                    border: "1px solid #fca5a5",
                    background: "#fff",
                    color: "#dc2626",
                    cursor: "pointer",
                    flexShrink: 0
                  }}
                >
                  Remove
                </button>
              </div>
              <div style={{
                fontSize: "14px",
                color: "#374151",
                lineHeight: "1.6",
                whiteSpace: "pre-wrap"
              }}>
                {announcement.content}
              </div>
            </div>
          );
        })}
        {filteredAnnouncements.length === 0 && (
          <div style={{
            ...card,
            textAlign: "center",
            padding: "60px 24px",
            marginBottom: "0"
          }}>
            <div style={{ fontSize: "16px", color: "#666", marginBottom: "8px" }}>
              📢 No announcements found
            </div>
            <div style={{ fontSize: "13px", color: "#aaa" }}>
              {search || filter !== "All" ? "Try adjusting your search or filter criteria" : "Be the first to post an announcement!"}
            </div>
          </div>
        )}
      </div>

      {/* Statistics Card */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Announcement Statistics</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>{announcements.length}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Announcements</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#DC2626", margin: 0 }}>
              {announcements.filter(a => a.priority === "High").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>High Priority</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#D97706", margin: 0 }}>
              {announcements.filter(a => a.priority === "Medium").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Medium Priority</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#2563EB", margin: 0 }}>
              {announcements.filter(a => a.priority === "Low").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Low Priority</p>
          </div>
        </div>
      </div>

    </div>
  );
}