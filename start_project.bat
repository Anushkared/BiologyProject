@echo off

echo Starting Backend...
start cmd /k "cd /d %~dp0backend && venv\Scripts\python.exe -m uvicorn main:app --reload"

timeout /t 5

echo Starting Frontend...
start cmd /k "cd /d %~dp0frontend && npm run dev"