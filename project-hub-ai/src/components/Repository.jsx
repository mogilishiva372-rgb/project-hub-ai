import { Routes, Route, NavLink } from "react-router-dom";
import Repository from "./components/Repository";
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
            <p>Search previous academic projects and find similar topics.</p>
          </div>

          <div className="card">
            <h3>🤖 Duplicate Detection</h3>
            <p>Check whether a similar project has already been completed.</p>
          </div>

          <div className="card">
            <h3>📂 Central Repository</h3>
            <p>Store approved academic projects and their complete details.</p>
          </div>
        </section>
      </main>

      <footer>© 2026 Project Hub AI</footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/repository" element={<Repository />} />
    </Routes>
  );
}

export default App;