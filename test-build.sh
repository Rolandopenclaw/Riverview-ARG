#!/bin/bash

# Test build script for subdomain middleware
cd "$(dirname "$0")"
echo "Current directory: $(pwd)"
echo "Running build..."
npm run build
