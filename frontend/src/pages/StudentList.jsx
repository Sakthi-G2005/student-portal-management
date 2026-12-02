import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteStudent, fetchStudents } from "../api/studentApi.js";

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadStudents = () => {
    setLoading(true);
    fetchStudents()
      .then((data) => {
        setStudents(data);
        setError("");
      })
      .catch(() => setError("Unable to load student records from the server."))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const confirmDelete = async () => {
    if (!studentToDelete) return;
    setDeleting(true);
    try {
      await deleteStudent(studentToDelete.id);
      setStudentToDelete(null);
      loadStudents();
    } catch {
      setError("Failed to delete student record.");
      setStudentToDelete(null);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="page-container">
      <h1 className="page-title">Student List</h1>
      <p className="page-subtitle">All registered students</p>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <div className="table-card">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="6" className="empty-state">
                  No student records found.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.year}</td>
                  <td>
                    <div className="action-buttons">
                      <Link to={`/edit/${student.id}`} className="btn btn-sm btn-edit">
                        Edit
                      </Link>
                      <button
                        type="button"
                        className="btn btn-sm btn-delete"
                        onClick={() => setStudentToDelete(student)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {studentToDelete && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
          <div className="modal-card">
            <h2 id="delete-modal-title" className="modal-title">
              Confirm Delete
            </h2>
            <p className="modal-message">
              Are you sure you want to delete {studentToDelete.name}? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setStudentToDelete(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-delete"
                style={{ padding: "8px 18px" }}
                onClick={confirmDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
