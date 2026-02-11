#!/bin/bash

# Database Setup and Verification Script
# This script helps set up and verify the historical_recoveries database table

echo "🔍 Riverview Assets Recovery - Database Setup Script"
echo "======================================================"
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "❌ ERROR: .env.local file not found!"
    echo "📝 Please create .env.local from .env.local.example"
    exit 1
fi

# Source environment variables
echo "📋 Loading environment variables..."
source .env.local

# Check if POSTGRES_URL is set
if [ -z "$POSTGRES_URL" ]; then
    echo "❌ ERROR: POSTGRES_URL not set in .env.local"
    exit 1
fi

echo "✅ Environment variables loaded"
echo ""

# Menu
echo "Please choose an option:"
echo "1) Check if historical_recoveries table exists"
echo "2) Create historical_recoveries table"
echo "3) Seed historical_recoveries table with sample data"
echo "4) Run full setup (create + seed)"
echo "5) Exit"
echo ""
read -p "Enter option [1-5]: " option

case $option in
    1)
        echo ""
        echo "🔍 Checking table..."
        node check-historical-recoveries.mjs
        ;;
    2)
        echo ""
        echo "📝 Creating table..."
        psql "$POSTGRES_URL" -f migrations/004_create_historical_recoveries.sql
        echo ""
        echo "✅ Table created successfully!"
        echo ""
        echo "📝 Next step: Run option 3 to seed the table with data"
        ;;
    3)
        echo ""
        echo "📝 Seeding table with sample data..."
        psql "$POSTGRES_URL" -f migrations/004_seed_historical_recoveries.sql
        echo ""
        echo "✅ Table seeded successfully!"
        echo ""
        echo "🎉 Your homepage should now display recovery data!"
        ;;
    4)
        echo ""
        echo "🚀 Running full setup..."
        echo ""
        echo "Step 1: Creating table..."
        psql "$POSTGRES_URL" -f migrations/004_create_historical_recoveries.sql
        echo ""
        echo "Step 2: Seeding table..."
        psql "$POSTGRES_URL" -f migrations/004_seed_historical_recoveries.sql
        echo ""
        echo "✅ Full setup complete!"
        echo ""
        echo "🎉 Your homepage should now display recovery data!"
        ;;
    5)
        echo "👋 Goodbye!"
        exit 0
        ;;
    *)
        echo "❌ Invalid option"
        exit 1
        ;;
esac

echo ""
echo "======================================================"
echo "✨ Done! You can now start the dev server:"
echo "   npm run dev"
echo ""
echo "Then visit: http://localhost:3000/"
echo "======================================================"
