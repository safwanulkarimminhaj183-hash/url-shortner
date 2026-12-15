# Functional Requirements

## User Interface Features

### FR-1: Landing Page
- The application shall provide a landing page/home page where users can access the URL shortening service.

### FR-2: URL Input
- The application shall provide an input field where users can enter the URL they want to shorten.

### FR-3: URL Submission
- The application shall provide a submit button/mechanism to process and shorten the entered URL.

### FR-4: Shortened URL Display
- The application shall display the processed/shortened URL to the user with a good user experience.

## Architecture Requirements

### FR-5: Frontend Framework
- The application shall use Next.js (latest version) for the frontend implementation.

### FR-6: Backend Framework
- The application shall use Node.js and Express.js for the backend API.

### FR-7: Database
- The application shall use SQLite as the database for storing URL mappings.

## Integration Requirements

### FR-8: Full-Stack Integration
- The frontend and backend shall be integrated to provide a seamless URL shortening service.

## Data Management Requirements

### FR-9: Duplicate URL Handling
- When a user submits a URL that already exists in the database, the application shall return the existing shortened URL instead of creating a new one.

### FR-10: URL Expiry Extension
- When an existing URL is resubmitted, the application shall extend its expiry date to 1 month from the current date.
