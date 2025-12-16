@echo off
echo Starting Backend...
start "Backend" cmd /k "cd backend && go run main.go"

echo Starting Frontend...
start "Frontend" cmd /k "cd frontend && npm run dev"

echo App started! Check the opened windows.
pause
