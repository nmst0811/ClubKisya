@echo off
echo =========================================
echo Starting Node.js Environment Setup...
echo =========================================

REM Install dependencies if not present
call npm install

echo =========================================
echo Launching Server...
echo =========================================
call npm start

pause