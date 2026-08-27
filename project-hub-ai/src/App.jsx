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
import AdminUpload from "./components/AdminUpload";
import AdminPanel from "./components/AdminPanel";
import { supabase } from "./supabaseClient";

// TKR COLLEGE LOGO
import tkrLogo from "./assets/tkr-logo.png";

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
            border:
              "1px solid rgba(255,255,255,0.14)",
            boxShadow:
              "0 20px 45px rgba(0,0,0,0.4)",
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
              textDecoration: "none",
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
        {/* TKR LOGO + PROJECT NAME */}

        <NavLink
          to="/"
          className="logo"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "11px",
            textDecoration: "none",
          }}
        >
          <img
            src={tkrLogo}
            alt="TKR College Logo"
            style={{
              width: "48px",
              height: "48px",
              objectFit: "contain",
              background: "#ffffff",
              padding: "4px",
              borderRadius: "9px",
            }}
          />

          <div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "800",
                color: "#ffffff",
              }}
            >
              Project Hub AI
            </div>

            <div
              style={{
                marginTop: "2px",
                fontSize: "10px",
                fontWeight: "500",
                color: "#cbd5e1",
                whiteSpace: "nowrap",
              }}
            >
              TKR College of Engineering & Technology
            </div>
          </div>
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
          {/* COLLEGE LOGO */}

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "20px",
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
                borderRadius: "16px",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.3)",
              }}
            />
          </div>

          <p
            style={{
              color: "#38bdf8",
              fontWeight: "700",
              marginBottom: "10px",
            }}
          >
            TKR College of Engineering & Technology
          </p>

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
            <h3>✅ Admin Management</h3>

            <p>
              Administrators can manage academic project
              information and uploaded documentation.
            </p>
          </div>

          <div className="card">
            <h3>📤 Project Upload</h3>

            <p>
              Administrators can upload project titles,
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
        <div>
          © 2026 Project Hub AI | Academic Project
          Repository and Duplicate Detection System
        </div>

        <div
          style={{
            marginTop: "6px",
            fontSize: "13px",
            color: "#94a3b8",
          }}
        >
          TKR College of Engineering & Technology
        </div>
      </footer>
    </div>
  );
}

/* =========================================
   STUDENT / FACULTY DASHBOARD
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
          background:
            "rgba(255,255,255,0.08)",
          border:
            "1px solid rgba(255,255,255,0.12)",
        }}
      >
        {/* COLLEGE LOGO */}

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
              width: "90px",
              height: "90px",
              objectFit: "contain",
              background: "#ffffff",
              borderRadius: "14px",
              padding: "7px",
            }}
          />
        </div>

        <p
          style={{
            color: "#38bdf8",
            fontWeight: "700",
            marginBottom: "8px",
          }}
        >
          TKR College of Engineering & Technology
        </p>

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
            display: "block",
            marginTop: "25px",
            padding: "13px 22px",
            borderRadius: "10px",
            background: "#38bdf8",
            color: "#ffffff",
            fontWeight: "700",
            textDecoration: "none",
          }}
        >
          View My Projects
        </NavLink>

        <NavLink
          to="/"
          style={{
            display: "block",
            marginTop: "15px",
            padding: "13px 22px",
            borderRadius: "10px",
            background: "#475569",
            color: "#ffffff",
            fontWeight: "700",
            textDecoration: "none",
          }}
        >
          Home
        </NavLink>

        <button
          type="button"
          onClick={handleLogout}
          style={{
            display: "block",
            width: "100%",
            marginTop: "15px",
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
        <img
          src={tkrLogo}
          alt="TKR College Logo"
          style={{
            width: "90px",
            height: "90px",
            objectFit: "contain",
            background: "#ffffff",
            padding: "6px",
            borderRadius: "12px",
            marginBottom: "20px",
          }}
        />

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

  /* =========================================
     LOAD SUPABASE SESSION
  ========================================= */

  useEffect(() => {
    const loadSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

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

  /* =========================================
     LOGOUT
  ========================================= */

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();

      localStorage.removeItem(
        "userEmail"
      );

      localStorage.removeItem(
        "userRole"
      );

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

  /* =========================================
     LOADING
  ========================================= */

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

  /* =========================================
     ROUTES
  ========================================= */

  return (
    <Routes>
      {/* HOME */}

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

      {/* LOGIN */}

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

      {/* REGISTER */}

      <Route
        path="/register"
        element={
          userEmail ? (
            <Navigate
              to="/"
              replace
            />
          ) : (
            <Register />
          )
        }
      />

      {/* FORGOT PASSWORD */}

      <Route
        path="/forgot-password"
        element={
          <ForgotPassword />
        }
      />

      {/* REPOSITORY */}

      <Route
        path="/repository"
        element={
          <ProtectedRoute
            userEmail={userEmail}
          >
            <Repository
              userEmail={userEmail}
              userRole={userRole}
              handleLogout={
                handleLogout
              }
            />
          </ProtectedRoute>
        }
      />

      {/* STUDENT DASHBOARD */}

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
              handleLogout={
                handleLogout
              }
            />
          </RoleProtectedRoute>
        }
      />

      {/* FACULTY DASHBOARD */}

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
              handleLogout={
                handleLogout
              }
            />
          </RoleProtectedRoute>
        }
      />

      {/* =====================================
          PROFESSIONAL ADMIN CONTROL PANEL
      ===================================== */}

      <Route
        path="/admin"
        element={
          <RoleProtectedRoute
            userEmail={userEmail}
            userRole={userRole}
            allowedRole="Admin"
          >
            <AdminPanel
              userEmail={userEmail}
              handleLogout={
                handleLogout
              }
            />
          </RoleProtectedRoute>
        }
      />

      {/* OLD ADMIN UPLOAD PAGE
          Keep this route for now.
          Main admin upload is now also inside AdminPanel.
      */}

      <Route
        path="/admin/upload"
        element={
          <RoleProtectedRoute
            userEmail={userEmail}
            userRole={userRole}
            allowedRole="Admin"
          >
            <AdminUpload />
          </RoleProtectedRoute>
        }
      />

      {/* NOT FOUND */}

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;