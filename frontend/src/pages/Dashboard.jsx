import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStudents } from "../api/studentApi.js";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStudents()
      .then(setStudents)
      .catch(() => setError("Unable to load student statistics from the server."));
  }, []);

  const totalStudents = students.length;
  const cseStudents = students.filter(
    (s) => (s.department || "").trim().toUpperCase() === "CSE"
  ).length;
  const departmentsCount = new Set(
    students.map((s) => (s.department || "").trim().toUpperCase()).filter(Boolean)
  ).size;

  return (
    <main className="page-container">
      <h1 className="page-title">Welcome, Admin</h1>
      <p className="page-subtitle">Overview of the Student Portal</p>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <section className="stats-grid" aria-label="Portal statistics">
        <div className="stat-card">
          <div className="stat-value">{totalStudents}</div>
          <div className="stat-label">Total Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{cseStudents}</div>
          <div className="stat-label">CSE Students</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{departmentsCount}</div>
          <div className="stat-label">Departments</div>
        </div>
      </section>

      <section className="quick-actions" aria-label="Quick actions">
        <Link to="/add" className="quick-action-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <span>Add Student</span>
        </Link>

        <Link to="/students" className="quick-action-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <span>View Students</span>
        </Link>

        <Link to="/students" className="quick-action-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          <span>Update Student</span>
        </Link>

        <Link to="/students" className="quick-action-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
          <span>Delete Student</span>
        </Link>
      </section>
    </main>
  );
}
