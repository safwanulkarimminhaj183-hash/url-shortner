# Development Plan - URL Shortener Project

## Overview
This document outlines the step-by-step development plan for building the URL shortener application with Next.js, Express.js, SQLite, and shadcn/ui.

## Phase 1: Project Setup (Current)

### 1.1 Frontend Setup
- [x] Create frontend directory
- [x] Initialize Next.js with TypeScript, Tailwind CSS, ESLint
- [ ] Install shadcn/ui
- [ ] Configure shadcn/ui components
- [ ] Set up project structure

### 1.2 Backend Setup
- [ ] Create backend directory
- [ ] Initialize Node.js project
- [ ] Install Express.js
- [ ] Install SQLite3
- [ ] Install additional dependencies (cors, dotenv, etc.)
- [ ] Set up project structure

## Phase 2: Backend Development

### 2.1 Database Setup
- [ ] Create database initialization script
- [ ] Define schema with fields:
  - id (primary key)
  - original_url (text)
  - short_code (text, unique, indexed)
  - click_count (integer, default 0)
  - created_at (timestamp)
  - expiry_date (timestamp)
  - is_custom (boolean)
- [ ] Create indexes:
  - idx_short_code on short_code
  - idx_original_url on original_url
  - idx_expiry_date on expiry_date
- [ ] Test database creation

### 2.2 Utility Functions
- [ ] Implement `generateShortCode()` - random alphanumeric 6-8 chars
- [ ] Implement `isShortCodeUnique()` - check against database
- [ ] Implement `validateURL()` - strict validation:
  - Format validation (regex)
  - Protocol check (http/https only)
  - DNS/hostname validation
  - Malicious URL pattern prevention
- [ ] Implement `calculateExpiryDate()` - 1 month from current date

### 2.3 Database Models
- [ ] Create URL model with CRUD operations
- [ ] Implement `findOrCreateURL()` - duplicate detection logic
- [ ] Implement `updateExpiryDate()` - extend expiry on resubmission
- [ ] Implement `incrementClickCount()` - track analytics
- [ ] Implement `findByShortCode()` - with expiry check
- [ ] Implement `deleteExpiredURLs()` - cleanup job

### 2.4 API Endpoints
- [ ] Set up Express server
- [ ] Configure CORS for frontend
- [ ] Implement `POST /api/shorten`:
  - Validate input URL
  - Check if URL already exists
  - If exists: update expiry_date, return existing
  - If new: generate short code, create record
  - Return response with expiryDate and isExisting flag
- [ ] Implement `GET /:shortCode`:
  - Check if short code exists
  - Check if URL is not expired
  - Increment click count
  - Return 301 redirect to original URL
  - Return 404 if expired or not found
- [ ] Implement `GET /api/stats/:shortCode` (optional):
  - Return URL statistics
- [ ] Implement `DELETE /api/cleanup` (optional):
  - Manual cleanup of expired URLs

### 2.5 Error Handling
- [ ] Create error middleware
- [ ] Handle invalid URL format (400)
- [ ] Handle duplicate custom codes (409)
- [ ] Handle short code not found (404)
- [ ] Handle expired URLs (404)
- [ ] Handle server errors (500)
- [ ] Ensure user-friendly error messages

## Phase 3: Frontend Development

### 3.1 UI Components Setup
- [ ] Install required shadcn/ui components:
  - Button
  - Input
  - Card
  - Alert
  - Label
- [ ] Configure component styles

### 3.2 Page Components
- [ ] Create landing page layout
- [ ] Create hero section
- [ ] Create URL input form
- [ ] Create result display area

### 3.3 Custom Components
- [ ] Create `UrlInput` component:
  - Input field with validation
  - Real-time validation feedback
  - Error message display
- [ ] Create `ShortenButton` component:
  - Submit button
  - Loading state
  - Disabled state during submission
- [ ] Create `ResultCard` component:
  - Display shortened URL
  - Copy to clipboard button
  - Display original URL
  - Display expiry date
  - Show if URL was existing
- [ ] Create `ErrorAlert` component:
  - User-friendly error messages
  - Dismiss functionality

### 3.4 State Management
- [ ] Set up URL input state
- [ ] Set up loading state
- [ ] Set up result state
- [ ] Set up error state
- [ ] Implement form validation

### 3.5 API Integration
- [ ] Create API client utility
- [ ] Implement shorten URL function
- [ ] Handle loading states
- [ ] Handle API errors
- [ ] Display success results
- [ ] Implement copy to clipboard

## Phase 4: Integration & Testing

### 4.1 Integration
- [ ] Connect frontend to backend API
- [ ] Test CORS configuration
- [ ] Test end-to-end flow
- [ ] Test on different screen sizes

### 4.2 Testing
- [ ] Write unit tests for utility functions
- [ ] Write unit tests for database operations
- [ ] Write integration tests for API endpoints
- [ ] Write end-to-end tests for user flows
- [ ] Test duplicate URL detection
- [ ] Test expiry extension
- [ ] Test expired URL handling
- [ ] Test edge cases

## Phase 5: Polish & Documentation

### 5.1 Code Quality
- [ ] Add TypeScript types
- [ ] Configure Prettier
- [ ] Run ESLint
- [ ] Fix linting issues
- [ ] Add code comments where needed

### 5.2 UI Polish
- [ ] Improve responsive design
- [ ] Add loading animations
- [ ] Add success/error animations
- [ ] Improve accessibility
- [ ] Test keyboard navigation

### 5.3 Documentation
- [ ] Update README with setup instructions
- [ ] Document API endpoints
- [ ] Document database schema
- [ ] Add deployment notes

## Phase 6: Deployment Prep

### 6.1 Environment Configuration
- [ ] Create .env.example
- [ ] Configure environment variables
- [ ] Set up production build scripts

### 6.2 Build & Test
- [ ] Build frontend for production
- [ ] Test production build
- [ ] Verify all functionality works

## Dependencies

### Frontend
- next
- react
- react-dom
- @types/node
- @types/react
- @types/react-dom
- tailwindcss
- typescript
- eslint
- eslint-config-next
- shadcn/ui components

### Backend
- express
- sqlite3
- cors
- dotenv
- validator (for URL validation)
- dns (for DNS checks - built-in Node.js module)

## Order of Implementation
1. Complete project setup
2. Build backend utilities and database
3. Implement backend API endpoints
4. Build frontend components
5. Integrate frontend with backend
6. Write comprehensive tests
7. Polish and optimize
8. Prepare for deployment
