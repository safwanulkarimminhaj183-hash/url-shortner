# Testing Plan - URL Shortener Project

## Overview
This document outlines the comprehensive testing strategy for the URL shortener application, focusing on the specific requirements: duplicate URL handling, expiry extension, and expiry checking.

## Test Categories

### 1. Unit Tests - Backend Utilities

#### 1.1 URL Generation
- [ ] Test `generateShortCode()` generates 6-8 character strings
- [ ] Test generated codes are alphanumeric only
- [ ] Test uniqueness check function
- [ ] Test collision handling (edge case)

#### 1.2 URL Validation
- [ ] Test valid http URLs pass validation
- [ ] Test valid https URLs pass validation
- [ ] Test invalid protocol (ftp, file, etc.) fails
- [ ] Test malformed URLs fail
- [ ] Test empty URLs fail
- [ ] Test URLs without protocol fail
- [ ] Test DNS validation for valid domains
- [ ] Test DNS validation for invalid domains
- [ ] Test malicious URL patterns are blocked
- [ ] Test XSS attempts in URLs are blocked

#### 1.3 Expiry Date Calculation
- [ ] Test expiry is exactly 1 month from current date
- [ ] Test expiry calculation with different timezones
- [ ] Test expiry format is correct ISO string

### 2. Unit Tests - Database Operations

#### 2.1 URL Creation
- [ ] Test creating new URL record
- [ ] Test all fields are saved correctly
- [ ] Test default values (click_count = 0, is_custom = false)
- [ ] Test created_at timestamp is set
- [ ] Test expiry_date is set correctly

#### 2.2 Duplicate Detection
- [ ] Test finding existing URL by original_url
- [ ] Test returns null when URL doesn't exist
- [ ] Test case sensitivity of original_url comparison
- [ ] Test trailing slash handling in URLs

#### 2.3 Expiry Update
- [ ] Test updating expiry_date of existing record
- [ ] Test expiry_date is extended to 1 month from current date
- [ ] Test other fields remain unchanged

#### 2.4 Click Count
- [ ] Test incrementing click_count
- [ ] Test click_count starts at 0
- [ ] Test click_count increments correctly

#### 2.5 Finding by Short Code
- [ ] Test finding URL by short_code
- [ ] Test returns null if not found
- [ ] Test includes expiry check

#### 2.6 Cleanup
- [ ] Test deleting expired URLs
- [ ] Test only expired URLs are deleted
- [ ] Test non-expired URLs are not deleted

### 3. Integration Tests - API Endpoints

#### 3.1 POST /api/shorten - New URL
- [ ] Test successful creation of new short URL
- [ ] Test response includes: shortUrl, shortCode, originalUrl, createdAt, expiryDate, isExisting
- [ ] Test isExisting is false for new URLs
- [ ] Test short code is 6-8 characters
- [ ] Test expiryDate is 1 month from creation
- [ ] Test 201 status code is returned

#### 3.2 POST /api/shorten - Duplicate URL
- [ ] Test submitting same URL twice returns existing short code
- [ ] Test isExisting is true for duplicate URLs
- [ ] Test expiryDate is extended to 1 month from resubmission
- [ ] Test original short code is preserved
- [ ] Test click_count is not reset
- [ ] Test 200 status code is returned (not 201)

#### 3.3 POST /api/shorten - Custom Code
- [ ] Test successful creation with custom code
- [ ] Test custom code is used instead of generated
- [ ] Test is_custom flag is set to true
- [ ] Test duplicate custom code returns 409 error
- [ ] Test error message is user-friendly

#### 3.4 POST /api/shorten - Invalid Input
- [ ] Test empty URL returns 400 error
- [ ] Test invalid URL format returns 400 error
- [ ] Test invalid protocol returns 400 error
- [ ] Test error messages are user-friendly

#### 3.5 GET /:shortCode - Valid Non-Expired
- [ ] Test successful redirect to original URL
- [ ] Test 301 status code is returned
- [ ] Test click_count is incremented
- [ ] Test Location header is set correctly

#### 3.6 GET /:shortCode - Valid but Expired
- [ ] Test expired URL returns 404
- [ ] Test user-friendly error message
- [ ] Test click_count is NOT incremented
- [ ] Test no redirect occurs

#### 3.7 GET /:shortCode - Not Found
- [ ] Test non-existent short code returns 404
- [ ] Test user-friendly error message

#### 3.8 GET /api/stats/:shortCode - Valid
- [ ] Test statistics are returned
- [ ] Test includes: originalUrl, clickCount, createdAt, expiryDate
- [ ] Test 200 status code

#### 3.9 DELETE /api/cleanup - Optional
- [ ] Test expired URLs are deleted
- [ ] Test count of deleted URLs is returned
- [ ] Test non-expired URLs are preserved

### 4. Integration Tests - Frontend

#### 4.1 URL Input Component
- [ ] Test input field accepts valid URLs
- [ ] Test validation shows error for invalid URLs
- [ ] Test validation shows error for empty input
- [ ] Test error messages are user-friendly

#### 4.2 Shorten Button
- [ ] Test button is enabled with valid input
- [ ] Test button is disabled with invalid input
- [ ] Test button shows loading state during API call
- [ ] Test button is disabled during loading

#### 4.3 Result Card
- [ ] Test shortened URL is displayed correctly
- [ ] Test original URL is displayed
- [ ] Test expiry date is displayed
- [ ] Test "existing" indicator is shown when appropriate
- [ ] Test copy to clipboard functionality works
- [ ] Test copy button shows feedback

#### 4.4 Error Alert
- [ ] Test error messages are displayed
- [ ] Test alert can be dismissed
- [ ] Test different error types show appropriate messages

#### 4.5 End-to-End Flow
- [ ] Test complete flow: input → submit → see result
- [ ] Test flow with duplicate URL: input → submit → see existing result
- [ ] Test flow with invalid URL: input → submit → see error
- [ ] Test flow with custom code: input + custom → submit → see result
- [ ] Test flow with expired URL: submit expired code → see 404

### 5. Edge Case Tests

#### 5.1 URL Edge Cases
- [ ] Test very long URLs (>2000 characters)
- [ ] Test URLs with special characters
- [ ] Test URLs with query parameters
- [ ] Test URLs with fragments
- [ ] Test URLs with authentication
- [ ] Test internationalized domain names (IDN)
- [ ] Test URLs with trailing slashes
- [ ] Test URLs without trailing slashes

#### 5.2 Short Code Edge Cases
- [ ] Test short code collision (unlikely but possible)
- [ ] Test custom code with special characters (should fail)
- [ ] Test custom code that's too short
- [ ] Test custom code that's too long

#### 5.3 Expiry Edge Cases
- [ ] Test URL exactly at expiry boundary
- [ ] Test URL just before expiry
- [ ] Test URL just after expiry
- [ ] Test timezone handling for expiry

#### 5.4 Concurrent Requests
- [ ] Test simultaneous requests for same URL
- [ ] Test race condition handling
- [ ] Test database locking if needed

#### 5.5 Performance
- [ ] Test response time for URL shortening
- [ ] Test response time for redirect
- [ ] Test with database containing many records
- [ ] Test duplicate detection performance with many records

### 6. Security Tests

#### 6.1 Input Validation
- [ ] Test SQL injection attempts are blocked
- [ ] Test XSS attempts in URLs are blocked
- [ ] Test CSRF protection (if applicable)
- [ ] Test rate limiting (if implemented)

#### 6.2 URL Safety
- [ ] Test malicious URL patterns are blocked
- [ ] Test javascript: protocol is blocked
- [ ] Test data: protocol is blocked
- [ ] Test file: protocol is blocked
- [ ] Test local IP addresses (if needed)

### 7. Cross-Browser Tests
- [ ] Test in Chrome
- [ ] Test in Firefox
- [ ] Test in Safari
- [ ] Test in Edge
- [ ] Test on mobile browsers

### 8. Accessibility Tests
- [ ] Test keyboard navigation
- [ ] Test screen reader compatibility
- [ ] Test color contrast
- [ ] Test focus states

## Test Execution Order

### Phase 1: Backend Unit Tests
1. URL generation utilities
2. URL validation utilities
3. Expiry date calculation
4. Database operations
5. Model functions

### Phase 2: Backend Integration Tests
1. POST /api/shorten - new URLs
2. POST /api/shorten - duplicate URLs
3. POST /api/shorten - custom codes
4. POST /api/shorten - invalid input
5. GET /:shortCode - valid redirects
6. GET /:shortCode - expired URLs
7. GET /:shortCode - not found
8. Optional endpoints

### Phase 3: Frontend Unit Tests
1. Component rendering
2. Component state
3. Component interactions

### Phase 4: Frontend Integration Tests
1. API integration
2. End-to-end user flows
3. Error handling

### Phase 5: Edge Case & Security Tests
1. URL edge cases
2. Short code edge cases
3. Expiry edge cases
4. Security scenarios

### Phase 6: Cross-Browser & Accessibility
1. Browser compatibility
2. Accessibility features

## Test Tools

### Backend
- Jest or Mocha for unit tests
- Supertest for API integration tests
- SQLite in-memory database for testing

### Frontend
- Jest + React Testing Library for component tests
- Playwright or Cypress for E2E tests

## Success Criteria

All tests must pass before the implementation is considered complete:
- ✅ All unit tests pass
- ✅ All integration tests pass
- ✅ All edge case tests pass
- ✅ All security tests pass
- ✅ Duplicate URL detection works correctly
- ✅ Expiry extension works correctly
- ✅ Expired URL handling works correctly
- ✅ User-friendly error messages are displayed
- ✅ No critical security vulnerabilities
