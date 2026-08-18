import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "AI Based Student Attendance System",
    department: "Computer Science",
    year: "2024",
    technology: "React, Python, OpenCV",
    abstract:
      "An intelligent attendance system that uses face recognition to identify students and automatically record attendance.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
  {
    id: 2,
    title: "Online Examination Management System",
    department: "Computer Science",
    year: "2023",
    technology: "React, Node.js, MySQL",
    abstract:
      "A web-based system for conducting online examinations, managing questions, and publishing results.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
  {
    id: 3,
    title: "Smart Library Management System",
    department: "Information Technology",
    year: "2024",
    technology: "React, Supabase",
    abstract:
      "A digital library management application for searching books, managing student records, and tracking borrowed books.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
  {
    id: 4,
    title: "IoT Based Smart Irrigation System",
    department: "Electronics",
    year: "2023",
    technology: "IoT, Arduino, Sensors",
    abstract:
      "A smart irrigation system that monitors soil moisture and automatically controls water supply to crops.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
  {
    id: 5,
    title: "College Placement Management System",
    department: "Computer Science",
    year: "2025",
    technology: "React, Supabase",
    abstract:
      "A centralized platform for students, placement officers, and companies to manage placement activities.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
  {
    id: 6,
    title: "Hospital Management System",
    department: "Information Technology",
    year: "2024",
    technology: "React, Database",
    abstract:
      "A hospital management application for handling patient information, appointments, doctors, and medical records.",
    guide: "Faculty Guide",
    students: "Student Team",
  },
];

function Repository() {
  const [searchText, setSearchText] = useState("");
  const [department, setDepartment] = useState("All");
  const [year, setYear] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const searchValue = searchText.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        project.title.toLowerCase().includes(searchValue) ||
        project.technology.toLowerCase().includes(searchValue);

      const matchesDepartment =
        department === "All" ||
        project.department === department;

      const matchesYear =
        year === "All" ||
        project.year === year;

      return (
        matchesSearch &&
        matchesDepartment &&
        matchesYear
      );
    });
  }, [searchText, department, year]);

  const exactDuplicate = projects.some(
    (project) =>
      searchText.trim() &&
      project.title.toLowerCase() ===
        searchText.trim().toLowerCase()
  );

  return (
    <div className="repository-page">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          Project Hub AI
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/repository">
            Repository
          </NavLink>
          <NavLink to="/login">
            Login
          </NavLink>
        </div>
      </nav>

      <main className="repository-container">
        <section className="repository-header">
          <p className="section-label">
            Academic Project Repository
          </p>

          <h1>
            Explore Previous Student Projects
          </h1>

          <p>
            Search previous projects by title,
            department, year, or technology and
            check whether a similar project already
            exists.
          </p>
        </section>

        <section className="search-panel">
          <input
            type="text"
            placeholder="Search project title or technology"
            value={searchText}
            onChange={(event) =>
              setSearchText(event.target.value)
            }
          />

          <select
            value={department}
            onChange={(event) =>
              setDepartment(event.target.value)
            }
          >
            <option value="All">
              All Departments
            </option>
            <option value="Computer Science">
              Computer Science
            </option>
            <option value="Information Technology">
              Information Technology
            </option>
            <option value="Electronics">
              Electronics
            </option>
          </select>

          <select
            value={year}
            onChange={(event) =>
              setYear(event.target.value)
            }
          >
            <option value="All">
              All Years
            </option>
            <option value="2025">
              2025
            </option>
            <option value="2024">
              2024
            </option>
            <option value="2023">
              2023
            </option>
          </select>
        </section>

        {searchText.trim() && (
          <div
            className={`duplicate-message ${
              exactDuplicate
                ? "duplicate-found"
                : "duplicate-clear"
            }`}
          >
            {exactDuplicate
              ? "A project with this exact title already exists."
              : "No exact duplicate project title was found."}
          </div>
        )}

        <div className="results-heading">
          <h2>Project Results</h2>

          <span>
            {filteredProjects.length} project
            {filteredProjects.length !== 1
              ? "s"
              : ""}{" "}
            found
          </span>
        </div>

        {filteredProjects.length > 0 ? (
          <section className="repository-grid">
            {filteredProjects.map((project) => (
              <article
                className="repository-card"
                key={project.id}
              >
                <div className="repository-card-top">
                  <span>
                    {project.department}
                  </span>

                  <span>{project.year}</span>
                </div>

                <h3>{project.title}</h3>

                <p>{project.abstract}</p>

                <div className="technology-box">
                  <strong>
                    Technologies Used
                  </strong>

                  <span>
                    {project.technology}
                  </span>
                </div>

                <button
                  type="button"
                  className="view-project-btn"
                  onClick={() =>
                    setSelectedProject(project)
                  }
                >
                  View Project Details
                </button>
              </article>
            ))}
          </section>
        ) : (
          <div className="empty-results">
            <h3>No projects found</h3>

            <p>
              Try changing your search text or
              filters.
            </p>
          </div>
        )}
      </main>

      {selectedProject && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            display: "grid",
            placeItems: "center",
            padding: "24px",
            background: "rgba(0,0,0,0.72)",
          }}
          onClick={() =>
            setSelectedProject(null)
          }
        >
          <div
            style={{
              width: "min(650px, 100%)",
              maxHeight: "85vh",
              overflowY: "auto",
              padding: "32px",
              borderRadius: "18px",
              background: "#1e293b",
              border:
                "1px solid rgba(255,255,255,0.15)",
              boxShadow:
                "0 25px 70px rgba(0,0,0,0.45)",
            }}
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <h2
              style={{
                marginBottom: "18px",
              }}
            >
              {selectedProject.title}
            </h2>

            <p
              style={{
                marginBottom: "14px",
                color: "#cbd5e1",
                lineHeight: "1.7",
              }}
            >
              {selectedProject.abstract}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedProject.department}
            </p>

            <p>
              <strong>Academic Year:</strong>{" "}
              {selectedProject.year}
            </p>

            <p>
              <strong>Technology:</strong>{" "}
              {selectedProject.technology}
            </p>

            <p>
              <strong>Project Guide:</strong>{" "}
              {selectedProject.guide}
            </p>

            <p>
              <strong>Students:</strong>{" "}
              {selectedProject.students}
            </p>

            <button
              type="button"
              onClick={() =>
                setSelectedProject(null)
              }
              style={{
                width: "100%",
                marginTop: "24px",
                padding: "13px",
                border: "none",
                borderRadius: "10px",
                background: "#38bdf8",
                color: "#ffffff",
                fontWeight: "700",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Repository;