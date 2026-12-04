@echo off
setlocal EnableExtensions
cd /d "%~dp0"
set "PYTHONUTF8=1"
set "PYTHONIOENCODING=utf-8"

rem A just-installed Python may not be visible to Explorer yet. Refresh PATH
rem from the current user's environment before searching for an interpreter.
for /f "tokens=2,*" %%A in ('reg query "HKCU\Environment" /v Path 2^>nul') do set "USERPATH=%%B"
if defined USERPATH set "PATH=%USERPATH%;%PATH%"

set "PYEXE="
py -3 -c "import sys" >nul 2>nul && set "PYEXE=py -3"
if not defined PYEXE python -c "import sys" >nul 2>nul && set "PYEXE=python"
if not defined PYEXE if exist "%LOCALAPPDATA%\Programs\Python\Python312\python.exe" set "PYEXE=%LOCALAPPDATA%\Programs\Python\Python312\python.exe"
if not defined PYEXE for /d %%D in ("%LOCALAPPDATA%\Programs\Python\Python3*") do if exist "%%~fD\python.exe" set "PYEXE=%%~fD\python.exe"
if not defined PYEXE for /d %%D in ("%ProgramFiles%\Python3*") do if exist "%%~fD\python.exe" set "PYEXE=%%~fD\python.exe"
if not defined PYEXE for /d %%D in ("%ProgramFiles(x86)%\Python3*") do if exist "%%~fD\python.exe" set "PYEXE=%%~fD\python.exe"

if not defined PYEXE goto nopython

if /i "%PYEXE%"=="py -3" (
  py -3 run.py %*
) else if /i "%PYEXE%"=="python" (
  python run.py %*
) else (
  "%PYEXE%" run.py %*
)

if errorlevel 1 (
  echo.
  echo KrishiNext exited with an error. Read the message above.
  pause
)
exit /b 0

:nopython
echo.
echo Python 3 was not found on this computer.
echo Install it from https://www.python.org/downloads/ and tick
echo "Add python.exe to PATH" during setup, then run this file again.
echo.
pause
exit /b 1
