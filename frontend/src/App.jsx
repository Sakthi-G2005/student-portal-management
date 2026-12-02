import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import StudentList from "./pages/StudentList.jsx";
import StudentForm from "./pages/StudentForm.jsx";

function isAuthenticated() {
  return Boolean(localStorage.getItem("student_portal_user"));
}

function ProtectedLayout({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedLayout>
              <Dashboard />
            </ProtectedLayout>
          }
        />
        <Route
          path="/students"
          element={
            <ProtectedLayout>
              <StudentList />
            </ProtectedLayout>
          }
        />
        <Route
          path="/add"
          element={
            <ProtectedLayout>
              <StudentForm />
            </ProtectedLayout>
          }
        />
        <Route
          path="/edit/:id"
          element={
            <ProtectedLayout>
              <StudentForm />
            </ProtectedLayout>
          }
        />
        <Route
          path="*"
          element={<Navigate to={isAuthenticated() ? "/dashboard" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
