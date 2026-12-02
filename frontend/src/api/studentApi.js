const API_BASE = "http://localhost:8080/api";
const STORAGE_KEY = "student_portal_demo_students";

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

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

function isSupabaseConfigured() {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

function supabaseHeaders(extra = {}) {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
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

function throwIfInvalid(payload) {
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
}

function normalizePayload(payload) {
  return {
    name: payload.name.trim(),
    email: payload.email.trim(),
    department: payload.department.trim(),
    year: payload.year.trim(),
  };
}

export async function loginUser(username, password) {
  if (isLocalServerMode()) {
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

  if (username.trim() === "admin" && password === "admin123") {
    return { authenticated: true, username: "admin", role: "Admin" };
  }
  const err = new Error("Invalid username or password. Please try again.");
  err.status = 401;
  throw err;
}

export async function fetchStudents() {
  if (isLocalServerMode()) {
    const res = await fetch(`${API_BASE}/students`);
    if (!res.ok) throw new Error("Failed to fetch students");
    return res.json();
  }

  if (isSupabaseConfigured()) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/students?select=*&order=id.asc`, {
      headers: supabaseHeaders(),
    });
    if (!res.ok) throw new Error("Failed to load students from Supabase");
    return res.json();
  }

  return readDemoStudents();
}

export async function fetchStudentById(id) {
  if (isLocalServerMode()) {
    const res = await fetch(`${API_BASE}/students/${id}`);
    if (!res.ok) throw new Error("Student not found");
    return res.json();
  }

  if (isSupabaseConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/students?id=eq.${encodeURIComponent(id)}&select=*`,
      { headers: supabaseHeaders() }
    );
    if (!res.ok) throw new Error("Student not found");
    const rows = await res.json();
    if (!rows || rows.length === 0) throw new Error("Student not found");
    return rows[0];
  }

  const found = readDemoStudents().find((s) => String(s.id) === String(id));
  if (!found) throw new Error("Student not found");
  return found;
}

export async function createStudent(payload) {
  if (isLocalServerMode()) {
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

  throwIfInvalid(payload);
  const clean = normalizePayload(payload);

  if (isSupabaseConfigured()) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/students`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "return=representation" }),
      body: JSON.stringify(clean),
    });
    if (!res.ok) throw new Error("Failed to save student to Supabase");
    const rows = await res.json();
    return rows[0];
  }

  const students = readDemoStudents();
  const nextId = students.reduce((max, s) => Math.max(max, Number(s.id) || 0), 0) + 1;
  const created = { id: nextId, ...clean };
  writeDemoStudents([...students, created]);
  return created;
}

export async function updateStudent(id, payload) {
  if (isLocalServerMode()) {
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

  throwIfInvalid(payload);
  const clean = normalizePayload(payload);

  if (isSupabaseConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/students?id=eq.${encodeURIComponent(id)}`,
      {
        method: "PATCH",
        headers: supabaseHeaders({ Prefer: "return=representation" }),
        body: JSON.stringify(clean),
      }
    );
    if (!res.ok) throw new Error("Failed to update student in Supabase");
    const rows = await res.json();
    if (!rows || rows.length === 0) throw new Error("Student not found");
    return rows[0];
  }

  const students = readDemoStudents();
  const idx = students.findIndex((s) => String(s.id) === String(id));
  if (idx === -1) throw new Error("Student not found");
  const updated = { id: students[idx].id, ...clean };
  students[idx] = updated;
  writeDemoStudents(students);
  return updated;
}

export async function deleteStudent(id) {
  if (isLocalServerMode()) {
    const res = await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Delete failed");
    return;
  }

  if (isSupabaseConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/students?id=eq.${encodeURIComponent(id)}`,
      {
        method: "DELETE",
        headers: supabaseHeaders(),
      }
    );
    if (!res.ok) throw new Error("Failed to delete student from Supabase");
    return;
  }

  const students = readDemoStudents().filter((s) => String(s.id) !== String(id));
  writeDemoStudents(students);
}
