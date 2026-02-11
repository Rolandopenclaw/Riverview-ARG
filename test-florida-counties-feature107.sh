#!/bin/bash

# Test script for Feature #107: Florida County Page Redesign Testing
# Tests the new redesign on all 28 Florida county pages

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Array of 28 Florida counties to test
counties=(
  "alachua"
  "brevard"
  "broward"
  "collier"
  "duval"
  "flagler"
  "hendry"
  "hillsborough"
  "highlands"
  "lake"
  "lee"
  "manatee"
  "marion"
  "miami-dade"
  "monroe"
  "okaloosa"
  "orange"
  "osceola"
  "palm-beach"
  "pasco"
  "pinellas"
  "polk"
  "santa-rosa"
  "sarasota"
  "seminole"
  "st-johns"
  "st-lucie"
  "volusia"
)

# Counter
total=28
passed=0
failed=0

echo "================================"
echo "Feature #107 Test Execution"
echo "Testing $total Florida county pages"
echo "================================"
echo ""

# Loop through all counties
for county in "${counties[@]}"; do
  echo -n "Testing $county... "

  # Make HTTP request and check status
  status=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:3001/counties/$county")

  if [ "$status" -eq 200 ]; then
    echo -e "${GREEN}✓ PASS${NC} (HTTP $status)"
    ((passed++))
  else
    echo -e "${RED}✗ FAIL${NC} (HTTP $status)"
    ((failed++))
  fi
done

echo ""
echo "================================"
echo "Test Results Summary"
echo "================================"
echo -e "Total:  $total"
echo -e "${GREEN}Passed: $passed${NC}"
echo -e "${RED}Failed: $failed${NC}"
echo ""

if [ $failed -eq 0 ]; then
  echo -e "${GREEN}All tests passed!${NC}"
  exit 0
else
  echo -e "${RED}Some tests failed!${NC}"
  exit 1
fi
