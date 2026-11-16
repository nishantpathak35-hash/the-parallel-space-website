@echo off
title Boss Interiors Website - Local Preview
echo ======================================================
echo   Launching Boss Interiors Website Local Server...
echo ======================================================
echo.
cd /d %~dp0
node server.js
pause
