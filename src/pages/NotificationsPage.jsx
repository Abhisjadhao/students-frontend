import { useState, useEffect } from "react";

const notificationTypes = {
  assignment: { icon: "📝", color: "#3B82F6", bg: "#DBEAFE" },
  announcement: { icon: "📢", color: "#10B981", bg: "#D1FAE5" },
  grade: { icon: "🎯", color: "#F59E0B", bg: "#FEF3C7" },
  attendance: { icon: "📊", color: "#8B5CF6", bg: "#EDE9FE" },
  system: { icon: "⚙️", color: "#6B7280", bg: "#F3F4F6" },
  reminder: { icon: "⏰", color: "#EF4444", bg: "#FEE2E2" }
};

const priorityColors = {
  high: { bg: "#FEE2E2", color: "#DC2626", border: "#FCA5A5" },
  medium: { bg: "#FEF3C7", color: "#D97706", border: "#FCD34D" },
  low: { bg: "#DCFCE7", color: "#16A34A", border: "#86EFAC" }
};

const initialNotifications = [
  {
    id: 1,
    type: "assignment",
    title: "New Assignment Posted",
    message: "Algebra Problem Set has been posted for Class 10-A. Due date: May 30, 2026",
    timestamp: "2026-04-16T10:30:00Z",
    read: false,
    priority: "high",
    actionUrl: "/assignments",
    sender: "Mr. Sharma",
    category: "Academic"
  },
  {
    id: 2,
    type: "announcement",
    title: "School Holiday Notice",
    message: "School will remain closed on April 20, 2026 due to local festival celebrations.",
    timestamp: "2026-04-15T14:15:00Z",
    read: false,
    priority: "medium",
    actionUrl: "/announcements",
    sender: "Principal Office",
    category: "Administrative"
  },
  {
    id: 3,
    type: "grade",
    title: "Grade Updated",
    message: "Your Physics quiz grade has been updated. Final score: 85/100",
    timestamp: "2026-04-14T09:45:00Z",
    read: true,
    priority: "medium",
    actionUrl: "/marks",
    sender: "Mr. Khan",
    category: "Academic"
  },
  {
    id: 4,
    type: "attendance",
    title: "Attendance Alert",
    message: "You have 3 consecutive absences in Mathematics class. Please contact your teacher.",
    timestamp: "2026-04-13T16:20:00Z",
    read: false,
    priority: "high",
    actionUrl: "/attendance",
    sender: "System",
    category: "Academic"
  },
  {
    id: 5,
    type: "reminder",
    title: "Assignment Due Soon",
    message: "English Essay is due in 2 days. Don't forget to submit your work.",
    timestamp: "2026-04-12T11:00:00Z",
    read: false,
    priority: "high",
    actionUrl: "/assignments",
    sender: "System",
    category: "Reminder"
  },
  {
    id: 6,
    type: "system",
    title: "Profile Updated",
    message: "Your student profile has been successfully updated with new contact information.",
    timestamp: "2026-04-11T08:30:00Z",
    read: true,
    priority: "low",
    actionUrl: "/profile",
    sender: "System",
    category: "System"
  },
  {
    id: 7,
    type: "announcement",
    title: "Parent-Teacher Meeting",
    message: "PTM scheduled for April 25, 2026 from 9:00 AM to 12:00 PM. Parents are requested to attend.",
    timestamp: "2026-04-10T13:45:00Z",
    read: true,
    priority: "medium",
    actionUrl: "/announcements",
    sender: "Principal Office",
    category: "Administrative"
  },
  {
    id: 8,
    type: "assignment",
    title: "Assignment Submitted",
    message: "Your Chemistry lab report has been successfully submitted and is pending review.",
    timestamp: "2026-04-09T15:30:00Z",
    read: true,
    priority: "low",
    actionUrl: "/assignments",
    sender: "System",
    category: "Academic"
  }
];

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

// ── notification bell component ──────────────────────────
const NotificationBell = ({ count, onClick }) => (
  <button
    onClick={onClick}
    style={{
      position: "relative",
      padding: "8px",
      border: "none",
      background: "none",
      cursor: "pointer",
      borderRadius: "8px",
      transition: "background 0.2s"
    }}
    onMouseOver={(e) => e.target.style.background = "#f3f4f6"}
    onMouseOut={(e) => e.target.style.background = "none"}
  >
    <span style={{ fontSize: "20px" }}>🔔</span>
    {count > 0 && (
      <span style={{
        position: "absolute",
        top: "4px",
        right: "4px",
        background: "#EF4444",
        color: "white",
        borderRadius: "10px",
        padding: "2px 6px",
        fontSize: "10px",
        fontWeight: "600",
        minWidth: "16px",
        textAlign: "center"
      }}>
        {count > 99 ? "99+" : count}
      </span>
    )}
  </button>
);

// ── toast notification component ─────────────────────────
const Toast = ({ message, type, onClose }) => {
  const toastStyles = {
    success: { bg: "#DCFCE7", color: "#166534", border: "#86EFAC" },
    warning: { bg: "#FEF3C7", color: "#92400E", border: "#FCD34D" },
    error: { bg: "#FEE2E2", color: "#991B1B", border: "#FCA5A5" },
    info: { bg: "#DBEAFE", color: "#1E40AF", border: "#93C5FD" }
  };

  const style = toastStyles[type] || toastStyles.info;

  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      background: style.bg,
      color: style.color,
      border: `1px solid ${style.border}`,
      borderRadius: "12px",
      padding: "12px 16px",
      marginBottom: "12px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: "13px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <span>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "none",
          border: "none",
          color: style.color,
          cursor: "pointer",
          fontSize: "16px",
          padding: "0",
          marginLeft: "12px"
        }}
      >
        ×
      </button>
    </div>
  );
};

// ── main component ───────────────────────────────────────
export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [sortBy, setSortBy] = useState("newest");

  const unreadCount = notifications.filter(n => !n.read).length;

  const showToast = (message, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n =>
      n.id === id ? { ...n, read: true } : n
    ));
    showToast("Notification marked as read", "success");
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    showToast("All notifications marked as read", "success");
  };

  const deleteNotification = (id) => {
    setNotifications(notifications.filter(n => n.id !== id));
    showToast("Notification deleted", "warning");
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = diffMs / (1000 * 60 * 60);
    const diffDays = diffMs / (1000 * 60 * 60 * 24);

    if (diffHours < 1) {
      const minutes = Math.floor(diffMs / (1000 * 60));
      return `${minutes}m ago`;
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h ago`;
    } else if (diffDays < 7) {
      return `${Math.floor(diffDays)}d ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      });
    }
  };

  const filteredNotifications = notifications
    .filter(n => {
      const matchesFilter = filter === "All" || n.type === filter || n.category === filter;
      const matchesSearch = !search ||
        n.title.toLowerCase().includes(search.toLowerCase()) ||
        n.message.toLowerCase().includes(search.toLowerCase()) ||
        n.sender.toLowerCase().includes(search.toLowerCase());
      const matchesUnread = !showUnreadOnly || !n.read;
      return matchesFilter && matchesSearch && matchesUnread;
    })
    .sort((a, b) => {
      const dateA = new Date(a.timestamp);
      const dateB = new Date(b.timestamp);
      if (sortBy === "newest") return dateB - dateA;
      if (sortBy === "oldest") return dateA - dateB;
      if (sortBy === "priority") {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
      }
      return 0;
    });

  // ── render ───────────────────────────────────────────
  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Toast Notifications */}
      <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 1000, maxWidth: "400px" }}>
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <NotificationBell count={unreadCount} onClick={() => setShowUnreadOnly(!showUnreadOnly)} />
          <div>
            <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Notifications</h1>
            <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>
              Stay updated with alerts and announcements
              {unreadCount > 0 && (
                <span style={{ color: "#EF4444", fontWeight: "600" }}>
                  {" "}• {unreadCount} unread
                </span>
              )}
            </p>
          </div>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            style={{
              padding: "8px 16px",
              fontSize: "13px",
              fontWeight: "500",
              borderRadius: "8px",
              border: "1px solid #e5e5e0",
              background: "#fff",
              color: "#666",
              cursor: "pointer"
            }}
          >
            Mark All Read
          </button>
        )}
      </div>

      {/* Notification Detail Modal */}
      {selectedNotification && (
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
            maxWidth: "500px",
            width: "100%",
            margin: 0
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <span style={{ fontSize: "24px" }}>{notificationTypes[selectedNotification.type].icon}</span>
                <div>
                  <h3 style={{ fontSize: "18px", fontWeight: "600", color: "#111", margin: 0 }}>
                    {selectedNotification.title}
                  </h3>
                  <p style={{ fontSize: "12px", color: "#666", margin: "2px 0" }}>
                    {selectedNotification.sender} • {formatTimestamp(selectedNotification.timestamp)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedNotification(null)}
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
              <Pill
                label={selectedNotification.priority.toUpperCase()}
                bg={priorityColors[selectedNotification.priority].bg}
                color={priorityColors[selectedNotification.priority].color}
                border={priorityColors[selectedNotification.priority].border}
              />
              <span style={{ fontSize: "12px", color: "#666", marginLeft: "8px" }}>
                {selectedNotification.category}
              </span>
            </div>

            <p style={{ fontSize: "14px", color: "#374151", lineHeight: "1.6", marginBottom: "20px" }}>
              {selectedNotification.message}
            </p>

            <div style={{ display: "flex", gap: "8px" }}>
              {!selectedNotification.read && (
                <button
                  onClick={() => {
                    markAsRead(selectedNotification.id);
                    setSelectedNotification(null);
                  }}
                  style={{
                    padding: "8px 16px",
                    fontSize: "13px",
                    fontWeight: "500",
                    borderRadius: "8px",
                    border: "none",
                    background: "#16A34A",
                    color: "#fff",
                    cursor: "pointer"
                  }}
                >
                  Mark as Read
                </button>
              )}
              <button
                onClick={() => {
                  deleteNotification(selectedNotification.id);
                  setSelectedNotification(null);
                }}
                style={{
                  padding: "8px 16px",
                  fontSize: "13px",
                  fontWeight: "500",
                  borderRadius: "8px",
                  border: "1px solid #fca5a5",
                  background: "#fff",
                  color: "#dc2626",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters and Search */}
      <div style={card}>
        <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px", flexWrap: "wrap" }}>
          <div style={{ fontSize: "14px", fontWeight: "500", color: "#111" }}>Filter by Type:</div>
          {["All", "assignment", "announcement", "grade", "attendance", "system", "reminder"].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                padding: "6px 12px",
                fontSize: "12px",
                fontWeight: "500",
                borderRadius: "6px",
                border: filter === type ? "none" : "1px solid #e5e5e0",
                background: filter === type ? "#1E40AF" : "#fff",
                color: filter === type ? "#fff" : "#666",
                cursor: "pointer",
                textTransform: "capitalize"
              }}
            >
              {type}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Search notifications..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ ...inSt, maxWidth: "250px" }}
          />

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ ...inSt, maxWidth: "150px" }}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">By Priority</option>
          </select>

          <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "13px", color: "#666" }}>
            <input
              type="checkbox"
              checked={showUnreadOnly}
              onChange={(e) => setShowUnreadOnly(e.target.checked)}
            />
            Unread only
          </label>
        </div>
      </div>

      {/* Notifications List */}
      <div style={{ display: "grid", gap: "12px" }}>
        {filteredNotifications.map(notification => {
          const typeStyle = notificationTypes[notification.type];
          const priorityStyle = priorityColors[notification.priority];

          return (
            <div
              key={notification.id}
              onClick={() => setSelectedNotification(notification)}
              style={{
                ...card,
                cursor: "pointer",
                borderLeft: `4px solid ${typeStyle.color}`,
                backgroundColor: notification.read ? "#fff" : "#f0f9ff",
                marginBottom: "0",
                transition: "all 0.2s",
                opacity: notification.read ? 0.8 : 1
              }}
              onMouseOver={(e) => e.target.style.transform = "translateY(-2px)"}
              onMouseOut={(e) => e.target.style.transform = "translateY(0)"}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "12px", flex: 1 }}>
                  <div style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "12px",
                    background: typeStyle.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                    flexShrink: 0
                  }}>
                    {typeStyle.icon}
                  </div>

                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px", flexWrap: "wrap" }}>
                      <h4 style={{
                        fontSize: "15px",
                        fontWeight: "600",
                        color: "#111",
                        margin: 0,
                        textDecoration: notification.read ? "none" : "none"
                      }}>
                        {notification.title}
                      </h4>
                      {!notification.read && (
                        <span style={{
                          width: "8px",
                          height: "8px",
                          background: "#3B82F6",
                          borderRadius: "50%",
                          display: "inline-block"
                        }}></span>
                      )}
                      <Pill
                        label={notification.priority}
                        bg={priorityStyle.bg}
                        color={priorityStyle.color}
                        border={priorityStyle.border}
                      />
                    </div>

                    <p style={{
                      fontSize: "13px",
                      color: "#666",
                      margin: "4px 0",
                      lineHeight: "1.5"
                    }}>
                      {notification.message.length > 120
                        ? `${notification.message.substring(0, 120)}...`
                        : notification.message
                      }
                    </p>

                    <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "11px", color: "#888" }}>
                      <span>👤 {notification.sender}</span>
                      <span>📁 {notification.category}</span>
                      <span>🕒 {formatTimestamp(notification.timestamp)}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                  {!notification.read && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        markAsRead(notification.id);
                      }}
                      style={{
                        padding: "4px 8px",
                        fontSize: "11px",
                        fontWeight: "500",
                        borderRadius: "4px",
                        border: "none",
                        background: "#16A34A",
                        color: "#fff",
                        cursor: "pointer"
                      }}
                    >
                      Mark Read
                    </button>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNotification(notification.id);
                    }}
                    style={{
                      padding: "4px 8px",
                      fontSize: "11px",
                      fontWeight: "500",
                      borderRadius: "4px",
                      border: "1px solid #fca5a5",
                      background: "#fff",
                      color: "#dc2626",
                      cursor: "pointer"
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {filteredNotifications.length === 0 && (
          <div style={{
            ...card,
            textAlign: "center",
            padding: "60px 24px",
            marginBottom: "0"
          }}>
            <div style={{ fontSize: "16px", color: "#666", marginBottom: "8px" }}>
              {showUnreadOnly ? "🎯 No unread notifications" : "🔔 No notifications found"}
            </div>
            <div style={{ fontSize: "13px", color: "#aaa" }}>
              {search || filter !== "All" ? "Try adjusting your search or filter criteria" : "You're all caught up!"}
            </div>
          </div>
        )}
      </div>

      {/* Statistics Card */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Notification Statistics</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>{notifications.length}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#EF4444", margin: 0 }}>{unreadCount}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Unread</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#F59E0B", margin: 0 }}>
              {notifications.filter(n => n.priority === "high").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>High Priority</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#10B981", margin: 0 }}>
              {notifications.filter(n => n.type === "announcement").length}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Announcements</p>
          </div>
        </div>
      </div>

    </div>
  );
}