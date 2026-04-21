import { useNavigate } from "react-router-dom";
// import { useStudents } from "../contexts/StudentContext";
import "../styles.css";

const cardStyle = {
  width: "200px",
  padding: "20px",
  background: "#f2f2f2",
  borderRadius: "10px",
  boxShadow: "0 0 10px gray"
};

function Dashboard() {
  const navigate = useNavigate();
  // const { students } = useStudents();

  console.log("Dashboard component loaded");

  return (
    <div className="container">
      <h1>Student Dashboard</h1>
      <p>Welcome to Student Management System</p>

      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
          
          <div style={cardStyle}>
            <h3>Total Students</h3>
            <p>25</p> {/* {students.length} */}
          </div>

          <div style={cardStyle}>
            <h3>View All</h3>
            <button onClick={() => navigate("/students")}>View Students</button>
          </div>

          <div style={cardStyle}>
            <h3>Add New</h3>
            <button onClick={() => navigate("/add-student")}>Add Student</button>
          </div>

        </div>

        <div style={{ marginTop: "30px" }}>
          <button onClick={() => navigate("/")} style={{ padding: "10px 20px", fontSize: "16px" }}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;