
import { useState } from "react";
import { useTranslation } from "react-i18next";
import "../styles.css"; 
function Register() {
  const { t } = useTranslation();
  console.log("Register component loaded");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    alert(t("auth.registerSuccess"));
  };

  return (
    <div className="register-background">
      <div className="container register-card">
        <h2>{t("auth.registerPage")}</h2>
        <input
          type="text"
          placeholder={t("auth.enterName")}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br /><br />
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
        <button onClick={handleRegister}>{t("auth.registerButton")}</button>
        <br /><br />
        <a href="/">{t("auth.backToLogin")}</a>
      </div>
    </div>
  );
}

export default Register;