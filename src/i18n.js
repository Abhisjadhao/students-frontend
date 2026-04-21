import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      nav: {
        login: "Login",
        register: "Register",
        dashboard: "Dashboard",
        students: "Students",
        addStudent: "Add Student",
        courses: "Courses",
        attendance: "Attendance",
        marks: "Marks",
        profile: "Student Profile",
        teachers: "Teachers",
        timetable: "Timetable",
        announcements: "Announcements",
        assignments: "Assignments",
        notifications: "Notifications",
        messaging: "Messaging",
        feeManagement: "Fee Management"
      },
      auth: {
        loginPage: "Login Page",
        registerPage: "Register Page",
        enterEmail: "Enter Email",
        enterPassword: "Enter Password",
        enterName: "Enter Name",
        loginButton: "Login",
        registerButton: "Register",
        invalidLogin: "Invalid Login",
        registerSuccess: "User Registered Successfully",
        backToLogin: "Back to Login",
        selectRole: "Select Role to Login",
        adminEmail: "admin@gmail.com",
        teacherEmail: "teacher@gmail.com",
        studentEmail: "student@gmail.com",
        password: "1234",
        demoPassword: "(Password: 1234)"
      },
      roles: {
        admin: "Admin",
        teacher: "Teacher",
        student: "Student",
        adminPanel: "Admin Panel",
        teacherPortal: "Teacher Portal",
        studentPortal: "Student Portal"
      },
      language: {
        label: "Language",
        english: "English",
        hindi: "Hindi",
        spanish: "Spanish"
      }
    }
  },
  hi: {
    translation: {
      nav: {
        login: "लॉगिन",
        register: "रजिस्टर",
        dashboard: "डैशबोर्ड",
        students: "छात्र",
        addStudent: "छात्र जोड़ें",
        courses: "कोर्स",
        attendance: "हाजिरी",
        marks: "अंक",
        profile: "छात्र प्रोफ़ाइल",
        teachers: "शिक्षक",
        timetable: "समय सारणी",
        announcements: "घोषणाएँ",
        assignments: "निर्देश",
        notifications: "सूचनाएँ",
        messaging: "संदेश",
        feeManagement: "शुल्क प्रबंधन"
      },
      auth: {
        loginPage: "लॉगिन पेज",
        registerPage: "रजिस्टर पेज",
        enterEmail: "ईमेल दर्ज करें",
        enterPassword: "पासवर्ड दर्ज करें",
        enterName: "नाम दर्ज करें",
        loginButton: "लॉगिन",
        registerButton: "रजिस्टर",
        invalidLogin: "अमान्य लॉगिन",
        registerSuccess: "उपयोगकर्ता सफलतापूर्वक रजिस्टर्ड हुआ",
        backToLogin: "लॉगिन पर वापस जाएं",
        selectRole: "लॉगिन के लिए भूमिका चुनें",
        adminEmail: "admin@gmail.com",
        teacherEmail: "teacher@gmail.com",
        studentEmail: "student@gmail.com",
        password: "1234",
        demoPassword: "(पासवर्ड: 1234)"
      },
      roles: {
        admin: "प्रशासक",
        teacher: "शिक्षक",
        student: "छात्र",
        adminPanel: "प्रशासक पैनल",
        teacherPortal: "शिक्षक पोर्टल",
        studentPortal: "छात्र पोर्टल"
      },
      language: {
        label: "भाषा",
        english: "अंग्रेज़ी",
        hindi: "हिन्दी",
        spanish: "स्पेनिश"
      }
    }
  },
  es: {
    translation: {
      nav: {
        login: "Iniciar sesión",
        register: "Registrar",
        dashboard: "Panel",
        students: "Estudiantes",
        addStudent: "Agregar estudiante",
        courses: "Cursos",
        attendance: "Asistencia",
        marks: "Calificaciones",
        profile: "Perfil del estudiante",
        teachers: "Profesores",
        timetable: "Horario",
        announcements: "Anuncios",
        assignments: "Tareas",
        notifications: "Notificaciones",
        messaging: "Mensajería",
        feeManagement: "Gestión de pagos"
      },
      auth: {
        loginPage: "Página de inicio de sesión",
        registerPage: "Página de registro",
        enterEmail: "Ingrese correo electrónico",
        enterPassword: "Ingrese contraseña",
        enterName: "Ingrese nombre",
        loginButton: "Iniciar sesión",
        registerButton: "Registrar",
        invalidLogin: "Inicio de sesión inválido",
        registerSuccess: "Usuario registrado con éxito",
        backToLogin: "Volver al inicio de sesión",
        selectRole: "Seleccionar rol para iniciar sesión",
        adminEmail: "admin@gmail.com",
        teacherEmail: "teacher@gmail.com",
        studentEmail: "student@gmail.com",
        password: "1234",
        demoPassword: "(Contraseña: 1234)"
      },
      roles: {
        admin: "Administrador",
        teacher: "Profesor",
        student: "Estudiante",
        adminPanel: "Panel de administración",
        teacherPortal: "Portal del profesor",
        studentPortal: "Portal del estudiante"
      },
      language: {
        label: "Idioma",
        english: "Inglés",
        hindi: "Hindi",
        spanish: "Español"
      }
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    debug: false,
    detection: {
      order: ["localStorage", "navigator", "htmlTag", "path", "subdomain"],
      caches: ["localStorage"]
    },
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
