import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

export default function FacultyDashboard({ userEmail, handleLogout }) {
  const [projects, setProjects] = useState([]);
  const [feedback, setFeedback] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [facultyName, setFacultyName] = useState("");
  const [facultyId, setFacultyId] = useState("");

  useEffect(() => {
    loadFaculty();
    loadProjects();
  }, []);

  async function loadFaculty() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    setFacultyName(user.user_metadata?.full_name || "Faculty");
    setFacultyId(user.user_metadata?.id_number || "");
  }

  async function loadProjects() {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Project loading error:", error);
      return;
    }

    setProjects(data || []);
  }

  async function submitFeedback(e) {
    e.preventDefault();
    setMessage("");

    if (!selectedProject) {
      setMessage("Please select a project.");
      return;
    }

    if (!feedback.trim()) {
      setMessage("Please enter your feedback.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.from("feedback").insert([
      {
        project_id: Number(selectedProject),
        faculty_id: facultyId,
        faculty_name: facultyName,
        feedback: feedback.trim(),
        status: "New",
      },
    ]);

    if (error) {
      console.error("Feedback error:", error);
      setMessage("Failed to submit feedback.");
      setLoading(false);
      return;
    }

    setFeedback("");
    setSelectedProject("");
    setMessage("Feedback submitted successfully! ✅");
    setLoading(false);
  }

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.title}>Project Hub AI</h1>
          <p style={styles.college}>
            TKR College of Engineering & Technology
          </p>
        </div>

        <div style={styles.userBox}>
          <strong>{facultyName || "Faculty"}</strong>
          <span>{facultyId}</span>
          <span>{userEmail}</span>
        </div>
      </header>

      {/* MAIN */}
      <main style={styles.container}>
        <section style={styles.welcome}>
          <h2>Faculty Dashboard 👨‍🏫</h2>
          <p>
            Welcome, {facultyName || "Faculty"}. Review projects
            and provide your feedback.
          </p>
        </section>

        {/* FEEDBACK SECTION */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>📝 Project Feedback</h2>

          <p style={styles.description}>
            Select a project and enter your feedback below.
          </p>

          <form onSubmit={submitFeedback}>
            <label style={styles.label}>
              Select Project
            </label>

            <select
              value={selectedProject}
              onChange={(e) =>
                setSelectedProject(e.target.value)
              }
              style={styles.input}
            >
              <option value="">
                -- Select a Project --
              </option>

              {projects.map((project) => (
                <option
                  key={project.id}
                  value={project.id}
                >
                  {project.title}
                </option>
              ))}
            </select>

            <label style={styles.label}>
              Faculty Feedback
            </label>

            <textarea
              value={feedback}
              onChange={(e) =>
                setFeedback(e.target.value)
              }
              placeholder="Enter your feedback about this project..."
              rows={7}
              style={styles.textarea}
            />

            <button
              type="submit"
              disabled={loading}
              style={styles.button}
            >
              {loading
                ? "Submitting..."
                : "Submit Feedback"}
            </button>

            {message && (
              <div style={styles.message}>
                {message}
              </div>
            )}
          </form>
        </section>

        {/* PROJECTS */}
        <section style={styles.card}>
          <h2 style={styles.cardTitle}>
            📂 Available Projects
          </h2>

          {projects.length === 0 ? (
            <p style={styles.description}>
              No projects available yet.
            </p>
          ) : (
            projects.map((project) => (
              <div
                key={project.id}
                style={styles.projectCard}
              >
                <h3>{project.title}</h3>

                <p>
                  <strong>Department:</strong>{" "}
                  {project.department || "N/A"}
                </p>

                <p>
                  <strong>Academic Year:</strong>{" "}
                  {project.academic_year || "N/A"}
                </p>

                <p>
                  <strong>Technology:</strong>{" "}
                  {project.technology || "N/A"}
                </p>

                <p>
                  <strong>Students:</strong>{" "}
                  {project.student_names || "N/A"}
                </p>

                <p>
                  <strong>Guide:</strong>{" "}
                  {project.guide_name || "N/A"}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  {project.status || "Pending"}
                </p>
              </div>
            ))
          )}
        </section>

        {/* LOGOUT */}
        <button
          type="button"
          onClick={handleLogout}
          style={styles.logout}
        >
          Logout
        </button>
      </main>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #0f172a, #1e293b, #312e81)",
    color: "#ffffff",
    fontFamily: "Arial, sans-serif",
  },

  header: {
    padding: "20px 40px",
    background: "rgba(15, 23, 42, 0.95)",
    borderBottom:
      "1px solid rgba(255,255,255,0.12)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
  },

  title: {
    margin: 0,
    fontSize: "28px",
  },

  college: {
    margin: "5px 0 0",
    color: "#38bdf8",
    fontSize: "14px",
  },

  userBox: {
    display: "flex",
    flexDirection: "column",
    textAlign: "right",
    gap: "4px",
    color: "#cbd5e1",
    fontSize: "13px",
  },

  container: {
    width: "min(1100px, 92%)",
    margin: "30px auto",
  },

  welcome: {
    background: "rgba(255,255,255,0.08)",
    padding: "25px",
    borderRadius: "16px",
    marginBottom: "25px",
    border:
      "1px solid rgba(255,255,255,0.12)",
  },

  card: {
    background: "#ffffff",
    color: "#0f172a",
    padding: "28px",
    borderRadius: "16px",
    marginBottom: "25px",
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.2)",
  },

  cardTitle: {
    marginTop: 0,
    marginBottom: "8px",
  },

  description: {
    color: "#64748b",
  },

  label: {
    display: "block",
    marginTop: "20px",
    marginBottom: "8px",
    fontWeight: "700",
  },

  input: {
    width: "100%",
    padding: "13px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    boxSizing: "border-box",
  },

  textarea: {
    width: "100%",
    padding: "13px",
    borderRadius: "8px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    boxSizing: "border-box",
    resize: "vertical",
  },

  button: {
    marginTop: "20px",
    padding: "13px 25px",
    border: "none",
    borderRadius: "8px",
    background: "#2563eb",
    color: "#ffffff",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
  },

  message: {
    marginTop: "15px",
    fontWeight: "700",
  },

  projectCard: {
    padding: "18px",
    marginTop: "15px",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    background: "#f8fafc",
  },

  logout: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    background: "#ef4444",
    color: "#ffffff",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
    marginBottom: "30px",
  },
};