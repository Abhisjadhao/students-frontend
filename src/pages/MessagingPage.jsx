import { useState, useEffect, useRef } from "react";

const userTypes = {
  student: { icon: "👨‍🎓", color: "#3B82F6", bg: "#DBEAFE" },
  teacher: { icon: "👨‍🏫", color: "#10B981", bg: "#D1FAE5" },
  admin: { icon: "👔", color: "#8B5CF6", bg: "#EDE9FE" }
};

const messageStatus = {
  sent: { icon: "✓", color: "#6B7280" },
  delivered: { icon: "✓✓", color: "#6B7280" },
  read: { icon: "✓✓", color: "#3B82F6" }
};

const initialContacts = [
  {
    id: 1,
    name: "Mr. Sharma",
    type: "teacher",
    subject: "Mathematics",
    online: true,
    lastSeen: "Online",
    unreadCount: 2,
    avatar: "MS"
  },
  {
    id: 2,
    name: "Ms. Verma",
    type: "teacher",
    subject: "English",
    online: false,
    lastSeen: "2 hours ago",
    unreadCount: 0,
    avatar: "MV"
  },
  {
    id: 3,
    name: "Mr. Khan",
    type: "teacher",
    subject: "Physics",
    online: true,
    lastSeen: "Online",
    unreadCount: 1,
    avatar: "MK"
  },
  {
    id: 4,
    name: "Dr. Mehta",
    type: "teacher",
    subject: "Chemistry",
    online: false,
    lastSeen: "1 day ago",
    unreadCount: 0,
    avatar: "DM"
  },
  {
    id: 5,
    name: "Class 10-A Group",
    type: "group",
    subject: "Mathematics",
    online: true,
    lastSeen: "5 members online",
    unreadCount: 3,
    avatar: "10A"
  },
  {
    id: 6,
    name: "Principal Office",
    type: "admin",
    subject: "Administration",
    online: true,
    lastSeen: "Online",
    unreadCount: 0,
    avatar: "PO"
  }
];

const initialMessages = {
  1: [
    {
      id: 1,
      senderId: 1,
      senderName: "Mr. Sharma",
      senderType: "teacher",
      message: "Hello! I noticed you missed the algebra quiz yesterday. Is everything okay?",
      timestamp: "2026-04-16T09:30:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 2,
      senderId: "currentUser",
      senderName: "You",
      senderType: "student",
      message: "Hi sir, I was not feeling well. Can I take the quiz today?",
      timestamp: "2026-04-16T09:35:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 3,
      senderId: 1,
      senderName: "Mr. Sharma",
      senderType: "teacher",
      message: "Of course! Come to my office after lunch break. Bring your notebook.",
      timestamp: "2026-04-16T09:40:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 4,
      senderId: "currentUser",
      senderName: "You",
      senderType: "student",
      message: "Thank you sir! I'll be there at 1 PM.",
      timestamp: "2026-04-16T09:45:00Z",
      status: "delivered",
      type: "text",
      reactions: []
    }
  ],
  2: [
    {
      id: 1,
      senderId: 2,
      senderName: "Ms. Verma",
      senderType: "teacher",
      message: "Your essay on 'Technology in Education' was excellent! Well done.",
      timestamp: "2026-04-15T14:20:00Z",
      status: "read",
      type: "text",
      reactions: ["👍"]
    },
    {
      id: 2,
      senderId: "currentUser",
      senderName: "You",
      senderType: "student",
      message: "Thank you ma'am! I worked really hard on it.",
      timestamp: "2026-04-15T14:25:00Z",
      status: "read",
      type: "text",
      reactions: []
    }
  ],
  3: [
    {
      id: 1,
      senderId: 3,
      senderName: "Mr. Khan",
      senderType: "teacher",
      message: "Don't forget to submit your physics lab report by tomorrow.",
      timestamp: "2026-04-16T08:00:00Z",
      status: "delivered",
      type: "text",
      reactions: []
    }
  ],
  5: [
    {
      id: 1,
      senderId: 1,
      senderName: "Mr. Sharma",
      senderType: "teacher",
      message: "Class 10-A, please complete exercise 5.1 from the textbook.",
      timestamp: "2026-04-16T10:00:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 2,
      senderId: 4,
      senderName: "Rahul Kumar",
      senderType: "student",
      message: "Sir, I need help with question 3.",
      timestamp: "2026-04-16T10:05:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 3,
      senderId: 1,
      senderName: "Mr. Sharma",
      senderType: "teacher",
      message: "I'll explain it in tomorrow's class. For now, try using the quadratic formula.",
      timestamp: "2026-04-16T10:10:00Z",
      status: "read",
      type: "text",
      reactions: []
    },
    {
      id: 4,
      senderId: "currentUser",
      senderName: "You",
      senderType: "student",
      message: "Got it sir, thank you!",
      timestamp: "2026-04-16T10:15:00Z",
      status: "sent",
      type: "text",
      reactions: []
    }
  ]
};

// ── shared style tokens ──────────────────────────────────
const card = { backgroundColor: "#fff", borderRadius: "20px", border: "1px solid #e5e5e0", padding: "24px", marginBottom: "16px" };
const inSt = { fontSize: "13px", padding: "8px 12px", borderRadius: "10px", border: "1.5px solid #e5e5e0", background: "#fafaf8", color: "#111", outline: "none", width: "100%" };

// ── message bubble component ─────────────────────────────
const MessageBubble = ({ message, isOwn, onReact, onDelete }) => {
  const typeStyle = userTypes[message.senderType];
  const statusStyle = messageStatus[message.status];

  return (
    <div style={{
      display: "flex",
      justifyContent: isOwn ? "flex-end" : "flex-start",
      marginBottom: "12px",
      alignItems: "flex-end",
      gap: "8px"
    }}>
      {!isOwn && (
        <div style={{
          width: "32px",
          height: "32px",
          borderRadius: "50%",
          background: typeStyle?.bg || "#F3F4F6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "14px",
          color: typeStyle?.color || "#374151",
          flexShrink: 0
        }}>
          {message.senderName.charAt(0)}
        </div>
      )}

      <div style={{
        maxWidth: "70%",
        position: "relative"
      }}>
        {!isOwn && (
          <div style={{ fontSize: "11px", color: "#666", marginBottom: "4px", fontWeight: "500" }}>
            {message.senderName}
          </div>
        )}

        <div style={{
          background: isOwn ? "#3B82F6" : "#F3F4F6",
          color: isOwn ? "#fff" : "#111",
          padding: "12px 16px",
          borderRadius: isOwn ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          fontSize: "14px",
          lineHeight: "1.4",
          wordWrap: "break-word",
          position: "relative"
        }}>
          {message.message}

          {message.reactions.length > 0 && (
            <div style={{
              position: "absolute",
              bottom: "-8px",
              right: isOwn ? "8px" : "auto",
              left: isOwn ? "auto" : "8px",
              background: "#fff",
              border: "1px solid #e5e5e0",
              borderRadius: "12px",
              padding: "2px 8px",
              fontSize: "12px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
            }}>
              {message.reactions.join("")}
            </div>
          )}
        </div>

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: isOwn ? "flex-end" : "flex-start",
          gap: "4px",
          marginTop: "4px"
        }}>
          <span style={{ fontSize: "11px", color: "#888" }}>
            {new Date(message.timestamp).toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false
            })}
          </span>
          {isOwn && (
            <span style={{ fontSize: "11px", color: statusStyle.color }}>
              {statusStyle.icon}
            </span>
          )}
        </div>

        {/* Message actions on hover */}
        <div style={{
          position: "absolute",
          top: "-10px",
          right: isOwn ? "auto" : "10px",
          left: isOwn ? "10px" : "auto",
          opacity: 0,
          transition: "opacity 0.2s",
          background: "#fff",
          border: "1px solid #e5e5e0",
          borderRadius: "8px",
          padding: "4px",
          display: "flex",
          gap: "2px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
        }}
          className="message-actions"
        >
          <button
            onClick={() => onReact(message.id, "👍")}
            style={{
              padding: "4px 6px",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: "12px",
              borderRadius: "4px"
            }}
            onMouseOver={(e) => e.target.style.background = "#f3f4f6"}
            onMouseOut={(e) => e.target.style.background = "none"}
          >
            👍
          </button>
          <button
            onClick={() => onReact(message.id, "❤️")}
            style={{
              padding: "4px 6px",
              border: "none",
              background: "none",
              cursor: "pointer",
              fontSize: "12px",
              borderRadius: "4px"
            }}
            onMouseOver={(e) => e.target.style.background = "#f3f4f6"}
            onMouseOut={(e) => e.target.style.background = "none"}
          >
            ❤️
          </button>
          {isOwn && (
            <button
              onClick={() => onDelete(message.id)}
              style={{
                padding: "4px 6px",
                border: "none",
                background: "none",
                cursor: "pointer",
                fontSize: "12px",
                borderRadius: "4px",
                color: "#dc2626"
              }}
              onMouseOver={(e) => e.target.style.background = "#fef2f2"}
              onMouseOut={(e) => e.target.style.background = "none"}
            >
              🗑️
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ── typing indicator component ───────────────────────────
const TypingIndicator = ({ contact }) => (
  <div style={{
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "12px 16px",
    fontSize: "13px",
    color: "#666",
    fontStyle: "italic"
  }}>
    <div style={{
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      background: userTypes[contact.type]?.bg || "#F3F4F6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "10px"
    }}>
      {contact.avatar.charAt(0)}
    </div>
    {contact.name} is typing...
    <div style={{ display: "flex", gap: "2px" }}>
      <div className="typing-dot" style={{
        width: "4px",
        height: "4px",
        background: "#666",
        borderRadius: "50%",
        animation: "typing 1.4s infinite"
      }}></div>
      <div className="typing-dot" style={{
        width: "4px",
        height: "4px",
        background: "#666",
        borderRadius: "50%",
        animation: "typing 1.4s infinite 0.2s"
      }}></div>
      <div className="typing-dot" style={{
        width: "4px",
        height: "4px",
        background: "#666",
        borderRadius: "50%",
        animation: "typing 1.4s infinite 0.4s"
      }}></div>
    </div>
  </div>
);

// ── main component ───────────────────────────────────────
export default function MessagingPage() {
  const [contacts, setContacts] = useState(initialContacts);
  const [messages, setMessages] = useState(initialMessages);
  const [selectedContact, setSelectedContact] = useState(contacts[0]);
  const [newMessage, setNewMessage] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([1, 3, 5, 6]);
  const messagesEndRef = useRef(null);
  const messageInputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedContact]);

  // Simulate typing indicator
  useEffect(() => {
    if (newMessage.length > 0) {
      setIsTyping(true);
      const timer = setTimeout(() => setIsTyping(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [newMessage]);

  const currentMessages = messages[selectedContact.id] || [];

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = !search ||
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.subject.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || contact.type === filter;
    return matchesSearch && matchesFilter;
  });

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      senderId: "currentUser",
      senderName: "You",
      senderType: "student",
      message: newMessage.trim(),
      timestamp: new Date().toISOString(),
      status: "sent",
      type: "text",
      reactions: []
    };

    setMessages(prev => ({
      ...prev,
      [selectedContact.id]: [...(prev[selectedContact.id] || []), message]
    }));

    setNewMessage("");

    // Simulate message status updates
    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selectedContact.id]: prev[selectedContact.id].map(msg =>
          msg.id === message.id ? { ...msg, status: "delivered" } : msg
        )
      }));
    }, 1000);

    setTimeout(() => {
      setMessages(prev => ({
        ...prev,
        [selectedContact.id]: prev[selectedContact.id].map(msg =>
          msg.id === message.id ? { ...msg, status: "read" } : msg
        )
      }));
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const addReaction = (messageId, emoji) => {
    setMessages(prev => ({
      ...prev,
      [selectedContact.id]: prev[selectedContact.id].map(msg =>
        msg.id === messageId
          ? {
              ...msg,
              reactions: msg.reactions.includes(emoji)
                ? msg.reactions.filter(r => r !== emoji)
                : [...msg.reactions, emoji]
            }
          : msg
      )
    }));
  };

  const deleteMessage = (messageId) => {
    setMessages(prev => ({
      ...prev,
      [selectedContact.id]: prev[selectedContact.id].filter(msg => msg.id !== messageId)
    }));
  };

  const markAsRead = (contactId) => {
    setContacts(contacts.map(contact =>
      contact.id === contactId ? { ...contact, unreadCount: 0 } : contact
    ));
  };

  const formatLastMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours < 1) {
      return `${Math.floor(diffMs / (1000 * 60))}m`;
    } else if (diffHours < 24) {
      return `${Math.floor(diffHours)}h`;
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  // ── render ───────────────────────────────────────────
  return (
    <div style={{ backgroundColor: "#f5f4ef", minHeight: "100vh", padding: "32px 28px", fontFamily: "sans-serif" }}>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap: "wrap", gap: "10px" }}>
        <div>
          <h1 style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>Messaging</h1>
          <p style={{ fontSize: "13px", color: "#aaa", marginTop: "2px" }}>Student ↔ Teacher communication</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#10B981",
            boxShadow: "0 0 0 2px rgba(16, 185, 129, 0.2)"
          }}></div>
          <span style={{ fontSize: "12px", color: "#666" }}>
            {onlineUsers.length} online
          </span>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: "20px", height: "calc(100vh - 120px)" }}>

        {/* Contacts Sidebar */}
        <div style={{ ...card, padding: "0", display: "flex", flexDirection: "column", marginBottom: "0" }}>

          {/* Search and Filter */}
          <div style={{ padding: "20px", borderBottom: "1px solid #e5e5e0" }}>
            <input
              type="text"
              placeholder="Search conversations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ ...inSt, marginBottom: "12px" }}
            />
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
              {["All", "teacher", "student", "admin", "group"].map(type => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  style={{
                    padding: "4px 8px",
                    fontSize: "11px",
                    fontWeight: "500",
                    borderRadius: "6px",
                    border: filter === type ? "none" : "1px solid #e5e5e0",
                    background: filter === type ? "#1E40AF" : "#fff",
                    color: filter === type ? "#fff" : "#666",
                    cursor: "pointer"
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Contacts List */}
          <div style={{ flex: 1, overflowY: "auto" }}>
            {filteredContacts.map(contact => {
              const isSelected = selectedContact.id === contact.id;
              const typeStyle = userTypes[contact.type] || { icon: "👥", color: "#6B7280", bg: "#F3F4F6" };
              const isOnline = onlineUsers.includes(contact.id);

              return (
                <div
                  key={contact.id}
                  onClick={() => {
                    setSelectedContact(contact);
                    markAsRead(contact.id);
                  }}
                  style={{
                    padding: "16px 20px",
                    cursor: "pointer",
                    background: isSelected ? "#f0f9ff" : "#fff",
                    borderBottom: "1px solid #f3f4f6",
                    transition: "background 0.2s"
                  }}
                  onMouseOver={(e) => !isSelected && (e.target.style.background = "#fafaf8")}
                  onMouseOut={(e) => !isSelected && (e.target.style.background = "#fff")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ position: "relative" }}>
                      <div style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        background: typeStyle.bg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "16px",
                        color: typeStyle.color,
                        fontWeight: "600"
                      }}>
                        {contact.avatar}
                      </div>
                      {isOnline && (
                        <div style={{
                          position: "absolute",
                          bottom: "0",
                          right: "0",
                          width: "12px",
                          height: "12px",
                          borderRadius: "50%",
                          background: "#10B981",
                          border: "2px solid #fff"
                        }}></div>
                      )}
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2px" }}>
                        <div style={{ fontWeight: "600", color: "#111", fontSize: "14px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {contact.name}
                        </div>
                        {contact.unreadCount > 0 && (
                          <span style={{
                            background: "#EF4444",
                            color: "white",
                            borderRadius: "10px",
                            padding: "2px 6px",
                            fontSize: "10px",
                            fontWeight: "600",
                            minWidth: "16px",
                            textAlign: "center"
                          }}>
                            {contact.unreadCount}
                          </span>
                        )}
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontSize: "12px", color: "#666", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }}>
                          {contact.subject}
                        </span>
                        <span style={{ fontSize: "11px", color: "#888", marginLeft: "8px", flexShrink: 0 }}>
                          {contact.lastSeen}
                        </span>
                      </div>

                      {currentMessages.length > 0 && (
                        <div style={{ fontSize: "11px", color: "#888", marginTop: "2px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          {currentMessages[currentMessages.length - 1].message}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chat Area */}
        <div style={{ ...card, padding: "0", display: "flex", flexDirection: "column", marginBottom: "0" }}>

          {/* Chat Header */}
          {selectedContact && (
            <div style={{ padding: "20px", borderBottom: "1px solid #e5e5e0", display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: userTypes[selectedContact.type]?.bg || "#F3F4F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
                color: userTypes[selectedContact.type]?.color || "#374151",
                fontWeight: "600"
              }}>
                {selectedContact.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: "600", color: "#111", fontSize: "16px" }}>
                  {selectedContact.name}
                </div>
                <div style={{ fontSize: "12px", color: "#666" }}>
                  {selectedContact.online ? "Online" : selectedContact.lastSeen}
                  {selectedContact.type === "group" && ` • ${selectedContact.lastSeen}`}
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button style={{
                  padding: "6px",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderRadius: "6px",
                  color: "#666"
                }}>
                  📎
                </button>
                <button style={{
                  padding: "6px",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderRadius: "6px",
                  color: "#666"
                }}>
                  📞
                </button>
              </div>
            </div>
          )}

          {/* Messages */}
          <div style={{
            flex: 1,
            overflowY: "auto",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "8px"
          }}>
            {currentMessages.map(message => (
              <MessageBubble
                key={message.id}
                message={message}
                isOwn={message.senderId === "currentUser"}
                onReact={addReaction}
                onDelete={deleteMessage}
              />
            ))}
            {isTyping && <TypingIndicator contact={selectedContact} />}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div style={{ padding: "20px", borderTop: "1px solid #e5e5e0" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}>
              <button style={{
                padding: "10px",
                border: "1px solid #e5e5e0",
                borderRadius: "12px",
                background: "#fff",
                cursor: "pointer",
                color: "#666"
              }}>
                📎
              </button>
              <div style={{ flex: 1, position: "relative" }}>
                <textarea
                  ref={messageInputRef}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={`Message ${selectedContact?.name}...`}
                  style={{
                    ...inSt,
                    minHeight: "44px",
                    maxHeight: "120px",
                    resize: "none",
                    paddingRight: "40px"
                  }}
                  rows={1}
                />
                <button
                  onClick={() => setNewMessage(newMessage + " 😀")}
                  style={{
                    position: "absolute",
                    right: "8px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    padding: "4px",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    fontSize: "16px"
                  }}
                >
                  😀
                </button>
              </div>
              <button
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                style={{
                  padding: "10px 16px",
                  border: "none",
                  borderRadius: "12px",
                  background: newMessage.trim() ? "#3B82F6" : "#e5e5e0",
                  color: newMessage.trim() ? "#fff" : "#999",
                  cursor: newMessage.trim() ? "pointer" : "not-allowed",
                  fontWeight: "500"
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics Card */}
      <div style={card}>
        <p style={{ fontSize: "15px", fontWeight: "600", color: "#111", margin: "0 0 16px" }}>Messaging Statistics</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "16px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#111", margin: 0 }}>{contacts.length}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Conversations</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#10B981", margin: 0 }}>{onlineUsers.length}</p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Online Now</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#EF4444", margin: 0 }}>
              {contacts.reduce((sum, c) => sum + c.unreadCount, 0)}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Unread Messages</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "24px", fontWeight: "600", color: "#8B5CF6", margin: 0 }}>
              {Object.values(messages).reduce((sum, msgs) => sum + msgs.length, 0)}
            </p>
            <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Total Messages</p>
          </div>
        </div>
      </div>

      <style>{`
        .message-actions { opacity: 0 !important; }
        .message-actions:hover { opacity: 1 !important; }
        @keyframes typing {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-4px); }
        }
        .typing-dot {
          animation: typing 1.4s infinite;
        }
        .typing-dot:nth-child(2) {
          animation-delay: 0.2s;
        }
        .typing-dot:nth-child(3) {
          animation-delay: 0.4s;
        }
      `}</style>

    </div>
  );
}