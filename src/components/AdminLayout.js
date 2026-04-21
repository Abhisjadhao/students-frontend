import "./AdminLayout.css";
import Sidebar from "./Sidebar";

function AdminLayout({ children }) {
  return (
    <div className="admin-layout-root">

      {/* Sidebar */}
      <div className="admin-layout-sidebar">
        <Sidebar />
      </div>

      {/* Page Content */}
      <div className="admin-layout-content">
        {children}
      </div>

    </div>
  );
}

export default AdminLayout;