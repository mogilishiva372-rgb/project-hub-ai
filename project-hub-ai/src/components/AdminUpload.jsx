import { useState } from "react";
import { NavLink } from "react-router-dom";
import { supabase } from "../supabaseClient";

function AdminUpload() {
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [department, setDepartment] = useState("");
  const [academicYear, setAcademicYear] = useState("");
  const [technology, setTechnology] = useState("");
  const [studentNames, setStudentNames] = useState("");
  const [guideName, setGuideName] = useState("");
  const [projectFile, setProjectFile] = useState(null);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const resetForm = () => {
    setTitle("");
    setAbstract("");
    setDepartment("");
    setAcademicYear("");
    setTechnology("");
    setStudentNames("");
    setGuideName("");
    setProjectFile(null);

    const fileInput = document.getElementById("projectFile");
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("");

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
      setMessage("Please fill in all fields and select a project file.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      // Get currently logged-in user
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        throw new Error("You must be logged in to upload a project.");
      }

      // Extra Admin check
      const role = user.user_metadata?.role;

      if (role !== "Admin") {
        throw new Error("Only Admin users can upload projects.");
      }

      // Create a safe unique file name
      const cleanedFileName = projectFile.name
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9._-]/g, "");

      const filePath = `${user.id}/${Date.now()}-${cleanedFileName}`;

      // Upload file to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("project-files")
        .upload(filePath, projectFile, {
          cacheControl: "3600",
          upsert: false,
        });

      if (uploadError) {
        throw new Error(`File upload failed: ${uploadError.message}`);
      }

      // Save project information in projects table
      const { error: insertError } = await supabase.from("projects").insert([
        {
          title: title.trim(),
          abstract: abstract.trim(),
          department: department.trim(),
          academic_year: academicYear.trim(),
          technology: technology.trim(),
          student_names: studentNames.trim(),
          guide_name: guideName.trim(),
          file_path: filePath,
          created_by: user.email,
        },
      ]);

      if (insertError) {
        // Remove uploaded file if database insert fails
        await supabase.storage.from("project-files").remove([filePath]);

        throw new Error(
          `Project information could not be saved: ${insertError.message}`
        );
      }

      setMessage("Project uploaded successfully.");
      setMessageType("success");

      resetForm();
    } catch (error) {
      console.error("Project upload error:", error);

      setMessage(error.message || "Unable to upload project.");
      setMessageType("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a 0%, #111827 50%, #1e293b 100%)",
        color: "white",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "750px",
          margin: "0 auto",
          background: "rgba(15, 23, 42, 0.95)",
          padding: "35px",
          borderRadius: "18px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
        }}
      >
        <h1 style={{ marginBottom: "8px" }}>Upload Project</h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Admin can add student project details and upload the project file.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Project Title</label>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Enter project title"
            style={inputStyle}
          />

          <label>Abstract</label>
          <textarea
            value={abstract}
            onChange={(event) => setAbstract(event.target.value)}
            placeholder="Enter project abstract"
            rows="6"
            style={{
              ...inputStyle,
              resize: "vertical",
            }}
          />

          <label>Department</label>
          <input
            type="text"
            value={department}
            onChange={(event) => setDepartment(event.target.value)}
            placeholder="Example: Computer Engineering"
            style={inputStyle}
          />

          <label>Academic Year</label>
          <input
            type="text"
            value={academicYear}
            onChange={(event) => setAcademicYear(event.target.value)}
            placeholder="Example: 2025-2026"
            style={inputStyle}
          />

          <label>Technology</label>
          <input
            type="text"
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
            placeholder="Example: React, Supabase, Python"
            style={inputStyle}
          />

          <label>Student Names</label>
          <input
            type="text"
            value={studentNames}
            onChange={(event) => setStudentNames(event.target.value)}
            placeholder="Enter student names"
            style={inputStyle}
          />

          <label>Guide Name</label>
          <input
            type="text"
            value={guideName}
            onChange={(event) => setGuideName(event.target.value)}
            placeholder="Enter project guide name"
            style={inputStyle}
          />

          <label>Project File</label>
          <input
            id="projectFile"
            type="file"
            accept=".pdf,.doc,.docx,.zip"
            onChange={(event) =>
              setProjectFile(event.target.files?.[0] || null)
            }
            style={{
              ...inputStyle,
              background: "white",
              color: "#111827",
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "14px",
              marginTop: "10px",
              border: "none",
              borderRadius: "10px",
              fontWeight: "700",
              fontSize: "16px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Uploading..." : "Upload Project"}
          </button>
        </form>

        {message && (
          <div
            style={{
              marginTop: "20px",
              padding: "12px",
              borderRadius: "8px",
              background:
                messageType === "success"
                  ? "rgba(34,197,94,0.18)"
                  : "rgba(239,68,68,0.18)",
              color: messageType === "success" ? "#86efac" : "#fca5a5",
            }}
          >
            {message}
          </div>
        )}

        <div style={{ marginTop: "25px" }}>
          <NavLink
            to="/admin"
            style={{
              color: "#60a5fa",
              textDecoration: "none",
            }}
          >
            ← Back to Admin Dashboard
          </NavLink>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px",
  marginTop: "7px",
  marginBottom: "18px",
  border: "1px solid #334155",
  borderRadius: "9px",
  boxSizing: "border-box",
  outline: "none",
  fontSize: "15px",
};

export default AdminUpload;