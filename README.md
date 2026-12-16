# Dart Games

A React application for playing and training darts.

## Requirements

Node.js 22.22.2 or newer in the 22.x release line, 24.15.0 or newer in
the 24.x release line, or Node.js 26 or newer.

## Getting started

Run `npm ci` to install dependencies, then:

- `npm start` starts the development server at http://localhost:3000.
- `npm test` runs the tests once.
- `npm run build` type-checks and builds the application into `build`.

The Dockerfile builds and serves the production application, including
client-side routing.

## PostgreSQL

Docker and Docker Compose are required. Copy `.env.example` to `.env`, then
set `POSTGRES_PASSWORD` to a strong, unique password before starting the
database. The `.env` file is ignored by Git.

```powershell
Copy-Item .env.example .env
# Edit .env and set POSTGRES_PASSWORD.
docker compose up -d db
docker compose ps
```

PostgreSQL listens on `127.0.0.1:5432` by default. Change `POSTGRES_PORT` in
`.env` if that port is in use. For example, with the default database and user:

```powershell
docker compose exec db psql -U dartgames -d dartgames
```

Data is stored in a Docker named volume and survives container restarts and
`docker compose down`. Do not remove the volume unless you intend to delete
all database data. The database, user and password settings only initialize a
new volume; editing `.env` does not change an existing database or password.

For deployment, configure backups and secure secret management; the database
port is bound to the local host and should not be exposed publicly.

## API

The API targets .NET 10 and uses ASP.NET Core Identity and EF Core with
PostgreSQL. An SDK capable of targeting .NET 10 is required.

Start the database as described above. Set `ConnectionStrings__DefaultConnection`
to an Npgsql connection string using the database credentials from `.env`,
without committing the credentials. For example, in PowerShell:

```powershell
$connection = Read-Host "PostgreSQL connection string" -AsSecureString
$env:ConnectionStrings__DefaultConnection = [System.Net.NetworkCredential]::new("", $connection).Password
Remove-Variable connection
```

The connection string format is
`Host=127.0.0.1;Port=5432;Database=dartgames;Username=dartgames;Password=<password>`.
Use the port, database name and username configured in `.env`, and quote
connection-string values when necessary.

From the `api` directory:

```powershell
dotnet tool restore --tool-manifest dotnet-tools.json
dotnet ef database update --project DartGames.Api
dotnet run --project DartGames.Api
```

The migration must be applied explicitly; starting the API does not change
the database schema. `GET /health` checks that the API process is running,
not whether PostgreSQL is reachable.

Run the API integration tests with
`dotnet test api\DartGames.Api.Tests\DartGames.Api.Tests.csproj` from the
repository root. These tests require Docker and use disposable PostgreSQL
containers rather than the configured database.

Identity user storage and club memberships are configured, but registration,
sign-in, authorization and club or match endpoints are not implemented yet.
The frontend does not yet connect to the API.

Identity uses the default string user keys and role tables. The migration
converts existing UUID user IDs to strings while retaining memberships and
Identity records. Rolling back requires all user IDs to be valid UUIDs and
removes Identity role data; back up the database before applying migrations.
