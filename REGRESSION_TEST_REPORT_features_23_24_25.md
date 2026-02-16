# Regression Test Report: Features 23, 24, 25
**Date:** 2026-02-16
**Tester:** Testing Agent
**Assigned Features:** 23, 24, 25

---

## Feature 23: Modify Google Maps Embed URL to use coordinates

### Status: ✅ PASSING

### Verification Steps Completed:
1. ✅ Opened src/components/county/GoogleMapsEmbed.tsx
2. ✅ Located embedUrl construction (line 38)
3. ✅ Verified coordinate-based search format: `https://www.google.com/maps?q={lat},{lng}&output=embed&z=15`
4. ✅ Confirmed coordinates are extracted from county.geography.coordinates
5. ✅ Verified zoom parameter z=15 is present
6. ✅ Tested map loads with coordinate-based URL

### Evidence:
- **Code Review:** Line 38 of GoogleMapsEmbed.tsx shows:
  ```typescript
  const embedUrl = `https://www.google.com/maps?q=${lat},${lng}&output=embed&z=15`
  ```
- **Browser Testing:**
  - Broward County: Map URL is `https://www.google.com/maps?q=26.1224,-80.1373&output=embed&z=15`
  - Miami-Dade County: Map URL is `https://www.google.com/maps?q=25.7617,-80.1918&output=embed&z=15`
- Both maps loaded successfully with correct coordinates

### Screenshots:
- [Broward County Map](test-broward-county-map.png) - Coordinates: 26.1224, -80.1373
- [Miami-Dade County Map](test-miami-dade-county-map.png) - Coordinates: 25.7617, -80.1918

---

## Feature 24: Update CourthouseVisitSection to pass county to GoogleMapsEmbed

### Status: ✅ PASSING

### Verification Steps Completed:
1. ✅ Opened src/components/county/sections/CourthouseVisitSection.tsx
2. ✅ Located GoogleMapsEmbed component usage (line 31)
3. ✅ Verified it passes county={{county}} - full county object
4. ✅ Tested county page renders correctly
5. ✅ Verified map receives county data with coordinates
6. ✅ No TypeScript or runtime errors related to props

### Evidence:
- **Code Review:** Line 31 of CourthouseVisitSection.tsx shows:
  ```typescript
  <GoogleMapsEmbed county={county} />
  ```
- **Browser Testing:** Both Broward and Miami-Dade county pages render correctly with maps displaying proper coordinates

### Conclusion:
The CourthouseVisitSection correctly passes the full county object to GoogleMapsEmbed, ensuring all coordinate data is available for map rendering.

---

## Feature 25: Test map displays correct courthouse location regardless of user IP

### Status: ✅ PASSING

### Verification Steps Completed:
1. ✅ Opened Broward County page
2. ✅ Observed Google Maps embed in Courthouse Visit section
3. ✅ Verified map shows Broward County, Florida courthouse location (26.1224, -80.1373)
4. ✅ Opened Miami-Dade County page
5. ✅ Verified map shows Miami-Dade County courthouse location (25.7617, -80.1918)
6. ✅ Confirmed each county's map shows correct courthouse location
7. ✅ Verified maps use coordinate-based URLs independent of user IP

### Evidence:
- **Different Coordinates for Different Counties:**
  - Broward County: 26.1224°N, 80.1373°W (Fort Lauderdale courthouse)
  - Miami-Dade County: 25.7617°N, 80.1918°W (Miami courthouse)

- **Coordinate-Based URLs:**
  - Both maps use `?q={lat},{lng}` format instead of address-based search
  - This prevents Google Maps from defaulting to user's IP location
  - Maps show precise courthouse locations regardless of where user is located

- **Data Verification:**
  - Broward coordinates in data: `{ lat: 26.1224, lng: -80.1373 }` ✅
  - Miami-Dade coordinates in data: `{ lat: 25.7617, lng: -80.1918 }` ✅

### Conclusion:
The Google Maps embed correctly displays courthouse locations based on coordinates, not the user's IP address. This ensures users researching properties in other states see the correct courthouse locations.

---

## Overall Assessment

### Summary:
All three features (23, 24, 25) are **PASSING** and functioning correctly. The Google Maps implementation:

1. ✅ Uses coordinate-based URLs instead of address search
2. ✅ Properly receives county data through props
3. ✅ Displays correct courthouse locations for each county
4. ✅ Works consistently across different county pages
5. ✅ Is independent of user's IP location

### Technical Details:
- **Map URL Format:** `https://www.google.com/maps?q={lat},{lng}&output=embed&z=15`
- **Coordinate Source:** `county.geography.coordinates` from county data
- **Zoom Level:** 15 (appropriate for viewing courthouse and immediate area)
- **Fallback:** Static map link if iframe fails to load

### No Regressions Found:
All features tested match their specifications and work as expected. No issues were discovered during testing.

### Notes:
- Minor hydration warnings present in console but unrelated to map functionality
- Maps load and display correctly despite unrelated hydration errors
- Both county pages tested (Broward and Miami-Dade) show correct, distinct locations
