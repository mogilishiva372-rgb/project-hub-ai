import { useState } from "react";
import { NavLink } from "react-router-dom";
import { supabase } from "../supabaseClient";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!email.trim()) {
      setMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);

      const { error } =
        await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo:
              `${window.location.origin}/update-password`,
          }
        );

      if (error) {
        setMessage(error.message);
        return;
      }

      setMessage(
        "Password reset link sent. Please check your email."
      );
    } catch (error) {
      console.error("Password reset error:", error);

      setMessage(
        "Unable to send reset link. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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
        onSubmit={handleResetPassword}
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
        <h1
          style={{
            textAlign: "center",
            marginBottom: "8px",
          }}
        >
          Forgot Password
        </h1>

        <p
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#cbd5e1",
          }}
        >
          Enter your registered email address
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(event) =>
            setEmail(event.target.value)
          }
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            border: "none",
            borderRadius: "10px",
            outline: "none",
            boxSizing: "border-box",
            fontSize: "16px",
          }}
        />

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
            ? "Sending..."
            : "Send Reset Link"}
        </button>

        {message && (
          <p
            style={{
              marginTop: "16px",
              textAlign: "center",
              color: "#cbd5e1",
            }}
          >
            {message}
          </p>
        )}

        <p
          style={{
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          <NavLink
            to="/login"
            style={{
              color: "#38bdf8",
            }}
          >
            ← Back to Login
          </NavLink>
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;