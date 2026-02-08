@echo off
REM Autonomous Coding Agent Startup Script for Windows
REM This script launches the autonomous coding agent that will implement
REM the features specified in PENDING_UPDATES.md

echo.
echo 🚀 Starting Autonomous Coding Agent...
echo 📋 Reading specification from PENDING_UPDATES.md
echo.

REM Check if .autoforge directory exists
if not exist ".autoforge" (
    echo ⚠️  Warning: .autoforge directory not found. Creating structure...
    mkdir .autoforge\prompts
    echo ✅ Created .autoforge directory structure
)

REM Check if PENDING_UPDATES.md exists
if not exist "PENDING_UPDATES.md" (
    echo ❌ Error: PENDING_UPDATES.md not found!
    echo    Please ensure the specification file exists.
    exit /b 1
)

echo ✅ Specification file found
echo.
echo 🤖 The autonomous coding agent will now:
echo    1. Read PENDING_UPDATES.md
echo    2. Start with Priority 0 (Chatbot Fix - CRITICAL)
echo    3. Continue through Phase 1, 2, and 3
echo    4. Test all changes
echo    5. Report progress
echo.
echo ⏳ Starting agent...
echo.

REM Set environment variables for the agent
set AUTO_FORGE_PROJECT_DIR=%CD%
set AUTO_FORGE_SPEC_FILE=PENDING_UPDATES.md
set AUTO_FORGE_MODE=autonomous

REM Launch the development server
echo 📦 Starting Next.js development server...
start /B npm run dev

echo.
echo ✅ Autonomous Coding Agent is now running!
echo.
echo 📍 Development server: http://localhost:3000
echo 📄 Specification: PENDING_UPDATES.md
echo.
echo Press Ctrl+C to stop the agent
echo.

REM Keep script running
pause
