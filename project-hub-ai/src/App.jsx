import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
} from "react-router-dom";

import Repository from "./components/Repository";
import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";
import { supabase } from "./supabaseClient";

import "./App.css";

/* =========================================
   PROTECTED ROUTE
========================================= */

function ProtectedRoute({ userEmail, children }) {
  if (!userEmail) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* =========================================
   ROLE PROTECTED ROUTE
========================================= */

function RoleProtectedRoute({
  userEmail,
  userRole,
  allowedRole,
  children,
}) {
  if (!userEmail) {
    return <Navigate to="/login" replace />;
  }

  if (userRole !== allowedRole) {
    if (userRole === "Admin") {
      return <Navigate to="/admin" replace />;
    }

    if (userRole === "Faculty") {
      return <Navigate to="/faculty" replace />;
    }

    return <Navigate to="/student" replace />;
  }

  return children;
}

/* =========================================
   PROFILE MENU
========================================= */

function ProfileMenu({
  userEmail,
  userRole,
  handleLogout,
}) {
  const [open, setOpen] = useState(false);

  const getDashboardPath = () => {
    if (userRole === "Admin") {
      return "/admin";
    }

    if (userRole === "Faculty") {
      return "/faculty";
    }

    return "/student";
  };

  return (
    <div
      style={{
        position: "relative",
      }}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        title="Profile"
        style={{
          width: "42px",
          height: "42px",
          borderRadius: "50%",
          border: "2px solid #38bdf8",
          background: "rgba(56,189,248,0.12)",
          color: "#ffffff",
          fontSize: "21px",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
        }}
      >
        👤
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "52px",
            right: "0",
            width: "250px",
            padding: "18px",
            borderRadius: "14px",
            background: "#1e293b",
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 20px 45px rgba(0,0,0,0.4)",
            zIndex: 3000,
          }}
        >
          <div
            style={{
              textAlign: "center",
              paddingBottom: "15px",
              borderBottom:
                "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                width: "55px",
                height: "55px",
                margin: "0 auto 10px",
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#38bdf8",
                fontSize: "26px",
              }}
            >
              👤
            </div>

            <strong>{userRole}</strong>

            <p
              style={{
                marginTop: "5px",
                color: "#cbd5e1",
                fontSize: "13px",
                wordBreak: "break-all",
              }}
            >
              {userEmail}
            </p>
          </div>

          <NavLink
            to={getDashboardPath()}
            onClick={() => setOpen(false)}
            style={{
              display: "block",
              padding: "12px",
              marginTop: "10px",
              borderRadius: "8px",
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            Dashboard
          </NavLink>

          <button
            type="button"
            onClick={handleLogout}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              border: "none",
              borderRadius: "8px",
              background: "#ef4444",
              color: "#ffffff",
              fontWeight: "700",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

/* =========================================
   HOME PAGE
========================================= */

function Home({
  userEmail,
  userRole,
  handleLogout,
}) {
  const getDashboardPath = () => {
    if (userRole === "Admin") {
      return "/admin";
    }

    if (userRole === "Faculty") {
      return "/faculty";
    }

    return "/student";
  };

  return (
    <div className="app">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          Project Hub AI
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>

          {userEmail && (
            <NavLink to="/repository">
              Repository
            </NavLink>
          )}

          {userEmail ? (
            <ProfileMenu
              userEmail={userEmail}
              userRole={userRole}
              handleLogout={handleLogout}
            />
          ) : (
            <NavLink to="/login">
              Login
            </NavLink>
          )}
        </div>
      </nav>

      <main>
        <section className="hero">
          <h1>
            AI-Powered Academic Project Repository
          </h1>

          <p>
            Search previous college projects, avoid
            duplicate project titles, upload innovative
            projects, and get faculty approval through one
            intelligent platform.
          </p>

          {!userEmail ? (
            <>
              <p
                style={{
                  color: "#cbd5e1",
                  marginBottom: "20px",
                }}
              >
                Please login to access your projects and
                repository.
              </p>

              <NavLink to="/login">
                <button
                  type="button"
                  className="start-btn"
                >
                  Login to Continue
                </button>
              </NavLink>
            </>
          ) : (
            <>
              <p
                style={{
                  color: "#86efac",
                  marginBottom: "18px",
                }}
              >
                Welcome {userEmail} ({userRole})
              </p>

              <NavLink to={getDashboardPath()}>
                <button
                  type="button"
                  className="start-btn"
                >
                  Open My Dashboard
                </button>
              </NavLink>
            </>
          )}
        </section>

        <section className="features">
          <div className="card">
            <h3>🔍 Smart Search</h3>

            <p>
              Search previous academic projects and
              immediately identify whether a similar
              project already exists.
            </p>
          </div>

          <div className="card">
            <h3>🤖 Duplicate Detection</h3>

            <p>
              Compare new project titles with previous
              college projects before selecting a topic.
            </p>
          </div>

          <div className="card">
            <h3>📂 Central Repository</h3>

            <p>
              Store approved projects, reports,
              technologies, departments, and
              academic-year details in one place.
            </p>
          </div>

          <div className="card">
            <h3>✅ Admin Approval</h3>

            <p>
              Administrators can review, approve, or
              reject submitted academic projects.
            </p>
          </div>

          <div className="card">
            <h3>📤 Project Upload</h3>

            <p>
              Students can upload project titles,
              abstracts, technologies, and documentation.
            </p>
          </div>

          <div className="card">
            <h3>👥 User Management</h3>

            <p>
              Manage Student, Faculty, and Admin accounts
              with role-based access.
            </p>
          </div>
        </section>
      </main>

      <footer>
        © 2026 Project Hub AI | Academic Project
        Repository and Duplicate Detection System
      </footer>
    </div>
  );
}

/* =========================================
   DASHBOARD
========================================= */

function Dashboard({
  role,
  userEmail,
  handleLogout,
}) {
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
      <div
        style={{
          width: "min(650px, 100%)",
          padding: "40px",
          borderRadius: "20px",
          textAlign: "center",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <div
          style={{
            width: "80px",
            height: "80px",
            margin: "0 auto 20px",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            background: "#38bdf8",
            fontSize: "38px",
          }}
        >
          👤
        </div>

        <h1>{role} Dashboard</h1>

        <p
          style={{
            marginTop: "15px",
            color: "#cbd5e1",
          }}
        >
          Logged in as
        </p>

        <p
          style={{
            marginTop: "5px",
            color: "#86efac",
          }}
        >
          {userEmail}
        </p>

        <h2
          style={{
            marginTop: "30px",
          }}
        >
          My Projects
        </h2>

        <p
          style={{
            marginTop: "10px",
            color: "#cbd5e1",
          }}
        >
          Your project details will appear here after we
          connect the repository data to your account.
        </p>

        <NavLink
          to="/repository"
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "13px 22px",
            borderRadius: "10px",
            background: "#38bdf8",
            color: "#ffffff",
            fontWeight: "700",
          }}
        >
          View My Projects
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: "block",
            width: "100%",
            marginTop: "20px",
            padding: "13px",
            border: "none",
            borderRadius: "10px",
            background: "#ef4444",
            color: "#ffffff",
            fontWeight: "700",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

/* =========================================
   NOT FOUND
========================================= */

function NotFound() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        background: "#0f172a",
        color: "#ffffff",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>Page Not Found</h1>

        <NavLink
          to="/"
          style={{
            display: "inline-block",
            marginTop: "16px",
            color: "#38bdf8",
          }}
        >
          Return to Home
        </NavLink>
      </div>
    </div>
  );
}

/* =========================================
   APP
========================================= */

function App() {
  const navigate = useNavigate();

  const [userEmail, setUserEmail] =
    useState(null);

  const [userRole, setUserRole] =
    useState(null);

  const [authLoading, setAuthLoading] =
    useState(true);

  useEffect(() => {
    const loadSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user) {
        const user = session.user;

        const role =
          user.user_metadata?.role || "Student";

        setUserEmail(user.email);
        setUserRole(role);

        localStorage.setItem(
          "userEmail",
          user.email || ""
        );

        localStorage.setItem(
          "userRole",
          role
        );
      } else {
        setUserEmail(null);
        setUserRole(null);
      }

      setAuthLoading(false);
    };

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (session?.user) {
          const user = session.user;

          const role =
            user.user_metadata?.role ||
            "Student";

          setUserEmail(user.email);
          setUserRole(role);

          localStorage.setItem(
            "userEmail",
            user.email || ""
          );

          localStorage.setItem(
            "userRole",
            role
          );
        } else {
          setUserEmail(null);
          setUserRole(null);

          localStorage.removeItem(
            "userEmail"
          );

          localStorage.removeItem(
            "userRole"
          );
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();

      localStorage.removeItem("userEmail");
      localStorage.removeItem("userRole");

      setUserEmail(null);
      setUserRole(null);

      navigate("/login");
    } catch (error) {
      console.error(
        "Logout error:",
        error
      );
    }
  };

  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#0f172a",
          color: "#ffffff",
        }}
      >
        Loading Project Hub AI...
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            userEmail={userEmail}
            userRole={userRole}
            handleLogout={handleLogout}
          />
        }
      />

      <Route
        path="/login"
        element={
          userEmail ? (
            <Navigate
              to={
                userRole === "Admin"
                  ? "/admin"
                  : userRole === "Faculty"
                  ? "/faculty"
                  : "/student"
              }
              replace
            />
          ) : (
            <Login />
          )
        }
      />

      <Route
        path="/register"
        element={
          userEmail ? (
            <Navigate to="/" replace />
          ) : (
            <Register />
          )
        }
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/repository"
        element={
          <ProtectedRoute userEmail={userEmail}>
            <Repository
              userEmail={userEmail}
              userRole={userRole}
              handleLogout={handleLogout}
            />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student"
        element={
          <RoleProtectedRoute
            userEmail={userEmail}
            userRole={userRole}
            allowedRole="Student"
          >
            <Dashboard
              role="Student"
              userEmail={userEmail}
              handleLogout={handleLogout}
            />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/faculty"
        element={
          <RoleProtectedRoute
            userEmail={userEmail}
            userRole={userRole}
            allowedRole="Faculty"
          >
            <Dashboard
              role="Faculty"
              userEmail={userEmail}
              handleLogout={handleLogout}
            />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="/admin"
        element={
          <RoleProtectedRoute
            userEmail={userEmail}
            userRole={userRole}
            allowedRole="Admin"
          >
            <Dashboard
              role="Admin"
              userEmail={userEmail}
              handleLogout={handleLogout}
            />
          </RoleProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;