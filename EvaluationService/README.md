# EvaluationService

`EvaluationService` is the asynchronous judge. It consumes submission jobs from Redis, runs submitted code against the problem test cases inside Docker containers, measures execution time and memory usage, computes the final verdict, and updates `SubmissionService`.

## Responsibilities

- Start BullMQ workers
- Consume jobs from `submissionQueue`
- Run user code inside isolated Docker containers
- Collect exact execution time and memory usage metrics for each test case
- Compare program output against expected test case output
- Derive final verdicts
- Push verdicts along with execution statistics back to `SubmissionService`

## Tech Stack

- Node.js
- TypeScript
- Express 5
- Redis
- BullMQ
- Docker via `dockerode`
- Axios
- Winston

## Default Runtime Configuration

The service loads environment variables from `.env`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4004` | HTTP port |
| `SUBMISSION_SERVICE` | `http://localhost:4003/api/v1` | Callback base URL for status updates |
| `PROBLEM_SERVICE` | `http://localhost:4002/api/v1` | Problem Service base URL |
| `REDIS_HOST` | `localhost` | Redis host |
| `REDIS_PORT` | `6379` | Redis port |

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env`:
   ```env
   PORT=4004
   SUBMISSION_SERVICE=http://localhost:4003/api/v1
   PROBLEM_SERVICE=http://localhost:4002/api/v1
   REDIS_HOST=localhost
   REDIS_PORT=6379
   ```

3. Ensure Docker is available and running locally.

4. Start the service:
   ```bash
   npm run dev
   ```

On startup the service:
- Starts the BullMQ worker
- Attempts to pull required Docker images
- Exits if image pull requirements fail

## Language Runtime Configuration

Configured language limits:

| Language | Docker Image | Timeout |
| --- | --- | --- |
| `python` | `python:3.8-slim` | `4000ms` |
| `cpp` | `gcc:latest` | `1000ms` |

## Container Isolation Model

Containers are created with the following restrictions:
- memory limit
- process limit (`PidsLimit`)
- CPU quota
- `no-new-privileges`
- `NetworkMode: "none"`

This is the project’s main safety boundary during code execution.

## Logging

Logs go to:
- Console
- `logs/%DATE%-app.log`
