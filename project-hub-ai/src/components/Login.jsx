import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Student");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Login Successful!");

    console.log("Logged in as:", role);

    navigate("/repository");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#312e81)",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "420px",
          padding: "40px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          borderRadius: "18px",
          color: "white",
          boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          Project Hub AI
        </h1>

        <h3
          style={{
            textAlign: "center",
            color: "#cbd5e1",
            marginBottom: "25px",
          }}
        >
          Login
        </h3>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "15px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            boxSizing: "border-box",
          }}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "20px",
            borderRadius: "8px",
            border: "none",
            outline: "none",
            boxSizing: "border-box",
          }}
        >
          <option>Student</option>
          <option>Faculty</option>
          <option>Admin</option>
        </select>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "14px",
            background: "#38bdf8",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "17px",
            cursor: "pointer",
          }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <Link
            to="/"
            style={{
              color: "#38bdf8",
            }}
          >
            ← Back to Home
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;