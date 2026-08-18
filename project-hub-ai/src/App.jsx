import { Routes, Route, NavLink } from "react-router-dom";
import Repository from "./components/Repository";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import "./App.css";

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          Project Hub AI
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/repository">Repository</NavLink>
          <NavLink to="/login">Login</NavLink>
        </div>
      </nav>

      <main>
        <section className="hero">
          <h1>AI-Powered Academic Project Repository</h1>

          <p>
            Search previous college projects, avoid duplicate project titles,
            upload innovative projects, and get faculty approval through one
            intelligent platform.
          </p>

          <NavLink to="/repository">
            <button type="button" className="start-btn">
              Explore Projects
            </button>
          </NavLink>
        </section>

        <section className="features">
          <div className="card">
            <h3>🔍 Smart Search</h3>
            <p>
              Search previous academic projects and immediately identify
              whether a similar project already exists.
            </p>
          </div>

          <div className="card">
            <h3>🤖 Duplicate Detection</h3>
            <p>
              Compare new project titles with previous college projects before
              selecting a topic.
            </p>
          </div>

          <div className="card">
            <h3>📂 Central Repository</h3>
            <p>
              Store approved projects, reports, technologies, departments, and
              academic-year details in one place.
            </p>
          </div>

          <div className="card">
            <h3>✅ Admin Approval</h3>
            <p>
              Administrators can review, approve, or reject submitted academic
              projects.
            </p>
          </div>

          <div className="card">
            <h3>📤 Project Upload</h3>
            <p>
              Students can upload project titles, abstracts, technologies, and
              documentation.
            </p>
          </div>

          <div className="card">
            <h3>👥 User Management</h3>
            <p>
              Manage Student, Faculty, and Admin accounts with role-based
              access.
            </p>
          </div>
        </section>
      </main>

      <footer>
        © 2026 Project Hub AI | Academic Project Repository and Duplicate
        Detection System
      </footer>
    </div>
  );
}

function Dashboard({ role }) {
  const email = localStorage.getItem("userEmail");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#312e81)",
        color: "#ffffff",
      }}
    >
      <div
        style={{
          width: "min(600px, 100%)",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <h1>{role} Dashboard</h1>

        <p style={{ marginTop: "15px", color: "#cbd5e1" }}>
          Logged in as: {email || "Unknown user"}
        </p>

        <NavLink
          to="/repository"
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "13px 22px",
            borderRadius: "10px",
            background: "#38bdf8",
            color: "#ffffff",
            fontWeight: "700",
          }}
        >
          Open Repository
        </NavLink>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0f172a",
        color: "#ffffff",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>Page Not Found</h1>

        <NavLink
          to="/"
          style={{
            display: "inline-block",
            marginTop: "16px",
            color: "#38bdf8",
          }}
        >
          Return to Home
        </NavLink>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/repository" element={<Repository />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/student"
        element={<Dashboard role="Student" />}
      />

      <Route
        path="/faculty"
        element={<Dashboard role="Faculty" />}
      />

      <Route
        path="/admin"
        element={<Dashboard role="Admin" />}
      />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;