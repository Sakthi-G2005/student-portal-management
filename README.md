# Student Portal Management System

Full Stack Web Application built with **Spring Boot (Java 21)** and **React JS (Vite + React Router)** matching the internship project report (*Student Portal Management using React JS and Spring Boot*).

- **GitHub Repository:** https://github.com/Sakthi-G2005/student-portal-management
- **Live GitHub Pages Site:** https://sakthi-g2005.github.io/student-portal-management/

## Project Structure
- `backend/` — Spring Boot REST API (`http://localhost:8080`)
- `frontend/` — React JS Web Application (`http://localhost:3000`)
- `supabase/schema.sql` — SQL schema & seed data for connecting GitHub Pages to a cloud PostgreSQL database (Supabase)

## Default Login Credentials
- **Username:** `admin`
- **Password:** `admin123`

## API Endpoints
- `POST /api/auth/login` — Authenticate portal user
- `GET /api/students` — Fetch all students
- `GET /api/students/{id}` — Fetch a student by ID
- `POST /api/students` — Add a new student (with validation)
- `PUT /api/students/{id}` — Update an existing student
- `DELETE /api/students/{id}` — Delete a student

## Database Options
### 1. Local Built-In Database (H2 Persistent File)
Uses `./data/studentdb` out of the box with 5 pre-seeded students.

### 2. Local MySQL
Configure `backend/src/main/resources/application-mysql.properties` and run:
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

### 3. Cloud Database for Live GitHub Pages (Supabase)
1. Create a free project at https://supabase.com.
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Copy `frontend/.env.example` to `frontend/.env`, add your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`, rebuild `frontend`, and push `frontend/dist` to the `gh-pages` branch.

## How to Run Locally
### 1. Start Backend (`http://localhost:8080`)
```bash
cd backend
mvn spring-boot:run
```

### 2. Start Frontend (`http://localhost:3000`)
```bash
cd frontend
npm install
npm run dev
```

Or double-click `start-all.bat` on Windows.
