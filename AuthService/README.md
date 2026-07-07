# AuthService

`AuthService` handles authentication, authorization, Role-Based Access Control (RBAC), and user profile management (e.g. tracking solved problems).

## Responsibilities

- **Authentication**: User sign up and sign in using email, username, and hashed passwords.
- **Authorization**: Issuing custom JSON Web Tokens (JWT) for secure stateless session management.
- **RBAC**: Guarding administrative tasks (e.g. creating/deleting problems) by designating user roles (`user`, `admin`).
- **Profile Activity**: Tracking lists of solved problems for logged-in users.

## Tech Stack

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- JSON Web Tokens (JWT)
- bcrypt for password hashing
- Zod for payload validation
- Winston for logging

## Default Runtime Configuration

The service loads environment variables from `.env`.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4001` | Service HTTP Port |
| `DB_URL` | `mongodb://localhost:27017/lc_auth_db` | MongoDB connection string |
| `JWT_SECRET` | `yoursecretkey` | Secret key used to sign and verify JWT access tokens |

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file:
   ```env
   PORT=4001
   DB_URL=mongodb://localhost:27017/lc_auth_db
   JWT_SECRET=yoursecretkey
   ```

3. Start the service:
   ```bash
   npm run dev
   ```

## API Surface

All routes are exposed through the Nginx gateway:

### Auth Routes (`/api/v1/auth/*`)

- `POST /register` - Register a new account
- `POST /login` - Log in and obtain JWT
- `GET /me` - Get current authenticated user details

### User Profile Routes (`/api/v1/users/*`)

- `GET /me` - Retrieve user profile and solved list
- `POST /me/solved` - Mark a problem as solved

## Logging

Logs are written to:
- Standard Console output
- `logs/` directory with daily rotating logs
