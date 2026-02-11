#!/bin/bash

# Test county pages from remaining 10 target states
# States: GA, AL, NC, TN, CA, CO, LA, VA, SC, OH

BASE_URL="http://localhost:3000"

# Array of test counties (one from each state)
declare -a TEST_COUNTIES=(
  "counties/fulton:Georgia:Fulton County"
  "counties/mobile:Alabama:Mobile County"
  "counties/wake:North Carolina:Wake County"
  "counties/davidson:Tennessee:Davidson County"
  "counties/los-angeles:California:Los Angeles County"
  "counties/denver:Colorado:Denver County"
  "counties/orleans:Louisiana:Orleans Parish"
  "counties/fairfax:Virginia:Fairfax County"
  "counties/richland:South Carolina:Richland County"
  "counties/franklin:Ohio:Franklin County"
)

echo "=================================="
echo "COUNTY PAGE REDESIGN TEST REPORT"
echo "Testing: 10 target states"
echo "Server: $BASE_URL"
echo "=================================="
echo ""

PASS=0
FAIL=0

for county_test in "${TEST_COUNTIES[@]}"; do
  IFS=':' read -r path state county <<< "$county_test"
  
  echo "Testing: $county ($state)"
  echo "Path: /$path"
  
  # Check if page loads (HTTP 200)
  HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" "$BASE_URL/$path")
  
  if [ "$HTTP_CODE" -eq 200 ]; then
    echo "✅ HTTP Status: $HTTP_CODE (OK)"
    
    # Check for key elements in HTML
    PAGE_CONTENT=$(curl -s "$BASE_URL/$path")
    
    # Check for county name in title
    if echo "$PAGE_CONTENT" | grep -q "$county"; then
      echo "✅ County name found in page"
      ((PASS++))
    else
      echo "❌ County name NOT found in page"
      ((FAIL++))
    fi
    
    # Check for state-specific content (legal statutes, procedures)
    if echo "$PAGE_CONTENT" | grep -qi "deadline\|statute\|court\|GA Code\|AL Code\|NC GS\|TN Code\|CA Code\|CO Code\|LA Code\|VA Code\|SC Code\|OH Code"; then
      echo "✅ State-specific legal content found"
    else
      echo "⚠️  Warning: Limited legal content found"
    fi
    
    # Check for redesigned layout elements (sidebar, clerk card, etc.)
    if echo "$PAGE_CONTENT" | grep -q "clerk-card\|clerk-name\|clerk-detail"; then
      echo "✅ Redesigned clerk card styling detected"
    else
      echo "❌ Clerk card styling NOT found"
    fi
    
    # Check for breadcrumbs
    if echo "$PAGE_CONTENT" | grep -q "Breadcrumb"; then
      echo "✅ Breadcrumb navigation present"
    else
      echo "⚠️  Breadcrumbs not detected"
    fi
    
    # Check for responsive meta tags
    if echo "$PAGE_CONTENT" | grep -q "viewport"; then
      echo "✅ Responsive viewport configured"
    else
      echo "❌ Viewport meta tag missing"
    fi
    
  else
    echo "❌ HTTP Status: $HTTP_CODE (FAILED)"
    ((FAIL++))
  fi
  
  echo ""
done

echo "=================================="
echo "TEST SUMMARY"
echo "=================================="
echo "Total Tests: $((PASS + FAIL))"
echo "Passed: $PASS"
echo "Failed: $FAIL"
echo "Success Rate: $(( PASS * 100 / (PASS + FAIL) ))%"
echo "=================================="
