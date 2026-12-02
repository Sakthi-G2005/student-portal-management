import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createStudent, fetchStudentById, updateStudent } from "../api/studentApi.js";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function StudentForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
  });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setErrors({});
    setBanner(null);

    if (isEdit) {
      fetchStudentById(id)
        .then((data) => {
          setForm({
            name: data.name || "",
            email: data.email || "",
            department: data.department || "",
            year: data.year || "",
          });
        })
        .catch(() => {
          setBanner({ type: "error", text: "Unable to load student details." });
        });
    } else {
      setForm({ name: "", email: "", department: "", year: "" });
    }
  }, [id, isEdit]);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = "Name is required";
    }
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = "Invalid email format";
    }
    if (!form.department.trim()) {
      nextErrors.department = "Department is required";
    }
    if (!form.year.trim()) {
      nextErrors.year = "Year is required";
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (banner) {
      setBanner(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const clientErrors = validate();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setBanner({
        type: "error",
        text:
          Object.keys(clientErrors).length === 1
            ? "Please correct the highlighted field."
            : "Please correct the highlighted fields.",
      });
      return;
    }

    setSubmitting(true);
    setErrors({});
    setBanner(null);

    try {
      if (isEdit) {
        await updateStudent(id, form);
      } else {
        await createStudent(form);
      }

      setBanner({
        type: "success",
        text: isEdit ? "Student updated successfully." : "Student added successfully.",
      });
    } catch (err) {
      if (err.errors) {
        setErrors(err.errors);
      }
      setBanner({
        type: "error",
        text: err.message || "Unable to save student details.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page-container">
      <div className="form-wrapper">
        <h1 className="page-title">{isEdit ? "Update Student" : "Add Student"}</h1>
        <p className="page-subtitle">Fill in the student details below.</p>

        {banner && (
          <div
            className={`alert ${banner.type === "success" ? "alert-success" : "alert-error"}`}
            role={banner.type === "error" ? "alert" : "status"}
          >
            {banner.text}
          </div>
        )}

        <div className="form-card">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="student-name" className="form-label">
                Name
              </label>
              <input
                id="student-name"
                type="text"
                className={`form-input${errors.name ? " input-error" : ""}`}
                value={form.name}
                onChange={handleChange("name")}
                placeholder="Enter student name"
              />
              {errors.name && <p className="field-error">{errors.name}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="student-email" className="form-label">
                Email
              </label>
              <input
                id="student-email"
                type="email"
                className={`form-input${errors.email ? " input-error" : ""}`}
                value={form.email}
                onChange={handleChange("email")}
                placeholder="Enter student email"
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="student-department" className="form-label">
                  Department
                </label>
                <input
                  id="student-department"
                  type="text"
                  className={`form-input${errors.department ? " input-error" : ""}`}
                  value={form.department}
                  onChange={handleChange("department")}
                  placeholder="e.g. CSE"
                />
                {errors.department && <p className="field-error">{errors.department}</p>}
              </div>

              <div className="form-group">
                <label htmlFor="student-year" className="form-label">
                  Year
                </label>
                <input
                  id="student-year"
                  type="text"
                  className={`form-input${errors.year ? " input-error" : ""}`}
                  value={form.year}
                  onChange={handleChange("year")}
                  placeholder="e.g. II"
                />
                {errors.year && <p className="field-error">{errors.year}</p>}
              </div>
            </div>

            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting
                ? "Saving..."
                : isEdit
                ? "Update Student"
                : "Save Student"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
