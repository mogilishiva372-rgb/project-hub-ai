import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { supabase } from "../supabaseClient";
import tkrLogo from "../assets/tkr-logo.png";

function AdminPanel({ userEmail, handleLogout }) {
  const [activeTab, setActiveTab] = useState("upload");

  /* =========================================
     UPLOAD PROJECT
  ========================================= */

  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [department, setDepartment] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [technology, setTechnology] = useState("");
  const [studentNames, setStudentNames] = useState("");
  const [guideName, setGuideName] = useState("");
  const [projectFile, setProjectFile] = useState(null);

  const [uploadMessage, setUploadMessage] = useState("");
  const [uploadLoading, setUploadLoading] = useState(false);

  /* =========================================
     STUDENT ROLL NUMBER
  ========================================= */

  const [newRollNumber, setNewRollNumber] = useState("");
  const [studentName, setStudentName] = useState("");
  const [rollMessage, setRollMessage] = useState("");
  const [rollLoading, setRollLoading] = useState(false);

  /* =========================================
     FACULTY ID
  ========================================= */

  const [facultyId, setFacultyId] = useState("");
  const [facultyName, setFacultyName] = useState("");
  const [facultyMessage, setFacultyMessage] = useState("");
  const [facultyLoading, setFacultyLoading] = useState(false);

  /* =========================================
     PROJECT APPROVAL
  ========================================= */

  const [projects, setProjects] = useState([]);
  const [projectsLoading, setProjectsLoading] = useState(false);
  const [approvalMessage, setApprovalMessage] = useState("");

  /* =========================================
     DASHBOARD STATISTICS
  ========================================= */

  const totalProjects = projects.length;

  const approvedProjects = projects.filter(
    (project) => project.status === "Approved"
  ).length;

  const pendingProjects = projects.filter(
    (project) =>
      !project.status || project.status === "Pending"
  ).length;

  const rejectedProjects = projects.filter(
    (project) => project.status === "Rejected"
  ).length;

  /* =========================================
     LOAD PROJECTS
  ========================================= */

  const loadProjects = async () => {
    try {
      setProjectsLoading(true);

      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        throw error;
      }

      setProjects(data || []);
    } catch (error) {
      console.error("Project loading error:", error);

      setApprovalMessage(
        "Unable to load project information."
      );
    } finally {
      setProjectsLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  /* =========================================
     UPLOAD PROJECT
  ========================================= */

  const handleProjectUpload = async (event) => {
    event.preventDefault();

    setUploadMessage("");

    if (
      !title.trim() ||
      !abstract.trim() ||
      !department.trim() ||
      !academicYear.trim() ||
      !technology.trim() ||
      !studentNames.trim() ||
      !guideName.trim() ||
      !projectFile
    ) {
      setUploadMessage(
        "Please complete all project fields."
      );
      return;
    }

    try {
      setUploadLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(
          "Admin login is required."
        );
      }

      if (user.user_metadata?.role !== "Admin") {
        throw new Error(
          "Only Admin users can upload projects."
        );
      }

      const cleanFileName = projectFile.name
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9._-]/g, "");

      const filePath = `${
        user.id
      }/${Date.now()}-${cleanFileName}`;

      const { error: uploadError } =
        await supabase.storage
          .from("project-files")
          .upload(filePath, projectFile, {
            upsert: false,
          });

      if (uploadError) {
        throw new Error(uploadError.message);
      }

      const { error: insertError } =
        await supabase
          .from("projects")
          .insert([
            {
              title: title.trim(),
              abstract: abstract.trim(),
              department: department.trim(),
              academic_year:
                academicYear.trim(),
              technology: technology.trim(),
              student_names:
                studentNames.trim(),
              guide_name: guideName.trim(),
              file_path: filePath,
              created_by: user.email,
              status: "Pending",
            },
          ]);

      if (insertError) {
        await supabase.storage
          .from("project-files")
          .remove([filePath]);

        throw new Error(insertError.message);
      }

      setUploadMessage(
        "Project uploaded successfully and marked as Pending."
      );

      setTitle("");
      setAbstract("");
      setDepartment("");
      setAcademicYear("");
      setTechnology("");
      setStudentNames("");
      setGuideName("");
      setProjectFile(null);

      const fileInput =
        document.getElementById(
          "admin-project-file"
        );

      if (fileInput) {
        fileInput.value = "";
      }

      await loadProjects();
    } catch (error) {
      console.error("Upload error:", error);

      setUploadMessage(
        error.message ||
          "Unable to upload project."
      );
    } finally {
      setUploadLoading(false);
    }
  };

  /* =========================================
     ADD STUDENT ROLL NUMBER
  ========================================= */

  const handleAddRollNumber = async (event) => {
    event.preventDefault();

    setRollMessage("");

    const normalizedRoll = newRollNumber
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");

    if (!normalizedRoll) {
      setRollMessage(
        "Please enter a student roll number."
      );
      return;
    }

    try {
      setRollLoading(true);

      const { error } = await supabase
        .from("valid_students")
        .insert([
          {
            roll_number: normalizedRoll,
            student_name:
              studentName.trim() || null,
            is_registered: false,
            registered_email: null,
          },
        ]);

      if (error) {
        if (error.code === "23505") {
          setRollMessage(
            "This student roll number already exists."
          );
          return;
        }

        throw error;
      }

      setRollMessage(
        `Student roll number ${normalizedRoll} added successfully.`
      );

      setNewRollNumber("");
      setStudentName("");
    } catch (error) {
      console.error(
        "Roll number error:",
        error
      );

      setRollMessage(
        "Unable to add student roll number."
      );
    } finally {
      setRollLoading(false);
    }
  };

  /* =========================================
     ADD FACULTY ID
  ========================================= */

  const handleAddFacultyId = async (event) => {
    event.preventDefault();

    setFacultyMessage("");

    const normalizedFacultyId = facultyId
      .trim()
      .toUpperCase()
      .replace(/\s+/g, "");

    if (!normalizedFacultyId) {
      setFacultyMessage(
        "Please enter a Faculty ID."
      );
      return;
    }

    try {
      setFacultyLoading(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error(
          "Admin login is required."
        );
      }

      if (user.user_metadata?.role !== "Admin") {
        throw new Error(
          "Only Admin can add Faculty IDs."
        );
      }

      const { error } = await supabase
        .from("valid_faculty")
        .insert([
          {
            faculty_id: normalizedFacultyId,
            faculty_name:
              facultyName.trim() || null,
            is_registered: false,
            registered_email: null,
          },
        ]);

      if (error) {
        if (error.code === "23505") {
          setFacultyMessage(
            "This Faculty ID already exists."
          );
          return;
        }

        throw error;
      }

      setFacultyMessage(
        `Faculty ID ${normalizedFacultyId} added successfully.`
      );

      setFacultyId("");
      setFacultyName("");
    } catch (error) {
      console.error(
        "Faculty ID error:",
        error
      );

      setFacultyMessage(
        error.message ||
          "Unable to add Faculty ID."
      );
    } finally {
      setFacultyLoading(false);
    }
  };

  /* =========================================
     PROJECT APPROVAL
  ========================================= */

  const updateProjectStatus = async (
    projectId,
    newStatus
  ) => {
    try {
      setApprovalMessage("");

      const { error } = await supabase
        .from("projects")
        .update({
          status: newStatus,
        })
        .eq("id", projectId);

      if (error) {
        throw error;
      }

      setProjects((currentProjects) =>
        currentProjects.map((project) =>
          project.id === projectId
            ? {
                ...project,
                status: newStatus,
              }
            : project
        )
      );

      setApprovalMessage(
        `Project status changed to ${newStatus}.`
      );
    } catch (error) {
      console.error(
        "Approval error:",
        error
      );

      setApprovalMessage(
        "Unable to update project status."
      );
    }
  };

  return (
    <div style={styles.page}>
      {/* =====================================
          HEADER
      ===================================== */}

      <header style={styles.header}>
        <div style={styles.brand}>
          <img
            src={tkrLogo}
            alt="TKR College Logo"
            style={styles.logo}
          />

          <div>
            <h2 style={styles.collegeName}>
              TKR College of Engineering &
              Technology
            </h2>

            <p style={styles.projectName}>
              Project Hub AI — Admin Control Panel
            </p>
          </div>
        </div>

        <div style={styles.headerActions}>
          <div style={styles.adminInfo}>
            <span style={styles.adminBadge}>
              ADMIN
            </span>

            <span style={styles.email}>
              {userEmail}
            </span>
          </div>

          <NavLink
            to="/"
            style={styles.homeButton}
          >
            Home
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            style={styles.logoutButton}
          >
            Logout
          </button>
        </div>
      </header>

      <main style={styles.container}>
        {/* =====================================
            PAGE TITLE
        ===================================== */}

        <div style={styles.titleSection}>
          <h1 style={styles.pageTitle}>
            Admin Dashboard
          </h1>

          <p style={styles.subtitle}>
            Manage academic projects, student
            roll numbers, faculty IDs and project
            approvals from one control panel.
          </p>
        </div>

        {/* =====================================
            STATISTICS
        ===================================== */}

        <section style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              📁
            </span>

            <div>
              <p style={styles.statLabel}>
                Total Projects
              </p>

              <h2 style={styles.statNumber}>
                {totalProjects}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              ✅
            </span>

            <div>
              <p style={styles.statLabel}>
                Approved
              </p>

              <h2 style={styles.statNumber}>
                {approvedProjects}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              ⏳
            </span>

            <div>
              <p style={styles.statLabel}>
                Pending
              </p>

              <h2 style={styles.statNumber}>
                {pendingProjects}
              </h2>
            </div>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>
              ❌
            </span>

            <div>
              <p style={styles.statLabel}>
                Rejected
              </p>

              <h2 style={styles.statNumber}>
                {rejectedProjects}
              </h2>
            </div>
          </div>
        </section>

        {/* =====================================
            ADMIN PANEL
        ===================================== */}

        <section style={styles.panel}>
          {/* PROFESSIONAL TABS */}

          <div style={styles.tabs}>
            {/* UPLOAD */}

            <button
              type="button"
              onClick={() =>
                setActiveTab("upload")
              }
              style={{
                ...styles.tab,
                ...(activeTab === "upload"
                  ? styles.activeTab
                  : {}),
              }}
            >
              <span style={styles.tabIcon}>
                📤
              </span>

              <span>
                <strong>
                  Upload Project
                </strong>

                <small
                  style={styles.tabDescription}
                >
                  Add project files
                </small>
              </span>
            </button>

            {/* STUDENT */}

            <button
              type="button"
              onClick={() =>
                setActiveTab("roll")
              }
              style={{
                ...styles.tab,
                ...(activeTab === "roll"
                  ? styles.activeTab
                  : {}),
              }}
            >
              <span style={styles.tabIcon}>
                🎓
              </span>

              <span>
                <strong>
                  Student Roll No.
                </strong>

                <small
                  style={styles.tabDescription}
                >
                  Authorize students
                </small>
              </span>
            </button>

            {/* FACULTY */}

            <button
              type="button"
              onClick={() =>
                setActiveTab("faculty")
              }
              style={{
                ...styles.tab,
                ...(activeTab === "faculty"
                  ? styles.activeTab
                  : {}),
              }}
            >
              <span style={styles.tabIcon}>
                👨‍🏫
              </span>

              <span>
                <strong>
                  Faculty ID
                </strong>

                <small
                  style={styles.tabDescription}
                >
                  Authorize faculty
                </small>
              </span>
            </button>

            {/* APPROVAL */}

            <button
              type="button"
              onClick={() => {
                setActiveTab("approval");
                loadProjects();
              }}
              style={{
                ...styles.tab,
                ...(activeTab === "approval"
                  ? styles.activeTab
                  : {}),
              }}
            >
              <span style={styles.tabIcon}>
                ✅
              </span>

              <span>
                <strong>
                  Project Approval
                </strong>

                <small
                  style={styles.tabDescription}
                >
                  Review submissions
                </small>
              </span>
            </button>
          </div>

          {/* =================================
              UPLOAD PROJECT TAB
          ================================= */}

          {activeTab === "upload" && (
            <div style={styles.tabContent}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>
                    Upload New Project
                  </h2>

                  <p style={styles.sectionText}>
                    Enter complete academic
                    project information and
                    upload project documentation.
                  </p>
                </div>

                <span style={styles.sectionBadge}>
                  ADMIN ONLY
                </span>
              </div>

              <form
                onSubmit={handleProjectUpload}
              >
                <div style={styles.formGrid}>
                  <div style={styles.fullWidth}>
                    <label style={styles.label}>
                      Project Title
                    </label>

                    <input
                      type="text"
                      value={title}
                      onChange={(event) =>
                        setTitle(
                          event.target.value
                        )
                      }
                      placeholder="Enter project title"
                      style={styles.input}
                    />
                  </div>

                  <div>
                    <label style={styles.label}>
                      Department
                    </label>

                    <input
                      type="text"
                      value={department}
                      onChange={(event) =>
                        setDepartment(
                          event.target.value
                        )
                      }
                      placeholder="Computer Science"
                      style={styles.input}
                    />
                  </div>

                  <div>
                    <label style={styles.label}>
                      Academic Year
                    </label>

                    <input
                      type="text"
                      value={academicYear}
                      onChange={(event) =>
                        setAcademicYear(
                          event.target.value
                        )
                      }
                      placeholder="2025-2026"
                      style={styles.input}
                    />
                  </div>

                  <div>
                    <label style={styles.label}>
                      Technology
                    </label>

                    <input
                      type="text"
                      value={technology}
                      onChange={(event) =>
                        setTechnology(
                          event.target.value
                        )
                      }
                      placeholder="React, Supabase"
                      style={styles.input}
                    />
                  </div>

                  <div>
                    <label style={styles.label}>
                      Guide Name
                    </label>

                    <input
                      type="text"
                      value={guideName}
                      onChange={(event) =>
                        setGuideName(
                          event.target.value
                        )
                      }
                      placeholder="Faculty guide"
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.fullWidth}>
                    <label style={styles.label}>
                      Student Names
                    </label>

                    <input
                      type="text"
                      value={studentNames}
                      onChange={(event) =>
                        setStudentNames(
                          event.target.value
                        )
                      }
                      placeholder="Enter student names"
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.fullWidth}>
                    <label style={styles.label}>
                      Project Abstract
                    </label>

                    <textarea
                      value={abstract}
                      onChange={(event) =>
                        setAbstract(
                          event.target.value
                        )
                      }
                      placeholder="Enter project abstract..."
                      rows="6"
                      style={{
                        ...styles.input,
                        resize: "vertical",
                      }}
                    />
                  </div>

                  <div style={styles.fullWidth}>
                    <label style={styles.label}>
                      Project File
                    </label>

                    <div
                      style={styles.fileUploadBox}
                    >
                      <div style={styles.fileIcon}>
                        📎
                      </div>

                      <div>
                        <strong>
                          Select project
                          documentation
                        </strong>

                        <p style={styles.fileHelp}>
                          PDF, DOC, DOCX or ZIP
                        </p>
                      </div>

                      <input
                        id="admin-project-file"
                        type="file"
                        accept=".pdf,.doc,.docx,.zip"
                        onChange={(event) =>
                          setProjectFile(
                            event.target
                              .files?.[0] ||
                              null
                          )
                        }
                        style={styles.fileInput}
                      />
                    </div>

                    {projectFile && (
                      <p
                        style={
                          styles.selectedFile
                        }
                      >
                        Selected:{" "}
                        {projectFile.name}
                      </p>
                    )}
                  </div>
                </div>

                {uploadMessage && (
                  <div style={styles.message}>
                    {uploadMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={uploadLoading}
                  style={styles.primaryButton}
                >
                  {uploadLoading
                    ? "Uploading..."
                    : "📤 Upload Project"}
                </button>
              </form>
            </div>
          )}

          {/* =================================
              STUDENT ROLL NUMBER TAB
          ================================= */}

          {activeTab === "roll" && (
            <div style={styles.tabContent}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>
                    Add Student Roll Number
                  </h2>

                  <p style={styles.sectionText}>
                    Only approved student roll
                    numbers can create Student
                    accounts.
                  </p>
                </div>

                <span style={styles.sectionBadge}>
                  STUDENT ACCESS
                </span>
              </div>

              <div style={styles.accessCard}>
                <div style={styles.accessIcon}>
                  🎓
                </div>

                <form
                  onSubmit={handleAddRollNumber}
                >
                  <label style={styles.label}>
                    Student Roll Number
                  </label>

                  <input
                    type="text"
                    value={newRollNumber}
                    onChange={(event) =>
                      setNewRollNumber(
                        event.target.value
                      )
                    }
                    placeholder="Example: 24248-CS-000"
                    style={styles.input}
                  />

                  <label style={styles.label}>
                    Student Name
                  </label>

                  <input
                    type="text"
                    value={studentName}
                    onChange={(event) =>
                      setStudentName(
                        event.target.value
                      )
                    }
                    placeholder="Student name (optional)"
                    style={styles.input}
                  />

                  {rollMessage && (
                    <div style={styles.message}>
                      {rollMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={rollLoading}
                    style={styles.primaryButton}
                  >
                    {rollLoading
                      ? "Adding..."
                      : "➕ Add Student Roll Number"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* =================================
              FACULTY ID TAB
          ================================= */}

          {activeTab === "faculty" && (
            <div style={styles.tabContent}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>
                    Add Faculty ID
                  </h2>

                  <p style={styles.sectionText}>
                    Add approved Faculty IDs.
                    Only Faculty members with an
                    approved ID can create a
                    Faculty account.
                  </p>
                </div>

                <span style={styles.facultyBadge}>
                  FACULTY ACCESS
                </span>
              </div>

              <div style={styles.accessCard}>
                <div style={styles.accessIcon}>
                  👨‍🏫
                </div>

                <form
                  onSubmit={handleAddFacultyId}
                >
                  <label style={styles.label}>
                    Faculty ID
                  </label>

                  <input
                    type="text"
                    value={facultyId}
                    onChange={(event) =>
                      setFacultyId(
                        event.target.value
                      )
                    }
                    placeholder="Enter Faculty ID"
                    style={styles.input}
                  />

                  <label style={styles.label}>
                    Faculty Name
                  </label>

                  <input
                    type="text"
                    value={facultyName}
                    onChange={(event) =>
                      setFacultyName(
                        event.target.value
                      )
                    }
                    placeholder="Faculty name (optional)"
                    style={styles.input}
                  />

                  <div style={styles.infoBox}>
                    <strong>
                      Faculty Registration Security
                    </strong>

                    <p style={styles.infoText}>
                      Faculty registration will
                      check this approved Faculty
                      ID list before allowing an
                      account to be created.
                    </p>
                  </div>

                  {facultyMessage && (
                    <div style={styles.message}>
                      {facultyMessage}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={facultyLoading}
                    style={styles.primaryButton}
                  >
                    {facultyLoading
                      ? "Adding Faculty ID..."
                      : "👨‍🏫 Add Faculty ID"}
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* =================================
              PROJECT APPROVAL TAB
          ================================= */}

          {activeTab === "approval" && (
            <div style={styles.tabContent}>
              <div style={styles.sectionHeader}>
                <div>
                  <h2 style={styles.sectionTitle}>
                    Project Approval
                  </h2>

                  <p style={styles.sectionText}>
                    Review submitted projects
                    and update their approval
                    status.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={loadProjects}
                  style={styles.refreshButton}
                >
                  ↻ Refresh
                </button>
              </div>

              {approvalMessage && (
                <div style={styles.message}>
                  {approvalMessage}
                </div>
              )}

              {projectsLoading ? (
                <div style={styles.emptyState}>
                  Loading projects...
                </div>
              ) : projects.length === 0 ? (
                <div style={styles.emptyState}>
                  No projects found.
                </div>
              ) : (
                <div style={styles.projectList}>
                  {projects.map((project) => {
                    const status =
                      project.status ||
                      "Pending";

                    return (
                      <div
                        key={project.id}
                        style={
                          styles.projectCard
                        }
                      >
                        <div
                          style={
                            styles.projectTop
                          }
                        >
                          <div>
                            <h3
                              style={
                                styles.projectTitle
                              }
                            >
                              {project.title}
                            </h3>

                            <p
                              style={
                                styles.projectMeta
                              }
                            >
                              {
                                project.department
                              }{" "}
                              •{" "}
                              {
                                project.academic_year
                              }
                            </p>
                          </div>

                          <span
                            style={{
                              ...styles.statusBadge,

                              ...(status ===
                              "Approved"
                                ? styles.approvedStatus
                                : status ===
                                    "Rejected"
                                  ? styles.rejectedStatus
                                  : styles.pendingStatus),
                            }}
                          >
                            {status}
                          </span>
                        </div>

                        <div
                          style={
                            styles.projectDetails
                          }
                        >
                          <p>
                            <strong>
                              Students:
                            </strong>{" "}
                            {
                              project.student_names
                            }
                          </p>

                          <p>
                            <strong>
                              Guide:
                            </strong>{" "}
                            {
                              project.guide_name
                            }
                          </p>

                          <p>
                            <strong>
                              Technology:
                            </strong>{" "}
                            {
                              project.technology
                            }
                          </p>

                          <p>
                            <strong>
                              Uploaded by:
                            </strong>{" "}
                            {
                              project.created_by
                            }
                          </p>
                        </div>

                        <div
                          style={
                            styles.approvalActions
                          }
                        >
                          <button
                            type="button"
                            onClick={() =>
                              updateProjectStatus(
                                project.id,
                                "Approved"
                              )
                            }
                            style={
                              styles.approveButton
                            }
                          >
                            ✓ Approve
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateProjectStatus(
                                project.id,
                                "Pending"
                              )
                            }
                            style={
                              styles.pendingButton
                            }
                          >
                            ⏳ Pending
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              updateProjectStatus(
                                project.id,
                                "Rejected"
                              )
                            }
                            style={
                              styles.rejectButton
                            }
                          >
                            ✕ Reject
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

/* =========================================
   PROFESSIONAL STYLES
========================================= */

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#07111f,#0f172a,#172554)",
    color: "#f8fafc",
  },

  header: {
    minHeight: "82px",
    padding: "14px 32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
    background:
      "rgba(15,23,42,0.96)",
    borderBottom:
      "1px solid rgba(148,163,184,0.18)",
  },

  brand: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  logo: {
    width: "58px",
    height: "58px",
    objectFit: "contain",
    background: "#ffffff",
    padding: "5px",
    borderRadius: "12px",
  },

  collegeName: {
    margin: 0,
    fontSize: "18px",
  },

  projectName: {
    margin: "4px 0 0",
    color: "#94a3b8",
    fontSize: "13px",
  },

  headerActions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexWrap: "wrap",
  },

  adminInfo: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    marginRight: "8px",
  },

  adminBadge: {
    fontSize: "10px",
    fontWeight: "800",
    color: "#38bdf8",
  },

  email: {
    fontSize: "12px",
    color: "#cbd5e1",
  },

  homeButton: {
    padding: "10px 16px",
    borderRadius: "9px",
    background: "#334155",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: "600",
  },

  logoutButton: {
    padding: "10px 16px",
    border: "none",
    borderRadius: "9px",
    background: "#dc2626",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "38px 22px 60px",
  },

  titleSection: {
    marginBottom: "25px",
  },

  pageTitle: {
    margin: 0,
    fontSize: "32px",
  },

  subtitle: {
    color: "#94a3b8",
    marginTop: "7px",
  },

  statsGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(200px,1fr))",
    gap: "16px",
    marginBottom: "24px",
  },

  statCard: {
    padding: "22px",
    borderRadius: "16px",
    background:
      "rgba(30,41,59,0.85)",
    border:
      "1px solid rgba(148,163,184,0.14)",
    display: "flex",
    gap: "16px",
    alignItems: "center",
  },

  statIcon: {
    fontSize: "30px",
  },

  statLabel: {
    margin: 0,
    color: "#94a3b8",
    fontSize: "13px",
  },

  statNumber: {
    margin: "5px 0 0",
    fontSize: "28px",
  },

  panel: {
    borderRadius: "20px",
    overflow: "hidden",
    background:
      "rgba(15,23,42,0.88)",
    border:
      "1px solid rgba(148,163,184,0.16)",
    boxShadow:
      "0 25px 60px rgba(0,0,0,0.28)",
  },

  tabs: {
    display: "grid",

    // Four professional tabs.
    // Automatically wraps on smaller screens.
    gridTemplateColumns:
      "repeat(auto-fit,minmax(190px,1fr))",

    background: "#0b1220",

    borderBottom:
      "1px solid rgba(148,163,184,0.15)",
  },

  tab: {
    minHeight: "82px",
    padding: "18px 14px",
    border: "none",
    borderRight:
      "1px solid rgba(148,163,184,0.12)",
    background: "transparent",
    color: "#94a3b8",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "11px",
    fontSize: "14px",
  },

  activeTab: {
    background:
      "rgba(14,165,233,0.14)",
    color: "#ffffff",
    boxShadow:
      "inset 0 -3px 0 #38bdf8",
  },

  tabIcon: {
    fontSize: "22px",
  },

  tabDescription: {
    display: "block",
    marginTop: "4px",
    fontWeight: "400",
    color: "#64748b",
  },

  tabContent: {
    padding: "30px",
  },

  sectionHeader: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    alignItems: "flex-start",
    marginBottom: "26px",
    flexWrap: "wrap",
  },

  sectionTitle: {
    margin: 0,
    fontSize: "23px",
  },

  sectionText: {
    margin: "7px 0 0",
    color: "#94a3b8",
    lineHeight: "1.6",
  },

  sectionBadge: {
    padding: "7px 11px",
    borderRadius: "20px",
    background:
      "rgba(56,189,248,0.12)",
    color: "#38bdf8",
    fontSize: "10px",
    fontWeight: "800",
  },

  facultyBadge: {
    padding: "7px 11px",
    borderRadius: "20px",
    background:
      "rgba(168,85,247,0.12)",
    color: "#c084fc",
    fontSize: "10px",
    fontWeight: "800",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(260px,1fr))",
    gap: "18px",
  },

  fullWidth: {
    gridColumn: "1 / -1",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    color: "#cbd5e1",
    fontSize: "13px",
    fontWeight: "600",
  },

  input: {
    width: "100%",
    padding: "13px 14px",
    boxSizing: "border-box",
    borderRadius: "9px",
    border: "1px solid #334155",
    background: "#0f172a",
    color: "#ffffff",
    outline: "none",
    fontSize: "14px",
    marginBottom: "16px",
  },

  fileUploadBox: {
    position: "relative",
    padding: "22px",
    border:
      "1px dashed #475569",
    borderRadius: "12px",
    background: "#0b1220",
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },

  fileIcon: {
    fontSize: "30px",
  },

  fileHelp: {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "12px",
  },

  fileInput: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    opacity: 0,
    cursor: "pointer",
  },

  selectedFile: {
    marginTop: "9px",
    color: "#86efac",
    fontSize: "13px",
  },

  primaryButton: {
    marginTop: "18px",
    padding: "13px 22px",
    border: "none",
    borderRadius: "9px",
    background:
      "linear-gradient(135deg,#0284c7,#2563eb)",
    color: "#ffffff",
    fontWeight: "700",
    fontSize: "14px",
    cursor: "pointer",
  },

  message: {
    marginTop: "18px",
    padding: "12px 14px",
    borderRadius: "9px",
    background:
      "rgba(56,189,248,0.1)",
    color: "#bae6fd",
    lineHeight: "1.5",
  },

  accessCard: {
    maxWidth: "620px",
    padding: "28px",
    borderRadius: "16px",
    background:
      "rgba(30,41,59,0.65)",
    border:
      "1px solid rgba(148,163,184,0.13)",
  },

  accessIcon: {
    width: "58px",
    height: "58px",
    display: "grid",
    placeItems: "center",
    borderRadius: "14px",
    marginBottom: "22px",
    fontSize: "28px",
    background:
      "rgba(56,189,248,0.12)",
    border:
      "1px solid rgba(56,189,248,0.2)",
  },

  infoBox: {
    marginTop: "4px",
    padding: "15px",
    borderRadius: "10px",
    background:
      "rgba(168,85,247,0.08)",
    border:
      "1px solid rgba(168,85,247,0.18)",
    color: "#e9d5ff",
  },

  infoText: {
    margin:
      "7px 0 0",
    fontSize: "13px",
    color: "#cbd5e1",
    lineHeight: "1.5",
  },

  refreshButton: {
    border: "1px solid #334155",
    background: "#1e293b",
    color: "#ffffff",
    borderRadius: "8px",
    padding: "9px 14px",
    cursor: "pointer",
  },

  emptyState: {
    padding: "50px 20px",
    textAlign: "center",
    color: "#64748b",
  },

  projectList: {
    display: "grid",
    gap: "16px",
  },

  projectCard: {
    padding: "22px",
    borderRadius: "14px",
    background:
      "rgba(30,41,59,0.65)",
    border:
      "1px solid rgba(148,163,184,0.14)",
  },

  projectTop: {
    display: "flex",
    justifyContent: "space-between",
    gap: "15px",
    alignItems: "flex-start",
    flexWrap: "wrap",
  },

  projectTitle: {
    margin: 0,
    fontSize: "18px",
  },

  projectMeta: {
    margin: "7px 0 0",
    color: "#94a3b8",
    fontSize: "13px",
  },

  projectDetails: {
    marginTop: "17px",
    color: "#cbd5e1",
    lineHeight: "1.7",
    fontSize: "14px",
  },

  statusBadge: {
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "800",
  },

  approvedStatus: {
    background:
      "rgba(34,197,94,0.14)",
    color: "#86efac",
  },

  pendingStatus: {
    background:
      "rgba(245,158,11,0.14)",
    color: "#fcd34d",
  },

  rejectedStatus: {
    background:
      "rgba(239,68,68,0.14)",
    color: "#fca5a5",
  },

  approvalActions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginTop: "18px",
  },

  approveButton: {
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    background: "#16a34a",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
  },

  pendingButton: {
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    background: "#d97706",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
  },

  rejectButton: {
    border: "none",
    borderRadius: "8px",
    padding: "10px 15px",
    background: "#dc2626",
    color: "#ffffff",
    fontWeight: "700",
    cursor: "pointer",
  },
};

export default AdminPanel;