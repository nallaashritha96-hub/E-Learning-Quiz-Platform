
import React from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useNavigate
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Courses from "./pages/Courses";
import Quiz from "./pages/Quiz";
import Results from "./pages/Results";

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

function Protected({ children, role }) {
  const user = getUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin-dashboard" : "/"}
        replace
      />
    );
  }

  return children;
}

function Layout({ children }) {
  const navigate = useNavigate();
  const user = getUser();

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <>
      <header className="navbar">
        <Link className="brand" to="/">
          Quiz Platform
        </Link>

        {user && (
          <nav>
            {user.role === "admin" ? (
              <>
                <Link to="/admin-dashboard">Admin Dashboard</Link>
                <Link to="/courses">Courses & Quizzes</Link>
                <Link to="/results">Student Results</Link>
              </>
            ) : (
              <>
                <Link to="/">Dashboard</Link>
                <Link to="/courses">Courses</Link>
                <Link to="/results">Results</Link>
              </>
            )}

            <span>{user.name}</span>
            <button onClick={logout}>Logout</button>
          </nav>
        )}
      </header>

      <main className="container">
        {children}
      </main>
    </>
  );
}

export default function App() {
  const user = getUser();

  return (
    <Layout>
      <Routes>
        <Route
          path="/login"
          element={
            user
              ? <Navigate to={user.role === "admin" ? "/admin-dashboard" : "/"} replace />
              : <Login />
          }
        />

        <Route
          path="/register"
          element={
            user
              ? <Navigate to="/" replace />
              : <Register />
          }
        />

        <Route
          path="/"
          element={
            user?.role === "admin"
              ? <Navigate to="/admin-dashboard" replace />
              : <Protected role="student">
                  <Dashboard />
                </Protected>
          }
        />

        <Route
          path="/admin-dashboard"
          element={
            <Protected role="admin">
              <AdminDashboard />
            </Protected>
          }
        />

        <Route
          path="/courses"
          element={
            <Protected>
              <Courses />
            </Protected>
          }
        />

        <Route
          path="/quiz/:id"
          element={
            <Protected role="student">
              <Quiz />
            </Protected>
          }
        />

        <Route
          path="/results"
          element={
            <Protected>
              <Results />
            </Protected>
          }
        />

        <Route
          path="*"
          element={
            <Navigate
              to={user?.role === "admin" ? "/admin-dashboard" : user ? "/" : "/login"}
              replace
            />
          }
        />
      </Routes>
    </Layout>
  );
}
