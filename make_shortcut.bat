@echo off
rem puts a "Destiny Flight Tour" launcher with the ship icon on your Desktop
cd /d "%~dp0"
if not exist "node_modules\electron\dist\electron.exe" (
  echo Run setup.bat first.
  pause
  exit /b 1
)
set "APPDIR=%~dp0"
powershell -NoProfile -Command "$d=$env:APPDIR.TrimEnd('\'); $s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Destiny Flight Tour.lnk')); $s.TargetPath=Join-Path $d 'node_modules\electron\dist\electron.exe'; $s.Arguments=[string][char]34+$d+[char]34; $s.WorkingDirectory=$d; $s.IconLocation=(Join-Path $d 'icon.ico')+',0'; $s.Save(); $s=(New-Object -ComObject WScript.Shell).CreateShortcut((Join-Path ([Environment]::GetFolderPath('Desktop')) 'Destiny Screensaver.lnk')); $s.TargetPath=Join-Path $d 'node_modules\electron\dist\electron.exe'; $s.Arguments=[string][char]34+$d+[char]34+' --screensaver'; $s.WorkingDirectory=$d; $s.IconLocation=(Join-Path $d 'icon.ico')+',0'; $s.Save()"
if errorlevel 1 (
  echo Could not make the Desktop shortcut.
  pause
  exit /b 1
)
echo Desktop shortcuts "Destiny Flight Tour" and "Destiny Screensaver" created.
