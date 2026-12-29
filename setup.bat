@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Get version 22.12 or newer from https://nodejs.org
  pause
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=12)?0:1)"
if errorlevel 1 (
  echo Your Node.js is too old. Get version 22.12 or newer from https://nodejs.org
  pause
  exit /b 1
)
echo Installing Electron. This needs the internet and can take a few minutes...
call npm install
if not errorlevel 1 call npx --no-install install-electron
if errorlevel 1 (
  echo.
  echo Setup failed. See the messages above.
  pause
  exit /b 1
)
echo.
call make_shortcut.bat
call make_dist.bat
if errorlevel 1 exit /b 1
echo Setup finished. Use the Desktop shortcut, or run start.bat
pause
