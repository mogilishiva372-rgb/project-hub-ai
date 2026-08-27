import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import tkrLogo from "../assets/tkr-logo.png";

function Register() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Student");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);

  /* =========================================
     REGISTER
  ========================================= */

  const handleRegister = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("error");

    /* =========================================
       BASIC VALIDATION
    ========================================= */

    if (
      !fullName.trim() ||
      !idNumber.trim() ||
      !email.trim() ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setMessage(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (
      role !== "Student" &&
      role !== "Faculty"
    ) {
      setMessage("Invalid account role.");
      return;
    }

    try {
      setLoading(true);

      /*
        =========================================
        NORMALIZE ID
        =========================================
      */

      const finalIdNumber = idNumber
        .trim()
        .toUpperCase()
        .replace(/\s+/g, "");

      /*
        =========================================
        STUDENT ROLL NUMBER VALIDATION
        =========================================
      */

      if (role === "Student") {
        const {
          data: validStudent,
          error: studentError,
        } = await supabase
          .from("valid_students")
          .select(
            "roll_number, is_registered"
          )
          .eq(
            "roll_number",
            finalIdNumber
          )
          .maybeSingle();

        if (studentError) {
          console.error(
            "Student roll number check error:",
            studentError
          );

          setMessage(
            "Unable to verify Student Roll Number. Please try again."
          );

          return;
        }

        if (!validStudent) {
          setMessage(
            "Invalid Student Roll Number. Please enter an approved TKR College roll number."
          );

          return;
        }
      }

      /*
        =========================================
        FACULTY ID VALIDATION
        =========================================
      */

      if (role === "Faculty") {
        const {
          data: validFaculty,
          error: facultyError,
        } = await supabase
          .from("valid_faculty")
          .select(
            "faculty_id, is_registered"
          )
          .eq(
            "faculty_id",
            finalIdNumber
          )
          .maybeSingle();

        if (facultyError) {
          console.error(
            "Faculty ID check error:",
            facultyError
          );

          setMessage(
            "Unable to verify Faculty ID. Please try again."
          );

          return;
        }

        if (!validFaculty) {
          setMessage(
            "Invalid Faculty ID. Please enter an approved Faculty ID provided by the Admin."
          );

          return;
        }
      }

      /*
        =========================================
        CREATE SUPABASE AUTH ACCOUNT
        =========================================
      */

      const { data, error } =
        await supabase.auth.signUp({
          email: email.trim(),
          password,

          options: {
            data: {
              full_name:
                fullName.trim(),

              id_number:
                finalIdNumber,

              role,
            },
          },
        });

      if (error) {
        setMessage(error.message);
        return;
      }

      /*
        =========================================
        SUCCESS
        =========================================
      */

      if (data.user) {
        setMessageType("success");

        if (data.session) {
          setMessage(
            `${role} account created successfully. You can now login.`
          );
        } else {
          setMessage(
            `${role} account created successfully. Please check your email and confirm your account before login.`
          );
        }

        /*
          Clear form
        */

        setFullName("");
        setIdNumber("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");

        /*
          Redirect to login
        */

        setTimeout(() => {
          navigate("/login");
        }, 2500);
      }
    } catch (error) {
      console.error(
        "Registration error:",
        error
      );

      setMessage(
        "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  /* =========================================
     ID PLACEHOLDER
  ========================================= */

  const getIdPlaceholder = () => {
    if (role === "Student") {
      return "Student Roll Number";
    }

    return "Faculty ID";
  };

  /* =========================================
     PAGE
  ========================================= */

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",

        background:
          "linear-gradient(135deg,#0f172a,#1e293b,#312e81)",

        color: "#ffffff",
      }}
    >
      <form
        onSubmit={handleRegister}
        style={{
          width: "min(430px, 100%)",
          padding: "38px",
          borderRadius: "20px",

          background:
            "rgba(255,255,255,0.08)",

          border:
            "1px solid rgba(255,255,255,0.13)",

          boxShadow:
            "0 20px 55px rgba(0,0,0,0.35)",
        }}
      >
        {/* =====================================
            TKR COLLEGE LOGO
        ===================================== */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "18px",
          }}
        >
          <img
            src={tkrLogo}
            alt="TKR College Logo"
            style={{
              width: "105px",
              height: "105px",
              objectFit: "contain",
              background: "#ffffff",
              padding: "7px",
              borderRadius: "14px",
            }}
          />
        </div>

        {/* =====================================
            HEADING
        ===================================== */}

        <h1
          style={{
            textAlign: "center",
            marginBottom: "8px",
          }}
        >
          Project Hub AI
        </h1>

        <p
          style={{
            textAlign: "center",
            marginBottom: "8px",
            color: "#ffffff",
            fontWeight: "700",
            lineHeight: "1.5",
          }}
        >
          TKR College of Engineering &
          Technology
        </p>

        <p
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#cbd5e1",
          }}
        >
          Create your account
        </p>

        {/* =====================================
            ROLE
        ===================================== */}

        <label
          style={{
            display: "block",
            marginBottom: "8px",
            color: "#cbd5e1",
          }}
        >
          Select Role
        </label>

        <select
          value={role}
          onChange={(event) => {
            setRole(event.target.value);
            setIdNumber("");
            setMessage("");
          }}
          style={inputStyle}
        >
          <option value="Student">
            Student
          </option>

          <option value="Faculty">
            Faculty
          </option>
        </select>

        {/* =====================================
            FULL NAME
        ===================================== */}

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(event) =>
            setFullName(
              event.target.value
            )
          }
          style={inputStyle}
        />

        {/* =====================================
            STUDENT / FACULTY ID
        ===================================== */}

        <input
          type="text"
          placeholder={
            getIdPlaceholder()
          }
          value={idNumber}
          onChange={(event) =>
            setIdNumber(
              event.target.value
            )
          }
          style={inputStyle}
        />

        {/* STUDENT HELP */}

        {role === "Student" && (
          <p
            style={{
              marginTop: "-7px",
              marginBottom: "15px",
              color: "#94a3b8",
              fontSize: "13px",
            }}
          >
            Example format:
            24248-CS-000
          </p>
        )}

        {/* FACULTY HELP */}

        {role === "Faculty" && (
          <p
            style={{
              marginTop: "-7px",
              marginBottom: "15px",
              color: "#94a3b8",
              fontSize: "13px",
              lineHeight: "1.5",
            }}
          >
            Enter the Faculty ID
            approved by the Admin.
          </p>
        )}

        {/* =====================================
            EMAIL
        ===================================== */}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) =>
            setEmail(
              event.target.value
            )
          }
          autoComplete="email"
          style={inputStyle}
        />

        {/* =====================================
            PASSWORD
        ===================================== */}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) =>
            setPassword(
              event.target.value
            )
          }
          autoComplete="new-password"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(event) =>
            setConfirmPassword(
              event.target.value
            )
          }
          autoComplete="new-password"
          style={inputStyle}
        />

        {/* =====================================
            CREATE ACCOUNT BUTTON
        ===================================== */}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "10px",

            background: loading
              ? "#64748b"
              : "#38bdf8",

            color: "#ffffff",
            fontWeight: "700",
            fontSize: "16px",

            cursor: loading
              ? "not-allowed"
              : "pointer",
          }}
        >
          {loading
            ? "Checking & Creating..."
            : `Create ${role} Account`}
        </button>

        {/* =====================================
            MESSAGE
        ===================================== */}

        {message && (
          <p
            style={{
              marginTop: "16px",
              textAlign: "center",
              lineHeight: "1.5",

              color:
                messageType ===
                "success"
                  ? "#86efac"
                  : "#fca5a5",
            }}
          >
            {message}
          </p>
        )}

        {/* =====================================
            LOGIN LINK
        ===================================== */}

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
            color: "#cbd5e1",
          }}
        >
          Already have an account?{" "}

          <NavLink
            to="/login"
            style={{
              color: "#38bdf8",
              fontWeight: "700",
            }}
          >
            Login
          </NavLink>
        </p>

        {/* =====================================
            HOME
        ===================================== */}

        <p
          style={{
            marginTop: "16px",
            textAlign: "center",
          }}
        >
          <NavLink
            to="/"
            style={{
              color: "#38bdf8",
            }}
          >
            ← Back to Home
          </NavLink>
        </p>
      </form>
    </div>
  );
}

/* =========================================
   INPUT STYLE
========================================= */

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "none",
  borderRadius: "10px",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "15px",
};

export default Register;