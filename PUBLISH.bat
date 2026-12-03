@echo off
cd /d "%~dp0"
set /p MSG=Describe your change (or press Enter): 
if "%MSG%"=="" set MSG=Update website
powershell -NoProfile -ExecutionPolicy Bypass -File tools\publish.ps1 -Message "%MSG%"
pause
