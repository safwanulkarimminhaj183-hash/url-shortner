# LinkShort - URL Shortener (Next.js + MongoDB)

A full-stack URL shortener built with **Next.js (App Router)** and **MongoDB**, completely in **JavaScript (No TypeScript)**.

## Features
- **URL Shortening**: Generates unique short codes or supports custom alphanumeric codes.
- **Dynamic Redirection**: Visiting `http://localhost:3000/:shortCode` automatically redirects to the destination URL.
- **MongoDB Persistence**: Mongoose model with automatic 1-month expiry and click tracking.
- **Single-Command Development**: Full-stack Next.js (no separate backend server needed).

## Getting Started

### 1. Configure MongoDB
Ensure MongoDB is running or specify your MongoDB Atlas connection string in `frontend/.env.local`:
```env
MONGODB_URI=mongodb://localhost:27017/urlshortener
```

### 2. Run the Development Server
From the root project directory:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints
- `POST /api/shorten`: Shortens a URL (`{ originalUrl, customCode? }`)
- `GET /:shortCode`: Redirects to the original URL
- `GET /api/stats/:shortCode`: Retrieves click count and expiry stats
- `GET /api/health`: Health check and database connection status
