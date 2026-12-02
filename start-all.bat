@echo off
echo ========================================================
echo Starting Student Portal Management (Backend + Frontend)
echo ========================================================

start "Student Portal Backend (Port 8080)" "%~dp0start-backend.bat"
timeout /t 3 /nobreak >nul
start "Student Portal Frontend (Port 3000)" "%~dp0start-frontend.bat"

echo.
echo Both servers are starting in separate windows!
echo - Frontend UI: http://localhost:3000/login
echo - Backend API: http://localhost:8080/api/students
echo - Login:       admin / admin123
echo.
pause
