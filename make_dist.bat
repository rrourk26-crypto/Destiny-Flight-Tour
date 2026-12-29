@echo off
rem builds the installer and the portable .exe into the dist folder
cd /d "%~dp0"
if not exist "node_modules\electron-builder\package.json" (
  echo Run setup.bat first.
  pause
  exit /b 1
)
echo Building the installer and the portable version. This can take several minutes...
call npm run dist
if errorlevel 1 (
  echo.
  echo The build failed. See the messages above.
  pause
  exit /b 1
)
echo.
echo Done. Look in the dist folder:
dir /b "dist\*.exe"
