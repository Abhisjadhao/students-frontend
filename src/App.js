import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import AdminLayout from "./components/AdminLayout";
import CoursesPage from "./pages/CoursePage.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import MarksPage      from "./pages/MarksPage.jsx";
import DashboardPage     from "./pages/DashboardPage.jsx";
import StudentProfilePage from "./pages/StudentProfilePage.jsx";
import TeachersPage from "./pages/TeachersPage";
import TimetablePage from "./pages/TimetablePage";
import AnnouncementsPage from "./pages/AnnouncementsPage";
import AssignmentsPage from "./pages/AssignmentsPage";
import NotificationsPage from "./pages/NotificationsPage";
import MessagingPage from "./pages/MessagingPage";
import FeeManagementPage from "./pages/FeeManagementPage";
import LanguageSwitcher from "./components/LanguageSwitcher";

function AppContent() {
  const { t } = useTranslation();
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, toggleTheme, navBg, navText, bgSecondary } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      <nav style={{ 
        background: navBg, 
        color: navText, 
        padding: '10px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap', 
        gap: '12px', 
        alignItems: 'center',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '18px' }}>
          {!isAuthenticated() ? (
            <>
              <Link to="/" style={{ color: navText, marginRight: '20px', textDecoration: 'none' }}>{t('nav.login')}</Link>
              <Link to="/register" style={{ color: navText, marginRight: '20px', textDecoration: 'none' }}>{t('nav.register')}</Link>
            </>
          ) : (
            <>
              <Link to="/dashboard" style={{ color: navText, marginRight: '20px', textDecoration: 'none' }}>{t('nav.dashboard')}</Link>
              <Link to="/students" style={{ color: navText, marginRight: '20px', textDecoration: 'none' }}>{t('nav.students')}</Link>
              <Link to="/add-student" style={{ color: navText, textDecoration: 'none' }}>{t('nav.addStudent')}</Link>
            </>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          {isAuthenticated() && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '14px' }}>
                👤 {user?.name} <span style={{ color: '#90EE90', fontWeight: '600' }}>({t(`roles.${user?.role}`)})</span>
              </span>
              <button
                onClick={handleLogout}
                style={{
                  padding: '6px 12px',
                  borderRadius: '4px',
                  border: 'none',
                  background: '#dc2626',
                  color: 'white',
                  cursor: 'pointer',
                  fontSize: '12px',
                  fontWeight: '500'
                }}
              >
                Logout
              </button>
            </div>
          )}
          <button
            onClick={toggleTheme}
            style={{
              padding: '6px 12px',
              borderRadius: '4px',
              border: `1px solid ${navText}`,
              background: 'transparent',
              color: navText,
              cursor: 'pointer',
              fontSize: '16px',
              fontWeight: '500',
              transition: 'all 0.3s ease'
            }}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
          <LanguageSwitcher />
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/courses" element={
          <ProtectedRoute>
            <CoursesPage />
          </ProtectedRoute>
        } />
        <Route path="/teachers" element={
          <ProtectedRoute requiredRole={["admin", "teacher"]}>
            <AdminLayout>
              <TeachersPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/timetable" element={
          <ProtectedRoute>
            <AdminLayout>
              <TimetablePage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/announcements" element={
          <ProtectedRoute>
            <AdminLayout>
              <AnnouncementsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/assignments" element={
          <ProtectedRoute>
            <AdminLayout>
              <AssignmentsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/notifications" element={
          <ProtectedRoute>
            <AdminLayout>
              <NotificationsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/messaging" element={
          <ProtectedRoute>
            <AdminLayout>
              <MessagingPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/fee-management" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <FeeManagementPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute>
            <AdminLayout>
              <StudentProfilePage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/attendance" element={
          <ProtectedRoute requiredRole={["admin", "teacher"]}>
            <AdminLayout>
              <AttendancePage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/marks" element={
          <ProtectedRoute requiredRole={["admin", "teacher"]}>
            <AdminLayout>
              <MarksPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <AdminLayout>
              <DashboardPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/students" element={
          <ProtectedRoute requiredRole={["admin", "teacher"]}>
            <AdminLayout>
              <StudentList />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/add-student" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AddStudent />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="*" element={<h1>Page Not Found</h1>} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;