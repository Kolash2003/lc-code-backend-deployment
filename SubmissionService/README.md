# SubmissionService

`SubmissionService` accepts code runs and submissions, persists submissions, validates that the referenced problem exists, and pushes evaluation jobs to Redis/BullMQ for asynchronous execution by `EvaluationService`.

## Responsibilities

- Accept new code execution requests (runs and submissions) through HTTP.
- Distinguish between code "Runs" (isSubmit = false) and "Submissions" (isSubmit = true).
- Validate language, code block, and required fields.
- Verify the problem exists by calling `ProblemService`.
- Save submissions in MongoDB (only persists actual submissions, code runs are processed transiently and cleaned up or flagged as `isSubmit: false`).
- Publish evaluation jobs to the shared Redis queue `submissionQueue`.
- Expose APIs to fetch, delete, and update submission state.

## Tech Stack

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- Redis
- BullMQ
- Axios
- Zod
- Winston

## Default Runtime Configuration

The service loads environment variables from `.env`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4003` | HTTP port |
| `DB_URI` | `mongodb://localhost:27017/lc_submission_db` | MongoDB connection string |
| `PROBLEM_SERVICE` | `http://localhost:4002/api/v1` | Base URL used to fetch problem details |
| `REDIS_HOST` | `localhost` | Redis host |
| `REDIS_PORT` | `6379` | Redis port |

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env`:
   ```env
   PORT=4003
   DB_URI=mongodb://localhost:27017/lc_submission_db
   PROBLEM_SERVICE=http://localhost:4002/api/v1
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

3. Start the service:
   ```bash
   npm run dev
   ```

Make sure MongoDB, Redis, and `ProblemService` are already reachable.

## API Surface

Exposed through Nginx gateway at `/api/v1/submissions/*`:

- `POST /` - Submit or run code. Body:
  ```json
  {
    "problemId": "problem-id",
    "code": "source code content",
    "language": "python",
    "isSubmit": true
  }
  ```
- `GET /:id` - Retrieve status and output for a submission.
- `GET /problem/:problemId` - Retrieve all submissions for a problem by current user.
- `PUT /:id` - Update status and verdicts (called by EvaluationService callback).
- `DELETE /:id` - Delete a submission.

## Logging

Logs go to:
- Console
- `logs/%DATE%-app.log`
