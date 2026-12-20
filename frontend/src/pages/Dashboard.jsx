
import React from "react";
import { Link } from "react-router-dom";
import { getUser } from "../App";

export default function Dashboard() {
  const user = getUser();

  return (
    <div>
      <div className="hero">
        <h1>Welcome, {user?.name}!</h1>

        <p>
          Practice your knowledge with interactive quizzes.
        </p>

        <Link className="primary-link" to="/courses">
          Explore Courses
        </Link>
      </div>

      {user?.role === "student" && (
        <div className="card">
          <h2>Student Dashboard</h2>
          <p>Browse courses, enroll and attempt quizzes.</p>
          <Link to="/results">View My Results</Link>
        </div>
      )}

      {user?.role === "admin" && (
        <div className="card">
          <h2>Admin Dashboard</h2>
          <p>
            Manage courses, create quizzes and check student results.
          </p>
          <Link to="/results">View Student Results</Link>
        </div>
      )}
    </div>
  );
}
