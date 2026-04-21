import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";
import "../styles.css";

function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, validCredentials } = useAuth();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState(null);

  const handleRoleSelect = (role) => {
    const cred = validCredentials[role];
    setSelectedRole(role);
    setEmail(cred.email);
    setPassword(cred.password);
  };

  const handleLogin = () => {
    const userData = login(email, password);
    if (userData) {
      navigate("/dashboard");
    } else {
      alert(t("auth.invalidLogin"));
    }
  };

  return (
    <div className="login-background">
      <div className="container login-card" style={{ maxWidth: "600px" }}>
        <h2>{t("auth.loginPage")}</h2>
        
        <div style={{ marginBottom: "24px" }}>
          <p style={{ fontSize: "14px", color: "#666", marginBottom: "12px", fontWeight: "500" }}>
            {t("auth.selectRole")}
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
            marginBottom: "20px"
          }}>
            {/* Admin Button */}
            <button
              onClick={() => handleRoleSelect("admin")}
              style={{
                padding: "16px 12px",
                borderRadius: "8px",
                border: selectedRole === "admin" ? "2px solid #3B82F6" : "1px solid #e5e5e0",
                background: selectedRole === "admin" ? "#DBEAFE" : "#fff",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.3s"
              }}
            >
              <span style={{ fontSize: "24px" }}>👨‍💼</span>
              <span style={{ fontWeight: "600", fontSize: "14px" }}>{t("roles.admin")}</span>
              <span style={{ fontSize: "11px", color: "#999" }}>{validCredentials.admin.email}</span>
            </button>

            {/* Teacher Button */}
            <button
              onClick={() => handleRoleSelect("teacher")}
              style={{
                padding: "16px 12px",
                borderRadius: "8px",
                border: selectedRole === "teacher" ? "2px solid #10B981" : "1px solid #e5e5e0",
                background: selectedRole === "teacher" ? "#D1FAE5" : "#fff",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.3s"
              }}
            >
              <span style={{ fontSize: "24px" }}>👨‍🏫</span>
              <span style={{ fontWeight: "600", fontSize: "14px" }}>{t("roles.teacher")}</span>
              <span style={{ fontSize: "11px", color: "#999" }}>{validCredentials.teacher.email}</span>
            </button>

            {/* Student Button */}
            <button
              onClick={() => handleRoleSelect("student")}
              style={{
                padding: "16px 12px",
                borderRadius: "8px",
                border: selectedRole === "student" ? "2px solid #F59E0B" : "1px solid #e5e5e0",
                background: selectedRole === "student" ? "#FEF3C7" : "#fff",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "8px",
                transition: "all 0.3s"
              }}
            >
              <span style={{ fontSize: "24px" }}>👨‍🎓</span>
              <span style={{ fontWeight: "600", fontSize: "14px" }}>{t("roles.student")}</span>
              <span style={{ fontSize: "11px", color: "#999" }}>{validCredentials.student.email}</span>
            </button>
          </div>
        </div>

        <div style={{ 
          backgroundColor: "#f3f4f6",
          padding: "12px",
          borderRadius: "6px",
          marginBottom: "20px",
          fontSize: "12px",
          color: "#666"
        }}>
          💡 {t("auth.demoPassword")}
        </div>

        <input
          type="text"
          placeholder={t("auth.enterEmail")}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br /><br />

        <input
          type="password"
          placeholder={t("auth.enterPassword")}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br /><br />

        <button onClick={handleLogin}>{t("auth.loginButton")}</button>

        <br /><br />
        <Link to="/register" style={{ color: "#111", textDecoration: "none" }}>
          {t("nav.register")}
        </Link>
      </div>
    </div>
  );
}

export default Login;