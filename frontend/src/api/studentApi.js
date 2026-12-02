const API_BASE = "http://localhost:8080/api";
const STORAGE_KEY = "student_portal_demo_students";

const INITIAL_STUDENTS = [
  { id: 1, name: "Arun Kumar", email: "arun.kumar@psna.edu", department: "CSE", year: "IV" },
  { id: 2, name: "Divya Lakshmi", email: "divya.l@psna.edu", department: "ECE", year: "II" },
  { id: 3, name: "Karthik Raja", email: "karthik.r@psna.edu", department: "IT", year: "IV" },
  { id: 4, name: "Meena Priya", email: "meena.p@psna.edu", department: "CSE", year: "II" },
  { id: 5, name: "Sakthi G", email: "sakthi.g@psna.edu", department: "CSE", year: "IV" },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isLocalServerMode() {
  return (
    typeof window !== "undefined" &&
    ["localhost", "127.0.0.1"].includes(window.location.hostname)
  );
}

function readDemoStudents() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
    return [...INITIAL_STUDENTS];
  }
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STUDENTS));
    return [...INITIAL_STUDENTS];
  }
}

function writeDemoStudents(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function validateStudentInput(student) {
  const errors = {};
  if (!student.name || !student.name.trim()) {
    errors.name = "Name is required";
  }
  if (!student.email || !student.email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(student.email.trim())) {
    errors.email = "Invalid email format";
  }
  if (!student.department || !student.department.trim()) {
    errors.department = "Department is required";
  }
  if (!student.year || !student.year.trim()) {
    errors.year = "Year is required";
  }
  return errors;
}

export async function loginUser(username, password) {
  if (!isLocalServerMode()) {
    if (username.trim() === "admin" && password === "admin123") {
      return { authenticated: true, username: "admin", role: "Admin" };
    }
    const err = new Error("Invalid username or password. Please try again.");
    err.status = 401;
    throw err;
  }

  const response = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.authenticated) {
    throw new Error(data.message || "Invalid username or password. Please try again.");
  }
  return data;
}

export async function fetchStudents() {
  if (!isLocalServerMode()) {
    return readDemoStudents();
  }
  const res = await fetch(`${API_BASE}/students`);
  if (!res.ok) throw new Error("Failed to fetch students");
  return res.json();
}

export async function fetchStudentById(id) {
  if (!isLocalServerMode()) {
    const found = readDemoStudents().find((s) => String(s.id) === String(id));
    if (!found) throw new Error("Student not found");
    return found;
  }
  const res = await fetch(`${API_BASE}/students/${id}`);
  if (!res.ok) throw new Error("Student not found");
  return res.json();
}

export async function createStudent(payload) {
  if (!isLocalServerMode()) {
    const errors = validateStudentInput(payload);
    if (Object.keys(errors).length > 0) {
      const err = new Error(
        Object.keys(errors).length === 1
          ? "Please correct the highlighted field."
          : "Please correct the highlighted fields."
      );
      err.errors = errors;
      throw err;
    }
    const students = readDemoStudents();
    const nextId = students.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0) + 1;
    const created = {
      id: nextId,
      name: payload.name.trim(),
      email: payload.email.trim(),
      department: payload.department.trim(),
      year: payload.year.trim(),
    };
    writeDemoStudents([...students, created]);
    return created;
  }

  const res = await fetch(`${API_BASE}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Please correct the highlighted field.");
    err.errors = data.errors || {};
    throw err;
  }
  return data;
}

export async function updateStudent(id, payload) {
  if (!isLocalServerMode()) {
    const errors = validateStudentInput(payload);
    if (Object.keys(errors).length > 0) {
      const err = new Error(
        Object.keys(errors).length === 1
          ? "Please correct the highlighted field."
          : "Please correct the highlighted fields."
      );
      err.errors = errors;
      throw err;
    }
    const students = readDemoStudents();
    const idx = students.findIndex((s) => String(s.id) === String(id));
    if (idx === -1) throw new Error("Student not found");
    const updated = {
      id: students[idx].id,
      name: payload.name.trim(),
      email: payload.email.trim(),
      department: payload.department.trim(),
      year: payload.year.trim(),
    };
    students[idx] = updated;
    writeDemoStudents(students);
    return updated;
  }

  const res = await fetch(`${API_BASE}/students/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || "Please correct the highlighted field.");
    err.errors = data.errors || {};
    throw err;
  }
  return data;
}

export async function deleteStudent(id) {
  if (!isLocalServerMode()) {
    const students = readDemoStudents().filter((s) => String(s.id) !== String(id));
    writeDemoStudents(students);
    return;
  }
  const res = await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete failed");
}
