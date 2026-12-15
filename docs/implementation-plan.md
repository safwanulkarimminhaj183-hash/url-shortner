# URL Shortener Implementation Plan

## Tech Stack
- **Frontend**: Next.js (latest) with shadcn/ui components
- **Styling**: Tailwind CSS (latest)
- **Backend**: Node.js + Express.js
- **Database**: SQLite
- **Architecture**: Monorepo (single repository with frontend and backend)

## Project Structure
```
url-shortner/
├── frontend/              # Next.js application
│   ├── app/              # Next.js app directory
│   ├── components/       # shadcn/ui components
│   ├── lib/              # Utility functions
│   └── public/           # Static assets
├── backend/              # Express.js API
│   ├── src/
│   │   ├── controllers/  # Route handlers
│   │   ├── models/       # Database models
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Validation, error handling
│   │   └── utils/        # Helpers (URL generation, validation)
│   └── database/         # SQLite database
└── docs/                 # Documentation
```

## Implementation Phases

### Phase 1: Project Setup
1. Initialize Next.js project in `frontend/` directory
2. Install shadcn/ui and configure Tailwind CSS
3. Initialize Express.js project in `backend/` directory
4. Set up SQLite database and schema
5. Configure CORS for frontend-backend communication

### Phase 2: Backend Development
1. **Database Schema**
   - Create `urls` table with fields:
     - `id` (primary key)
     - `original_url` (text)
     - `short_code` (unique, indexed)
     - `click_count` (integer, default 0)
     - `created_at` (timestamp)
     - `expiry_date` (timestamp, 1 month from creation/resubmission)
     - `is_custom` (boolean)

2. **URL Generation Utility**
   - Implement random alphanumeric string generator (6-8 characters)
   - Ensure uniqueness check against database

3. **URL Validation**
   - Implement strict validation:
     - Format validation (regex for URL pattern)
     - Protocol check (http/https only)
     - DNS/hostname validation
     - Prevent malicious URL patterns

4. **API Endpoints**
   - `POST /api/shorten` - Create short URL
     - Request: `{ originalUrl, customCode? }`
     - If URL already exists in database:
       - Return existing short URL
       - Update expiry_date to 1 month from current date
     - If URL is new:
       - Generate new short code (or use custom code)
       - Set expiry_date to 1 month from current date
     - Response: `{ shortUrl, shortCode, originalUrl, expiryDate }`
   - `GET /:shortCode` - Redirect to original URL
     - Check if URL is not expired
     - Increment click count
     - Return 301 permanent redirect
     - Return 404 if expired or not found
   - `GET /api/stats/:shortCode` - Get URL statistics (optional)

5. **Error Handling**
   - Invalid URL format → 400 with user-friendly message
   - Duplicate custom code → 409 with message
   - Short code not found → 404 with message
   - Server errors → 500 with user-friendly message

### Phase 3: Frontend Development
1. **Landing Page**
   - Clean, modern UI using shadcn/ui components
   - Hero section with description
   - URL input field with validation feedback
   - Shorten button
   - Result display area for shortened URL
   - Copy to clipboard functionality

2. **Components**
   - `UrlInput` - Input field with validation
   - `ShortenButton` - Submit button with loading state
   - `ResultCard` - Display shortened URL with copy button
   - `ErrorAlert` - User-friendly error messages

3. **State Management**
   - Input state for URL
   - Loading state during API call
   - Result state for shortened URL
   - Error state for validation/API errors

4. **API Integration**
   - Fetch from backend `/api/shorten` endpoint
   - Handle loading states
   - Display errors from backend
   - Show success result

### Phase 4: Integration & Testing
1. **End-to-End Testing**
   - Test URL shortening flow
   - Test custom code functionality
   - Test redirect behavior
   - Test click counting
   - Test error scenarios

2. **Edge Cases**
   - Empty URL input
   - Invalid URL format
   - Duplicate custom codes
   - Non-existent short codes
   - Very long URLs
   - Expired short codes (should return 404)
   - Duplicate original URLs (should return existing with extended expiry)

### Phase 5: Polish & Deployment Prep
1. **UI Polish**
   - Responsive design for mobile/desktop
   - Loading animations
   - Success/error animations
   - Accessibility improvements

2. **Code Quality**
   - Add TypeScript types
   - Code formatting (Prettier)
   - Linting (ESLint)

3. **Cleanup Job (Optional)**
   - Implement scheduled job to clean up expired URLs
   - Can be a cron job or manual cleanup endpoint

## Database Schema
```sql
CREATE TABLE urls (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    original_url TEXT NOT NULL,
    short_code TEXT NOT NULL UNIQUE,
    click_count INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    expiry_date DATETIME NOT NULL,
    is_custom BOOLEAN DEFAULT 0
);

CREATE INDEX idx_short_code ON urls(short_code);
CREATE INDEX idx_original_url ON urls(original_url);
CREATE INDEX idx_expiry_date ON urls(expiry_date);
```

## API Contracts

### POST /api/shorten
**Request:**
```json
{
  "originalUrl": "https://example.com/very-long-url",
  "customCode": "my-custom-code" // optional
}
```

**Success Response (201):**
```json
{
  "shortUrl": "http://localhost:3000/abc123",
  "shortCode": "abc123",
  "originalUrl": "https://example.com/very-long-url",
  "createdAt": "2024-01-01T00:00:00Z",
  "expiryDate": "2024-02-01T00:00:00Z",
  "isExisting": false
}
```

**Success Response (200) - URL already exists:**
```json
{
  "shortUrl": "http://localhost:3000/abc123",
  "shortCode": "abc123",
  "originalUrl": "https://example.com/very-long-url",
  "createdAt": "2024-01-01T00:00:00Z",
  "expiryDate": "2024-02-15T00:00:00Z",
  "isExisting": true
}
```

**Error Response (400):**
```json
{
  "error": "Invalid URL format. Please enter a valid URL starting with http:// or https://"
}
```

**Error Response (409):**
```json
{
  "error": "This custom code is already taken. Please choose another."
}
```

## Key Features Summary
✅ Landing page with URL input
✅ Random alphanumeric short code generation (6-8 chars)
✅ Optional custom short codes
✅ 301 permanent redirects
✅ Basic analytics (click count, creation timestamp)
✅ Strict URL validation
✅ User-friendly error messages
✅ Modern UI with shadcn/ui + Tailwind
✅ Monorepo structure (Next.js + Express in one repo)
✅ Duplicate URL detection (returns existing short URL)
✅ URL expiry system (1 month from creation/resubmission)
✅ Automatic expiry extension on duplicate submission

## Implementation Order
1. Project setup & dependencies
2. Backend database & utilities
3. Backend API endpoints
4. Frontend UI components
5. Frontend-backend integration
6. Testing & polish
