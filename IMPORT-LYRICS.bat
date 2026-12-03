@echo off
cd /d "%~dp0"
echo This copies the lyrics from your Word song sheets in Downloads\WBC into content\lyrics.js
echo Only continue if your church has permission to show these songs online.
pause
set PY=C:\MyAI\venv\Scripts\python.exe
if not exist "%PY%" set PY=py
"%PY%" -X utf8 tools\import_lyrics.py %*
pause
