# Student Portal Management System

Full Stack Web Application built with **Spring Boot (Java 21)** and **React JS (Vite + React Router)** matching the internship project report (*Student Portal Management using React JS and Spring Boot*).

## Project Structure
- `backend/` — Spring Boot REST API (`http://localhost:8080`)
- `frontend/` — React JS Web Application (`http://localhost:3000`)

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

## Database
Uses an embedded persistent H2 database (`./data/studentdb`) out of the box with 5 pre-seeded students.  
To use MySQL instead, configure `backend/src/main/resources/application-mysql.properties` and run:
```bash
cd backend
mvn spring-boot:run -Dspring-boot.run.profiles=mysql
```

## How to Run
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
