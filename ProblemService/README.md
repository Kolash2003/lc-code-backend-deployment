# ProblemService

`ProblemService` is the catalog service for the platform. It stores LeetCode-style problem statements, difficulty levels, descriptions, editorial content, and the test cases used later by the evaluation pipeline.

## Responsibilities

- Expose CRUD APIs for coding problems (protected by JWT role-based access validation at the API gateway/routing layer).
- Store problem metadata and test cases in MongoDB.
- Sanitize markdown-based `description` and `editorial` fields before persistence.

## Tech Stack

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- Zod for request validation
- Winston with daily rotating log files

## Default Runtime Configuration

The service loads environment variables from `.env`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4002` | HTTP port |
| `DB_URL` | `mongodb://localhost:27017/lc_problem_db` | MongoDB connection string |

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env`:
   ```env
   PORT=4002
   DB_URL=mongodb://localhost:27017/lc_problem_db
   ```

3. Start the service:
   ```bash
   npm run dev
   ```

The server connects to MongoDB on startup.

## API Surface

Exposed through Nginx gateway at `/api/v1/problems/*`:

- `POST /` - Create a new problem (Admin-only)
- `GET /` - List all problems
- `GET /:id` - Retrieve problem details by ID
- `PUT /:id` - Update a problem by ID (Admin-only)
- `DELETE /:id` - Delete a problem by ID (Admin-only)
- `GET /difficulty/:difficulty` - Filter problems by difficulty
- `GET /search/:query` - Search problems by keyword

## Logging

Logs go to:
- Console
- `logs/%DATE%-app.log`
