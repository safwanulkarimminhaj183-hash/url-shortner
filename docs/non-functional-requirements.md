# Non-Functional Requirements

## User Experience

### NFR-1: User Interface Quality
- The application shall provide a good user experience for displaying shortened URLs.

## Architecture Constraints

### NFR-2: Technology Stack
- Frontend: Next.js (latest version)
- Backend: Node.js and Express.js
- Database: SQLite
- UI Components: shadcn/ui
- Styling: Tailwind CSS (latest version)

### NFR-3: Full-Stack Architecture
- The application shall follow a full-stack architecture pattern with separate frontend and backend layers.

## Implicit Requirements (To be Confirmed)

### NFR-4: Performance
- TBD: Response time requirements for URL shortening operations

### NFR-5: Security
- TBD: URL validation requirements
- TBD: Protection against malicious URLs

### NFR-6: Data Persistence
- Shortened URLs shall have a 1-month expiry from creation or last resubmission
- Expired URLs shall be cleaned up or marked as inactive

### NFR-7: Scalability
- TBD: Expected user load and concurrent requests

### NFR-8: Error Handling
- TBD: Error handling and user feedback mechanisms
