# IS Project

A full-stack authentication demo with a responsive browser client and a TypeScript/Express API.

The project supports account creation and login, stores users in MongoDB, and uses Redis for login attempt tracking and temporary account blocking.

## Features

- Responsive sign-up and login forms
- Full-name, email, and password submission
- Password hashing with bcrypt
- MongoDB user persistence
- Redis-backed login attempt limits
- Login activity logging
- CORS-enabled REST API
- User welcome page with a confetti animation
- Clear browser-side server error handling

## Technology

### Client

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `fetch` API
- Local storage for the signed-in display name

### Server

- Node.js
- TypeScript
- Express 5
- MongoDB with Mongoose
- Redis
- bcrypt/bcryptjs
- dotenv
- nodemon and concurrently

## Project Structure

```text
project_is/
├── client/
│   ├── app.js          # Client API calls and form behavior
│   ├── signup.html     # Account creation page
│   ├── login.html      # Login page
│   ├── welcome.html    # Post-login welcome page
│   ├── style.css       # Shared responsive styles
│   └── desk.svg        # Illustration asset
├── server/
│   ├── src/
│   │   ├── config/     # Environment configuration
│   │   ├── DB/         # MongoDB, Redis, models, repositories
│   │   ├── modules/    # Authentication routes and service
│   │   ├── middleware/ # Response and error handling
│   │   └── common/     # Exceptions, interfaces, security helpers
│   ├── dist/           # Generated JavaScript (ignored by Git)
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB, either local or hosted
- Redis, either local or hosted
- A browser

## Configuration

The server loads `server/src/config/.env.development` when `NODE_ENV=development`.

Create or update that file with values for your environment:

```env
PORT
DB_URI
SALT
ENCRYPTION_KEY
IVLENGTH
REDIS_URI
PROJECT_NAME
ALLOWED_ORIGINS
```

> **Security:** Never commit real database credentials, Redis credentials, or encryption keys. The root `.gitignore` excludes environment files. If any credentials were previously shared or committed, rotate them immediately.

### Configuration Reference

| Variable | Purpose |
| --- | --- |
| `PORT` | API listening port. The client currently expects `5000`. |
| `DB_URI` | MongoDB connection URI. |
| `SALT` | bcrypt hashing cost. |
| `ENCRYPTION_KEY` | Encryption key used by security helpers. |
| `IVLENGTH` | Initialization vector length. |
| `REDIS_URI` | Redis connection URI. |
| `PROJECT_NAME` | Project identifier. |
| `ALLOWED_ORIGINS` | Comma-separated allowed frontend origins. |

## Installation

From the project root:

```powershell
cd server
npm install
```

The repository also contains a `server/package-lock.json`, so `npm ci` can be used for a clean, reproducible install.

## Running the Project

### 1. Start MongoDB and Redis

Ensure the services referenced by `DB_URI` and `REDIS_URI` are available.

### 2. Start the API

For development with TypeScript compilation and automatic server restart:

```powershell
cd server
npm run start:conc
```

To run the already-generated JavaScript in `server/dist`:

```powershell
cd server
npm start
```

The API should be available at:

```text
http://localhost:5000
```

You can confirm it by opening `http://localhost:5000/` in a browser.

### 3. Start the Client

Serve the `client` directory with a static server. With VS Code Live Server, open `client/signup.html` and choose **Open with Live Server**.

The default Live Server address is typically:

```text
http://localhost:5500
```

You can also open `client/signup.html` directly, but a static server is recommended for predictable browser behavior.

## API

The API is exposed at `http://localhost:5000`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | Health/welcome response |
| `POST` | `/auth/signup` | Create a user account |
| `POST` | `/auth/login` | Validate user credentials |

### Sign Up

```http
POST /auth/signup
Content-Type: application/json

{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "password": "secret123"
}
```

On success, the API returns HTTP `201`.

### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "jane@example.com",
  "password": "secret123"
}
```

On success, the API returns HTTP `201`.

The client maps API errors to a message in the form and displays "Cannot reach the server" when the browser cannot connect to the API.

## Development Notes

- `npm run start:conc` watches TypeScript source and recompiles it into `server/dist`.
- `npm start` runs `server/dist/index.js` through nodemon.
- The client API base URL is defined at the top of `client/app.js`.
- Changing the API port requires updating both `server/src/config/.env.development` and `client/app.js`.
- The server currently enables CORS for all origins; restrict it before deploying.
- MongoDB connection failures are logged, but the server can continue startup; verify MongoDB availability before testing authentication.

## Troubleshooting

### `ERR_CONNECTION_REFUSED`

This means the browser cannot reach the API.

1. Start the backend with `npm run start:conc`.
2. Confirm `PORT=5000` in `server/src/config/.env.development`.
3. Open `http://localhost:5000/` and verify that it responds.
4. Keep the backend process running while using the client.

### MongoDB connection errors

- Verify that MongoDB is running.
- Confirm `DB_URI` is valid.
- For hosted MongoDB, check network access, username, password, and database name.

### Redis connection errors

- Verify that Redis is running.
- Confirm `REDIS_URI` is valid.
- For hosted Redis, check credentials and TLS settings.

### Port already in use

Stop the process using port 5000, or change `PORT` in the environment file and update `API_BASE` in `client/app.js`.

### PowerShell cannot run `npm`

If PowerShell reports that script execution is disabled, use `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run start:conc
```

## Production Checklist

Before deploying:

- Rotate all credentials currently present in local environment files.
- Use a secret manager or deployment-specific environment variables.
- Restrict CORS origins.
- Use strong, unique encryption keys.
- Enable HTTPS.
- Add input validation and rate limiting.
- Add automated tests.
- Do not expose password hashes or internal database details in API responses.
