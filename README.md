# TCIT technical challenge

Web application for managing posts, developed for the TCIT technical selection process. The required functionality is creating, listing and deleting posts, with a local filter by name.

The frontend uses React, TypeScript, Vite and Redux Toolkit. The backend is being built with Node.js, TypeScript, Express and PostgreSQL, using `pg` for database access and `node-pg-migrate` for SQL migrations.

See [Instructivo.md](Instructivo.md) for the detailed requirements.

## Current status

- Frontend: Vite's React starter, with Redux dependencies installed.
- Database: initial migration defining `posts` with an identity primary key, a name limited to 100 characters and a text description.
- Backend: dependencies and migration tooling configured; the HTTP server and post endpoints are still to be implemented.

## Project structure

| Path | Purpose |
| --- | --- |
| `frontend/` | React application, with its own npm dependencies and scripts. |
| `backend/` | Node.js project, with its own npm dependencies and scripts. |
| `backend/src/` | Backend application source, to be implemented. |
| `backend/migrations/` | Versioned SQL changes to the database structure. |
| `backend/.env.example` | Template for the local database connection settings. |
| `Instructivo.md` | Challenge requirements. |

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

### 2. Configure the connection

If you do not already have `backend/.env`, create it from the template:

```powershell
Copy-Item .env.example .env
```

Edit `.env` with your local credentials, host and port. For example:

```dotenv
DATABASE_URL=postgres://postgres:YOUR_PASSWORD@localhost:5432/tcit_interview
```

Replace `YOUR_PASSWORD` with your PostgreSQL password. URL-encode special characters within the username or password, for example `@` as `%40`. Keep actual credentials in `.env`, which Git ignores; commit `.env.example` with placeholders only.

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

## Frontend development

Open a separate terminal at the project root:

```powershell
cd frontend
npm ci
npm run dev
```

Open the URL printed by Vite, normally [http://localhost:5173](http://localhost:5173). Keep the terminal running during development; use `Ctrl+C` to stop it.

At this stage, the frontend shows the starter application and is not connected to the backend.

## Other commands

| Folder | Command | Purpose |
| --- | --- | --- |
| `frontend/` | `npm run build` | Check TypeScript and generate production assets in `dist/`. |
| `frontend/` | `npm run preview` | Preview an existing production build locally. |
| `frontend/` | `npm run lint` | Run Oxlint. |
| `backend/` | `npm run migrate -- create migration-name --migration-file-language sql` | Generate a new SQL migration file to edit. |
| `backend/` | `npm run migrate -- up` | Apply pending migrations. |
| `backend/` | `npm run migrate -- down` | Revert the most recent migration. |

The initial migration's `down` operation drops `posts`, including its data. Use rollback only when that is intended.

Commit migration files alongside the application changes they support. For changes to a migration already shared or applied in another environment, add a new migration rather than rewriting its history.

There is no backend start command or automated test suite yet. The backend's default `test` script is an npm placeholder.
