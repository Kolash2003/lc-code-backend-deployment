# LeetCode Microservices Backend

This repository contains the backend for the LeetCode clone. It is built as a Node.js/TypeScript microservices architecture with a custom authentication service, role-based access control (RBAC), and an Nginx reverse proxy gateway.

## Services Architecture

- **Nginx Reverse Proxy Gateway (Port `4000`)**
  - Serves as the single entry point for all API requests from the frontend.
  - Dynamically routes requests to the respective services.
- **AuthService (Port `4001`)**
  - Handles user authentication (sign-up, login) and stateful user records.
  - Issues custom signed JSON Web Tokens (JWT) for stateless authentication.
  - Stores data in `lc_auth_db` MongoDB.
- **ProblemService (Port `4002`)**
  - Manages problems, test cases, and difficulty levels.
  - Stores data in `lc_problem_db` MongoDB.
- **SubmissionService (Port `4003`)**
  - Manages run and submission entries.
  - Queues execution jobs to Redis via BullMQ.
  - Stores data in `lc_submissions_db` MongoDB.
- **EvaluationService (Port `4004`)**
  - Asynchronously pulls jobs from the Redis/BullMQ `submissionQueue`.
  - Spins up secure, sandboxed Docker containers to compile and execute user code against test cases.
  - Measures execution time and memory usage, compiles verdicts, and updates the SubmissionService.

## Infrastructure

- **MongoDB**: Used for Auth, Problem, and Submission persistence.
- **Redis**: Queue broker for BullMQ.
- **Docker**: Used by EvaluationService to spawn isolated container runtimes for code execution (Python, C++).
- **Nginx**: Operates as a reverse proxy gateway routing `/api/v1/auth`, `/api/v1/users`, `/api/v1/problems`, and `/api/v1/submissions`.

## Local Ports Mapping

| Service | Port | Endpoint URL Prefix | Database / Queue |
| --- | --- | --- | --- |
| **Nginx Gateway** | `4000` | `http://localhost:4000` | Redirects to all microservices |
| **AuthService** | `4001` | `http://localhost:4001` | MongoDB: `lc_auth_db` |
| **ProblemService** | `4002` | `http://localhost:4002` | MongoDB: `lc_problem_db` |
| **SubmissionService** | `4003` | `http://localhost:4003` | MongoDB: `lc_submission_db` |
| **EvaluationService** | `4004` | `http://localhost:4004` | Redis, Docker Socket |

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB and Redis running locally
- Docker running locally
- Nginx installed locally

### Setup Steps

1. Install dependencies for all services:
   ```bash
   cd AuthService && npm install
   cd ../ProblemService && npm install
   cd ../SubmissionService && npm install
   cd ../EvaluationService && npm install
   ```

2. Configure environment variables (`.env`) in each service directory (templates can be found in each service's README).

3. Set up Nginx configuration to direct requests to the microservices at port `4000`.

4. Start Nginx, and start the services in their respective directories:
   ```bash
   npm run dev
   ```
