@echo off
echo ===================================
echo   STYLA - AI Stylist
echo ===================================
echo.

echo [1/2] Starting FastAPI backend...
start "STYLA Backend" cmd /k "cd backend && venv\Scripts\activate && uvicorn main:app --reload --port 8000"

timeout /t 3 /nobreak >nul

echo [2/2] Starting React frontend...
start "STYLA Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo ===================================
echo   App running at http://localhost:5173
echo   API docs at  http://localhost:8000/docs
echo ===================================
pause
