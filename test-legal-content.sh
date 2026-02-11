#!/bin/bash

# Test for state-specific legal statutes and procedures

BASE_URL="http://localhost:3000"

echo "========================================="
echo "STATE-SPECIFIC LEGAL CONTENT VERIFICATION"
echo "========================================="
echo ""

# Test Georgia
echo "1. GEORGIA (Fulton County)"
CONTENT=$(curl -s "$BASE_URL/counties/fulton")
if echo "$CONTENT" | grep -q "GA Code\|Georgia Code"; then
  echo "✅ Georgia statute reference found"
  echo "$CONTENT" | grep -o "GA Code §[^<]*" | head -1
else
  echo "❌ No Georgia statute reference"
fi
echo ""

# Test Alabama
echo "2. ALABAMA (Mobile County)"
CONTENT=$(curl -s "$BASE_URL/counties/mobile")
if echo "$CONTENT" | grep -q "AL Code\|Alabama Code"; then
  echo "✅ Alabama statute reference found"
  echo "$CONTENT" | grep -o "AL Code §[^<]*" | head -1
else
  echo "❌ No Alabama statute reference"
fi
echo ""

# Test North Carolina
echo "3. NORTH CAROLINA (Wake County)"
CONTENT=$(curl -s "$BASE_URL/counties/wake")
if echo "$CONTENT" | grep -q "NC GS\|N.C.G.S\|North Carolina General Statutes"; then
  echo "✅ North Carolina statute reference found"
  echo "$CONTENT" | grep -o "NC GS §[^<]*\|N.C.G.S. §[^<]*" | head -1
else
  echo "❌ No North Carolina statute reference"
fi
echo ""

# Test Tennessee
echo "4. TENNESSEE (Davidson County)"
CONTENT=$(curl -s "$BASE_URL/counties/davidson")
if echo "$CONTENT" | grep -q "TN Code\|Tennessee Code"; then
  echo "✅ Tennessee statute reference found"
  echo "$CONTENT" | grep -o "TN Code §[^<]*" | head -1
else
  echo "❌ No Tennessee statute reference"
fi
echo ""

# Test California
echo "5. CALIFORNIA (Los Angeles County)"
CONTENT=$(curl -s "$BASE_URL/counties/los-angeles")
if echo "$CONTENT" | grep -q "CA Code\|California Code"; then
  echo "✅ California statute reference found"
  echo "$CONTENT" | grep -o "CA Code §[^<]*" | head -1
else
  echo "❌ No California statute reference"
fi
echo ""

# Test Colorado
echo "6. COLORADO (Denver County)"
CONTENT=$(curl -s "$BASE_URL/counties/denver")
if echo "$CONTENT" | grep -q "CO Code\|Colorado Code"; then
  echo "✅ Colorado statute reference found"
  echo "$CONTENT" | grep -o "CO Code §[^<]*" | head -1
else
  echo "❌ No Colorado statute reference"
fi
echo ""

# Test Louisiana
echo "7. LOUISIANA (Orleans Parish)"
CONTENT=$(curl -s "$BASE_URL/counties/orleans")
if echo "$CONTENT" | grep -q "LA Code\|Louisiana Code\|Louisiana Statute"; then
  echo "✅ Louisiana statute reference found"
  echo "$CONTENT" | grep -o "LA Code §[^<]*\|Louisiana Statute[^<]*" | head -1
else
  echo "❌ No Louisiana statute reference"
fi
echo ""

# Test Virginia
echo "8. VIRGINIA (Fairfax County)"
CONTENT=$(curl -s "$BASE_URL/counties/fairfax")
if echo "$CONTENT" | grep -q "VA Code\|Virginia Code"; then
  echo "✅ Virginia statute reference found"
  echo "$CONTENT" | grep -o "VA Code §[^<]*" | head -1
else
  echo "❌ No Virginia statute reference"
fi
echo ""

# Test South Carolina
echo "9. SOUTH CAROLINA (Richland County)"
CONTENT=$(curl -s "$BASE_URL/counties/richland")
if echo "$CONTENT" | grep -q "SC Code\|South Carolina Code"; then
  echo "✅ South Carolina statute reference found"
  echo "$CONTENT" | grep -o "SC Code §[^<]*" | head -1
else
  echo "❌ No South Carolina statute reference"
fi
echo ""

# Test Ohio
echo "10. OHIO (Franklin County)"
CONTENT=$(curl -s "$BASE_URL/counties/franklin")
if echo "$CONTENT" | grep -q "OH Code\|Ohio Code\|O.R.C\."; then
  echo "✅ Ohio statute reference found"
  echo "$CONTENT" | grep -o "OH Code §[^<]*\|O.R.C. §[^<]*" | head -1
else
  echo "❌ No Ohio statute reference"
fi
echo ""

echo "========================================="
echo "SUMMARY"
echo "========================================="
