import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div>

      {/* ✅ Common Toolbar */}
      <Navbar />

      {/* ✅ Page Content */}
      <div style={{ marginTop: "20px" }}>
        {children}
      </div>

    </div>
  );
}

export default Layout;