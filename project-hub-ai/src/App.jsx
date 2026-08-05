import { Routes, Route, Link } from "react-router-dom";
import Login from "./components/Login";
import Repository from "./components/Repository";
import "./App.css";

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Project Hub AI</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/repository">Repository</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>AI-Powered Academic Project Repository</h1>

        <p>
          Search previous college projects, avoid duplicate project titles,
          upload innovative projects, and get faculty approval through one
          intelligent platform.
        </p>

        <Link to="/repository">
          <button className="start-btn">Explore Projects</button>
        </Link>
      </section>

      <section className="features">
        <div className="card">
          <h3>🔍 Smart Search</h3>
          <p>
            Search previous academic projects and immediately identify whether
            a similar project already exists.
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
            Store approved projects, reports, technologies, departments and
            academic-year details in one place.
          </p>
        </div>

        <div className="card">
          <h3>✅ Admin Approval</h3>
          <p>
            Administrators can review, approve or reject submitted academic
            projects.
          </p>
        </div>

        <div className="card">
          <h3>📤 Project Upload</h3>
          <p>
            Students can upload project titles, abstracts, technologies and
            documentation.
          </p>
        </div>

        <div className="card">
          <h3>👥 User Management</h3>
          <p>
            Manage student, faculty and administrator accounts with role-based
            access.
          </p>
        </div>
      </section>

      <footer>
        © 2026 Project Hub AI | Academic Project Repository and Duplicate
        Detection System
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/repository" element={<Repository />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default App;