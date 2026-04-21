import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <span style={{ fontSize: "14px", color: "#fff" }}>{t("language.label")}:</span>
      <button
        type="button"
        onClick={() => changeLanguage("en")}
        style={{
          padding: "6px 10px",
          borderRadius: "8px",
          border: i18n.language === "en" ? "2px solid #fff" : "1px solid rgba(255,255,255,0.5)",
          background: i18n.language === "en" ? "rgba(255,255,255,0.12)" : "transparent",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        {t("language.english")}
      </button>
      <button
        type="button"
        onClick={() => changeLanguage("hi")}
        style={{
          padding: "6px 10px",
          borderRadius: "8px",
          border: i18n.language === "hi" ? "2px solid #fff" : "1px solid rgba(255,255,255,0.5)",
          background: i18n.language === "hi" ? "rgba(255,255,255,0.12)" : "transparent",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        {t("language.hindi")}
      </button>
      <button
        type="button"
        onClick={() => changeLanguage("es")}
        style={{
          padding: "6px 10px",
          borderRadius: "8px",
          border: i18n.language === "es" ? "2px solid #fff" : "1px solid rgba(255,255,255,0.5)",
          background: i18n.language === "es" ? "rgba(255,255,255,0.12)" : "transparent",
          color: "#fff",
          cursor: "pointer"
        }}
      >
        {t("language.spanish")}
      </button>
    </div>
  );
}
