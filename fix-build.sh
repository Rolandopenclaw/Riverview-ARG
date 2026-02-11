#!/bin/bash

# OpenTelemetry Vendor Chunk Error Fix Script
# This script performs a complete cleanup and restart of Next.js dev server

set -e  # Exit on error

echo "🔧 Fixing OpenTelemetry Vendor Chunk Error..."
echo "============================================="
echo ""

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Kill any running Next.js processes
echo -e "${YELLOW}Step 1: Stopping any running Next.js processes...${NC}"
if lsof -ti:3000 >/dev/null 2>&1; then
    lsof -ti:3000 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✓ Killed processes on port 3000${NC}"
else
    echo -e "${GREEN}✓ No processes running on port 3000${NC}"
fi
echo ""

# Step 2: Clean Next.js build cache
echo -e "${YELLOW}Step 2: Cleaning Next.js build cache...${NC}"
if [ -d ".next" ]; then
    rm -rf .next
    echo -e "${GREEN}✓ Removed .next directory${NC}"
else
    echo -e "${GREEN}✓ No .next directory found${NC}"
fi
echo ""

# Step 3: Clean node modules cache
echo -e "${YELLOW}Step 3: Cleaning node_modules cache...${NC}"
if [ -d "node_modules/.cache" ]; then
    rm -rf node_modules/.cache
    echo -e "${GREEN}✓ Removed node_modules/.cache directory${NC}"
else
    echo -e "${GREEN}✓ No node_modules/.cache directory found${NC}"
fi
echo ""

# Step 4: Clean additional cache directories
echo -e "${YELLOW}Step 4: Cleaning additional cache directories...${NC}"
if [ -d ".cache" ]; then
    rm -rf .cache
    echo -e "${GREEN}✓ Removed .cache directory${NC}"
fi

if [ -d "~/.next-cache" ]; then
    rm -rf ~/.next-cache
    echo -e "${GREEN}✓ Removed ~/.next-cache directory${NC}"
fi
echo ""

# Step 5: Optional - Clear npm cache
echo -e "${YELLOW}Step 5: Optional - Clear npm cache...${NC}"
read -p "Clear npm cache? This may take a moment. (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    npm cache clean --force
    echo -e "${GREEN}✓ Cleared npm cache${NC}"
fi
echo ""

# Step 6: Start dev server
echo -e "${YELLOW}Step 6: Starting Next.js development server...${NC}"
echo ""
echo -e "${GREEN}=============================================${NC}"
echo -e "${GREEN}✨ Cleanup complete! Starting dev server...${NC}"
echo -e "${GREEN}=============================================${NC}"
echo ""
echo "Server will be available at: http://localhost:3000/"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start dev server
npm run dev
