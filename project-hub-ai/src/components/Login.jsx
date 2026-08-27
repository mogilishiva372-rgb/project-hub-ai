import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import tkrLogo from "../assets/tkr-logo.png";

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "15px",
  border: "none",
  borderRadius: "10px",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "16px",
};

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("Student");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");
  const [loading, setLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);

  // Check whether user is already logged in
  useEffect(() => {
    const checkSession = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (session?.user) {
          const savedRole =
            session.user.user_metadata?.role || "Student";

          if (savedRole === "Admin") {
            navigate("/admin", { replace: true });
          } else if (savedRole === "Faculty") {
            navigate("/faculty", { replace: true });
          } else {
            navigate("/student", { replace: true });
          }
        }
      } catch (error) {
        console.error("Session check error:", error);
      } finally {
        setCheckingSession(false);
      }
    };

    checkSession();
  }, [navigate]);

  const handleLogin = async (event) => {
    event.preventDefault();

    setMessage("");
    setMessageType("error");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (!data.user) {
        setMessage(
          "Login failed. User information was not returned."
        );
        return;
      }

      const savedRole =
        data.user.user_metadata?.role || "Student";

      // Verify selected role matches registered account role
      if (
        savedRole.toLowerCase() !==
        selectedRole.toLowerCase()
      ) {
        await supabase.auth.signOut();

        setMessage(
          `This account is registered as ${savedRole}, not ${selectedRole}.`
        );

        return;
      }

      localStorage.setItem(
        "userEmail",
        data.user.email || ""
      );

      localStorage.setItem(
        "userRole",
        savedRole
      );

      setMessageType("success");
      setMessage(
        `Login successful as ${savedRole}.`
      );

      if (savedRole === "Admin") {
        navigate("/admin", { replace: true });
      } else if (savedRole === "Faculty") {
        navigate("/faculty", { replace: true });
      } else {
        navigate("/student", { replace: true });
      }
    } catch (error) {
      console.error("Login error:", error);

      setMessage(
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (checkingSession) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background:
            "linear-gradient(135deg,#0f172a,#1e293b,#312e81)",
          color: "#ffffff",
        }}
      >
        Checking account...
      </div>
    );
  }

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
        onSubmit={handleLogin}
        style={{
          width: "min(430px, 100%)",
          padding: "38px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.08)",
          border:
            "1px solid rgba(255,255,255,0.13)",
          boxShadow:
            "0 20px 55px rgba(0,0,0,0.35)",
        }}
      >
        {/* TKR COLLEGE LOGO */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "18px",
          }}
        >
          <img
            src={tkrLogo}
            alt="TKR College of Engineering & Technology"
            style={{
              width: "115px",
              height: "115px",
              objectFit: "contain",
              background: "#ffffff",
              padding: "8px",
              borderRadius: "14px",
            }}
          />
        </div>

        {/* COLLEGE NAME */}
        <h2
          style={{
            textAlign: "center",
            marginBottom: "8px",
            fontSize: "19px",
            lineHeight: "1.4",
          }}
        >
          TKR College of Engineering & Technology
        </h2>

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
            marginBottom: "25px",
            color: "#cbd5e1",
          }}
        >
          Login to your account
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          autoComplete="email"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(event) =>
            setPassword(event.target.value)
          }
          autoComplete="current-password"
          style={inputStyle}
        />

        <select
          value={selectedRole}
          onChange={(event) =>
            setSelectedRole(event.target.value)
          }
          style={inputStyle}
        >
          <option value="Student">
            Student
          </option>

          <option value="Faculty">
            Faculty
          </option>

          <option value="Admin">
            Admin
          </option>
        </select>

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
            ? "Logging in..."
            : `Login as ${selectedRole}`}
        </button>

        {message && (
          <p
            style={{
              marginTop: "16px",
              textAlign: "center",
              lineHeight: "1.5",
              color:
                messageType === "success"
                  ? "#86efac"
                  : "#fca5a5",
            }}
          >
            {message}
          </p>
        )}

        <p
          style={{
            marginTop: "22px",
            textAlign: "center",
            color: "#cbd5e1",
          }}
        >
          Don't have an account?{" "}
          <NavLink
            to="/register"
            style={{
              color: "#38bdf8",
              fontWeight: "700",
            }}
          >
            Create Account
          </NavLink>
        </p>

        <p
          style={{
            marginTop: "14px",
            textAlign: "center",
          }}
        >
          <NavLink
            to="/forgot-password"
            style={{
              color: "#38bdf8",
              fontWeight: "600",
            }}
          >
            Forgot Password?
          </NavLink>
        </p>

        <p
          style={{
            marginTop: "18px",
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

export default Login;