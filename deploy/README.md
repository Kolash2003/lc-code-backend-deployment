# Deployment Guide: Railway (4 services) + Droplet (evaluation)

## Architecture

```
Client ──► Gateway (Railway, nginx :4000)
                ├── /api/v1/auth/*      ──► AuthService      (Railway)
                ├── /api/v1/users/*     ──► AuthService      (Railway)
                ├── /api/v1/problems/*  ──► ProblemService   (Railway)
                └── /api/v1/submissions/──► SubmissionService(Railway)
                                                │
                             Redis (Upstash) queue
                                                ▼
                              EvaluationService (Droplet, :4004)
                                    └─ spawns python/gcc sandbox containers
```

## Part 1: Railway services

Create 4 services on Railway from GitHub repos:

| Service | Repo | Port | Notes |
|---|---|---|---|
| AuthService | `lc-code-auth-service` | 4001 | Mongo `lc_auth_db` |
| ProblemService | `lc-code-problem-service` | 4002 | Mongo `lc_problem_db` |
| SubmissionService | `lc-code-submission-service` | 4003 | Mongo `lc_submission_db`, Redis |
| Gateway | `lc-code-gateway` | 4000 | nginx |

All use the (already committed) multi-stage Dockerfiles, so Railway builds them
automatically. Set **`PORT`** env to the listed value on each service.

### AuthService env vars
```
PORT=4001
DB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/lc_auth_db
JWT_SECRET=<long-random-string>
JWT_EXPIRES_IN=7d
```

### ProblemService env vars
```
PORT=4002
DB_URL=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/lc_problem_db
```

### SubmissionService env vars
```
PORT=4003
DB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/lc_submission_db
UPSTASH_REDIS_REST_URL=https://<name>.upstash.io
UPSTASH_REDIS_REST_TOKEN=<token>
PROBLEM_SERVICE=https://<problem-service-domain>/api/v1
```

> `PROBLEM_SERVICE` is the **public Railway domain** of the ProblemService
> (e.g. `https://problem-production-xxxx.up.railway.app`) with `/api/v1`
> appended. After ProblemService deploys, copy its domain from Railway and
> add/update this var, then redeploy SubmissionService.

### Gateway env vars
```
PORT=4000
AUTH_SERVICE_URL=https://<auth-service-domain>
PROBLEM_SERVICE_URL=https://<problem-service-domain>
SUBMISSION_SERVICE_URL=https://<submission-service-domain>
```

> Set these to the public Railway domains (no `/api/v1` — the nginx template
> appends the route paths). After the 3 backends deploy, update and redeploy
> the gateway. The gateway is the only externally exposed service.

## Part 2: EvaluationService on a Droplet

Evaluation spawns sandboxed Docker containers, so it must run where a real
Docker daemon exists.

1. Create a Droplet (Ubuntu 22.04, 1 GB RAM, Docker image enabled).
2. SSH in and run the setup script:

```bash
curl -sSL https://raw.githubusercontent.com/Kolash2003/lc-code-evaluation-service/main/scripts/setup-droplet.sh | bash
```

Or copy `deploy/eval-droplet.sh` (in this repo) up and run it.

### Droplet env vars
```
PORT=4004
UPSTASH_REDIS_REST_URL=https://<name>.upstash.io
UPSTASH_REDIS_REST_TOKEN=<token>
PROBLEM_SERVICE=https://<problem-service-domain>/api/v1
SUBMISSION_SERVICE=https://<submission-service-domain>/api/v1
```

### Firewall / ports
- Open **4004** (eval API; submission callback hits it via PUT — actually the
  eval pushes results to SubmissionService, so 4004 only needs to be reachable
  by nothing external). Recommended: allow 4004 only from your IP or keep it
  internal; the workers poll Redis, they do not need inbound traffic.
- Open 22 for SSH only.
