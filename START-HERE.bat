@echo off
REM Opens SafeSight in Microsoft Edge (Edge has Urdu, Arabic and Hindi voices for "Read aloud").
REM Sign in with:  admin / safesight
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not exist "%EDGE%" set "EDGE=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if exist "%EDGE%" (
  start "" "%EDGE%" "%~dp0login.html"
) else (
  start "" "%~dp0login.html"
)
