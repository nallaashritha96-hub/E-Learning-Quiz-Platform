
import React from "react";
import { Link } from "react-router-dom";
import { getUser } from "../App";

export default function AdminDashboard() {
  const user = getUser();

  return (
    <div>
      <h1>Admin Dashboard</h1>
      <h2>Welcome, {user?.name}</h2>
      <p>Manage courses, quizzes and student performance.</p>

      <div className="course-grid">

        <div className="card">
          <h2>Manage Courses</h2>
          <p>Add and manage up to 3 courses.</p>
          <Link to="/courses">
            <button>Manage Courses</button>
          </Link>
        </div>

        <div className="card">
          <h2>Create Quizzes</h2>
          <p>Create quizzes and add questions for courses.</p>
          <Link to="/courses">
            <button>Create Quiz</button>
          </Link>
        </div>

        <div className="card">
          <h2>Student Results</h2>
          <p>View student quiz scores and performance.</p>
          <Link to="/results">
            <button>View Results</button>
          </Link>
        </div>

      </div>
    </div>
  );
}
