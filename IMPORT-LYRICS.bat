@echo off
cd /d "%~dp0"
echo.
echo  Copies the song words from Downloads\WBC\WBC Student Christmas Songs.docx
echo  into the website, then puts the website live on GitHub.
echo.
echo  Only continue if your church has permission to show these songs online
echo  (for example a CCLI streaming licence, or the songwriters' OK).
echo.
pause
set PY=C:\MyAI\venv\Scripts\python.exe
if not exist "%PY%" set PY=py
"%PY%" -X utf8 tools\import_lyrics.py %*
if errorlevel 1 goto end
echo.
set /p GO=Put these lyrics on the live website now? (Y/N): 
if /i "%GO%"=="Y" powershell -NoProfile -ExecutionPolicy Bypass -File tools\publish.ps1 -Message "Add song lyrics"
:end
pause
