# TCIT technical challenge

Web application for managing posts, developed for the TCIT technical selection process. The required functionality is creating, listing and deleting posts, with a local filter by name.

The frontend uses React, TypeScript, Vite and Redux Toolkit. The backend uses Node.js, TypeScript, Express and PostgreSQL, with `pg` for database access and `node-pg-migrate` for SQL migrations.

## Features

- Create posts with a name and description, with validation and a confirmation dialog.
- List posts stored in PostgreSQL and delete them after confirmation.
- Filter names locally using a case-insensitive substring search. Click **Buscar** or press Enter to apply the query; clearing the input restores the full list.
- Show loading states, request errors and a retry button for failed list requests.
- Disable confirmation controls while a write request is pending and retain the draft when creation fails.

On initial page load, the frontend requests the complete list once and stores it in Redux. Filtering sends no requests. Successful creation and deletion update the stored list using the post returned by the API, without fetching the list again. Reloading the page starts a new initial request; retry is available if loading fails.

## Project structure

| Path | Purpose |
| --- | --- |
| `frontend/src/components/` | Post form, filter, table and confirmation dialog. |
| `frontend/src/features/posts/` | Post types, API functions and Redux slice with asynchronous actions. |
| `frontend/src/lib/http.ts` | Shared JSON request and HTTP error handling. |
| `frontend/src/store.ts` | Redux store configuration. |
| `frontend/.env.example` | Template for the frontend's public API address. |
| `backend/src/routes/` | Express routes and request validation. |
| `backend/src/repositories/` | Parameterized SQL queries for posts. |
| `backend/migrations/` | Versioned SQL changes to the database structure. |
| `backend/.env.example` | Template for database, port and CORS settings. |

Run npm commands from the relevant project folder. There is no root npm package.

## Prerequisites

- Node.js 22.12 or newer and npm.
- A running PostgreSQL server and credentials for a user that can create the development database and its tables.
- SQL Shell (`psql`) or pgAdmin to run the initial database creation command.

The terminal examples below use Windows PowerShell. SQL blocks run in SQL Shell or pgAdmin.

## Backend and database setup

### 1. Install backend dependencies

From the project root:

```powershell
cd backend
npm ci
```

### 2. Configure the backend

If you do not already have `backend/.env`, create it from the template:

```powershell
Copy-Item .env.example .env
```

Edit `.env` with your local credentials, host and port. For example:

```dotenv
DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/tcit_interview
PORT=3000
CORS_ORIGIN=http://localhost:5173
```

Replace `YOUR_PASSWORD` with your PostgreSQL password. URL-encode special characters within the username or password, for example `@` as `%40`. Keep actual credentials in `.env`, which Git ignores; commit `.env.example` with placeholders only.

`CORS_ORIGIN` must match the frontend's origin (scheme, hostname and port), without a path or trailing slash. If Vite runs on a different port, update this value. Restart the backend after changing its environment settings.

### 3. Create the empty database

In SQL Shell or pgAdmin, connect to the existing `postgres` database and run:

```sql
CREATE DATABASE tcit_interview;
```

Skip this step if the database already exists. The database name must match `DATABASE_URL`; the example template uses `tcit_interview`.

### 4. Apply migrations

In the terminal, from `backend/`:

```powershell
npm run migrate -- up
```

The runner reads `.env`, applies pending migrations from `migrations/`, and records successful migrations in the `pgmigrations` table. Already applied migrations are skipped. The API does not need to be running.

To inspect the result, connect to `tcit_interview` in SQL Shell or pgAdmin:

```sql
SELECT * FROM posts;
SELECT name, run_on FROM pgmigrations ORDER BY id;
```

An empty `posts` table is expected on a fresh setup; the initial migration does not insert sample data.

### 5. Start the backend

From `backend/`:

```powershell
npm run dev
```

The API listens at [http://localhost:3000](http://localhost:3000) with the example settings. Its root route returns a JSON status message; [http://localhost:3000/posts](http://localhost:3000/posts) returns the stored posts.

## Frontend development

Open a second terminal at the project root:

```powershell
cd frontend
npm ci
```

If `frontend/.env` does not exist, create it:

```powershell
Copy-Item .env.example .env
```

Configure the backend's public address in that file:

```dotenv
VITE_API_URL=http://localhost:3000
```

Then start the frontend:

```powershell
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). Keep both development terminals running; use `Ctrl+C` in each to stop them.

Restart Vite after changing `.env`. Values prefixed with `VITE_` are exposed to browser code, so they must not contain secrets or database credentials.

## API

Requests and successful responses use JSON. A post has the shape `{ id, name, description }`.

| Method | Path | Successful response |
| --- | --- | --- |
| `GET` | `/posts` | `200`: all posts, ordered by ascending ID. |
| `GET` | `/posts/:id` | `200`: the requested post. |
| `POST` | `/posts` | `201`: the created post, including its generated ID. |
| `DELETE` | `/posts/:id` | `200`: the deleted post. |

Creation requires `Content-Type: application/json` and a body such as:

```json
{
  "name": "First post",
  "description": "A description of the post."
}
```

The name is trimmed, must be nonblank and may contain at most 100 Unicode code points. The description must be nonblank; its original whitespace is preserved. Both fields must be strings and must not contain NUL characters. The frontend checks these rules before confirmation, and the backend validates them independently.

Post IDs must be positive PostgreSQL integers. Route validation failures return `400`; a missing post returns `404`; database failures return `500`. These route handlers return errors as `{ "error": "message" }`. There is no authentication layer.

## Production builds

From `backend/`, compile and run the API:

```powershell
npm run build
npm start
```

Provide the deployment's `DATABASE_URL`, `PORT` and `CORS_ORIGIN` through its environment or a backend `.env` file. Apply migrations to the deployment database before using the API.

From `frontend/`, set `VITE_API_URL` to the deployed API address before building:

```powershell
npm run build
```

Serve the generated `frontend/dist/` directory with a static host. Vite substitutes `VITE_API_URL` at build time, so changing it requires a new frontend build. The backend's `CORS_ORIGIN` must match the deployed frontend origin. Use HTTPS for the API when the frontend is served over HTTPS.

`npm run preview` previews the frontend build locally; it does not start the backend.

## Other commands

| Folder | Command | Purpose |
| --- | --- | --- |
| `backend/` | `npm run dev` | Start the API with automatic restart on source changes. |
| `backend/` | `npm run typecheck` | Check backend TypeScript without emitting files. |
| `backend/` | `npm run build` | Compile the API to `dist/`. |
| `backend/` | `npm start` | Run the compiled API. |
| `frontend/` | `npm run dev` | Start Vite's frontend development server. |
| `frontend/` | `npm run build` | Check TypeScript and generate production assets in `dist/`. |
| `frontend/` | `npm run preview` | Preview an existing production build locally. |
| `frontend/` | `npm run lint` | Run Oxlint. |
| `backend/` | `npm run migrate -- create migration-name --migration-file-language sql` | Generate a new SQL migration file to edit. |
| `backend/` | `npm run migrate -- up` | Apply pending migrations. |
| `backend/` | `npm run migrate -- down` | Revert the most recent migration. |

The initial migration's `down` operation drops `posts`, including its data. Use rollback only when that is intended.

Commit migration files alongside the application changes they support. For changes to a migration already shared or applied in another environment, add a new migration rather than rewriting its history.

## Verification

Build both projects and run frontend lint using the commands above. There is no committed automated test suite; the backend's `test` script is still an npm placeholder.

The core create/list/filter/delete flow has been manually checked in the browser. To repeat those checks and cover validation and recovery cases:

1. Load the page and confirm that posts appear, or that the empty state appears for a new database.
2. Create a post and reload to verify persistence.
3. Apply a name filter and clear it to restore the full list.
4. Cancel a deletion, then confirm one and reload to verify persistence.
5. Submit blank fields or a name longer than 100 characters and confirm that validation prevents creation.
6. In the Network panel, check that filtering sends no requests and successful writes send only their `POST` or `DELETE`, without another `GET /posts`.
7. Stop the backend and reload to check the loading error. Restart it and click **Reintentar** to recover.
