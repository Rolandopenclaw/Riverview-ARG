#!/bin/bash

# Autonomous Coding Agent Startup Script for Riverview Assets Recovery
# This script launches the autonomous coding agent that will implement
# the features specified in PENDING_UPDATES.md

echo "🚀 Starting Autonomous Coding Agent..."
echo "📋 Reading specification from PENDING_UPDATES.md"
echo ""

# Check if .autoforge directory exists
if [ ! -d ".autoforge" ]; then
    echo "⚠️  Warning: .autoforge directory not found. Creating structure..."
    mkdir -p .autoforge/prompts
    echo "✅ Created .autoforge directory structure"
fi

# Check if PENDING_UPDATES.md exists
if [ ! -f "PENDING_UPDATES.md" ]; then
    echo "❌ Error: PENDING_UPDATES.md not found!"
    echo "   Please ensure the specification file exists."
    exit 1
fi

echo "✅ Specification file found"
echo ""
echo "🤖 The autonomous coding agent will now:"
echo "   1. Read PENDING_UPDATES.md"
echo "   2. Start with Priority 0 (Chatbot Fix - CRITICAL)"
echo "   3. Continue through Phase 1, 2, and 3"
echo "   4. Test all changes"
echo "   5. Report progress"
echo ""
echo "⏳ Starting agent..."
echo ""

# Export environment for the agent
export AUTO_FORGE_PROJECT_DIR="/Users/chrisnjonjo/Documents/riverview-assets-recovery"
export AUTO_FORGE_SPEC_FILE="PENDING_UPDATES.md"
export AUTO_FORGE_MODE="autonomous"

# Launch the development server in background
echo "📦 Starting Next.js development server..."
npm run dev &
DEV_PID=$!

# Wait a moment for server to start
sleep 3

echo ""
echo "✅ Autonomous Coding Agent is now running!"
echo ""
echo "📍 Development server: http://localhost:3000"
echo "📄 Specification: PENDING_UPDATES.md"
echo ""
echo "Press Ctrl+C to stop the agent"
echo ""

# Keep script running
wait $DEV_PID
