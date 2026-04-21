import "./Sidebar.css";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../contexts/AuthContext";

function Sidebar() {
  const { t } = useTranslation();
  const { isAdmin, isTeacher } = useAuth();

  return (
    <div className="sidebar-root">
      <h3>{t('nav.dashboard')}</h3>
      <Link to="/dashboard" className="sidebar-link">{t('nav.dashboard')}</Link>
      
      {/* Available to all authenticated users */}
      <Link to="/profile" className="sidebar-link">{t('nav.profile')}</Link>
      <Link to="/timetable" className="sidebar-link">{t('nav.timetable')}</Link>
      <Link to="/announcements" className="sidebar-link">{t('nav.announcements')}</Link>
      <Link to="/assignments" className="sidebar-link">{t('nav.assignments')}</Link>
      <Link to="/notifications" className="sidebar-link">{t('nav.notifications')}</Link>
      <Link to="/messaging" className="sidebar-link">{t('nav.messaging')}</Link>
      <Link to="/courses" className="sidebar-link">{t('nav.courses')}</Link>

      {/* Admin and Teacher only */}
      {(isAdmin() || isTeacher()) && (
        <>
          <Link to="/students" className="sidebar-link">{t('nav.students')}</Link>
          <Link to="/attendance" className="sidebar-link">{t('nav.attendance')}</Link>
          <Link to="/marks" className="sidebar-link">{t('nav.marks')}</Link>
          <Link to="/teachers" className="sidebar-link">{t('nav.teachers')}</Link>
        </>
      )}

      {/* Admin only */}
      {isAdmin() && (
        <>
          <Link to="/add-student" className="sidebar-link">{t('nav.addStudent')}</Link>
          <Link to="/fee-management" className="sidebar-link">{t('nav.feeManagement')}</Link>
        </>
      )}
    </div>
  );
}

export default Sidebar;