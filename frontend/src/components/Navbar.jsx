import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("student_portal_user");
    navigate("/login", { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-left">
          <NavLink to="/dashboard" className="navbar-brand">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span>Student Portal</span>
          </NavLink>

          <nav className="navbar-links" aria-label="Main navigation">
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/students"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Students
            </NavLink>
            <NavLink
              to="/add"
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              Add Student
            </NavLink>
          </nav>
        </div>

        <button type="button" className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
