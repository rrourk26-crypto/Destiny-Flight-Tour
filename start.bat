@echo off
cd /d "%~dp0"
if not exist "node_modules\electron\dist\electron.exe" (
  call setup.bat
  if not exist "node_modules\electron\dist\electron.exe" exit /b 1
)
call npm start
if errorlevel 1 pause
