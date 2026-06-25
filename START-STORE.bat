@echo off
title Tinyexports Local Server
cd /d "%~dp0"

echo.
echo  ========================================
echo   Tinyexports - Starting local server...
echo  ========================================
echo.
echo  Keep this window OPEN while browsing.
echo  Store:  http://localhost:8080/
echo  Docs:   http://localhost:8080/docs/guide.html
echo.

start "" "http://localhost:8080/START-HERE.html"

where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8080
  goto :done
)

where py >nul 2>nul
if %errorlevel%==0 (
  py -m http.server 8080
  goto :done
)

where node >nul 2>nul
if %errorlevel%==0 (
  npx --yes serve -l 8080 .
  goto :done
)

echo ERROR: Install Python or Node.js to run the local server.
echo.
echo Quick fix: Open START-HERE.html directly in Chrome/Edge
echo (Products will still load via products.js fallback)
pause

:done
