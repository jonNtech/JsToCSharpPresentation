# App Setup Guide

This repository contains three projects:

- `DotnetApi`
- `RazorToDo`
- `reacttodo`

The React and Razor apps both use the `DotnetApi` project as their backend.

## What You Need Installed

- .NET 8 SDK
- Node.js
- npm
- SQL Server LocalDB or SQL Server
- Visual Studio 2022 or VS Code

## First-Time Setup

### 1. Restore dependencies

From the solution root:

```powershell
dotnet restore
```

For React:

```powershell
cd reacttodo
npm install
```

## App Settings

This repo includes demo-safe `appsettings.json` files, but if you want to create your own local settings, copy the existing files and change values for your machine.

### DotnetApi

Main file:

`DotnetApi/appsettings.json`

Current key setting:

```json
"ConnectionStrings": {
  "TodoDb": "Server=(localdb)\\MSSQLLocalDB;Database=JsToCSharpTodoDb;Trusted_Connection=True;MultipleActiveResultSets=true;TrustServerCertificate=True"
}
```

If you want to use your own SQL Server instance, replace the connection string with your local server name.

Example:

```json
"ConnectionStrings": {
  "TodoDb": "Server=YOUR_SERVER_NAME;Database=JsToCSharpTodoDb;Trusted_Connection=True;TrustServerCertificate=True;MultipleActiveResultSets=true"
}
```

Notes:
- LocalDB is usually easiest for demos
- The API uses `EnsureCreated()`, so the database is created automatically on first run
- Seed data is added automatically if the database is empty

### RazorToDo

Files:

- `RazorToDo/appsettings.json`
- `RazorToDo/appsettings.Development.json`

Important setting:

```json
"Api": {
  "BaseUrl": "https://localhost:44343"
}
```

This should point to the running `DotnetApi` URL on your machine.

If your API uses a different localhost port, update this value.

### reacttodo

React uses:

- `reacttodo/vite.config.ts`
- optional `.env` values

For development, the Vite proxy forwards `/api` requests to the .NET API.

If your API URL changes, update:

`reacttodo/vite.config.ts`

If you want to use an environment variable, create a local file such as:

`.env.local`

Example:

```env
VITE_API_BASE_URL=
```

For local dev with the proxy, this can stay empty.

Do not commit real secrets in `.env` files.

## Running The Apps

## Option 1: Visual Studio

Open the solution and run:

- `DotnetApi`
- `RazorToDo`
- `reacttodo`

You may need to start multiple startup projects.

## Option 2: Terminal

### Run the API

```powershell
cd DotnetApi
dotnet run
```

### Run Razor

```powershell
cd RazorToDo
dotnet run
```

### Run React

```powershell
cd reacttodo
npm run dev
```

## Build Commands

### Build .NET projects

From the solution root:

```powershell
dotnet build JsToCSharpPresentation.sln
```

### Build React

```powershell
cd reacttodo
npm run build
```

## Common Issues

### Razor cannot talk to the API

Check:
- the API is running
- `RazorToDo/appsettings.Development.json` points to the correct API URL

### React cannot talk to the API

Check:
- the API is running
- `reacttodo/vite.config.ts` points to the correct API URL
- if using HTTPS locally, `secure: false` may be needed for the proxy

### Database errors

Check:
- LocalDB or SQL Server is installed
- your connection string is valid
- the server name matches your machine

### Build warnings because files are locked

If Visual Studio or IIS Express is already running the app, `.NET` may warn that a DLL is locked during rebuild.

Usually:
- stop the running app
- rebuild
- run again

## What Is Safe To Commit

Usually safe:
- localhost URLs
- LocalDB connection strings
- demo configuration
- documentation files

Do not commit:
- real passwords
- API keys
- tokens
- cloud secrets
- private publish profiles
- real `.env` secrets

## Recommended Workflow For Contributors

1. Clone the repo
2. Install .NET and Node.js dependencies
3. Confirm SQL Server LocalDB or SQL Server is available
4. Update app settings for local ports if needed
5. Run the API first
6. Run Razor and/or React

## Presentation Context

This repo is intentionally built to compare TypeScript and C# concepts side by side:

- React + TypeScript frontend
- Razor Pages frontend
- shared ASP.NET Core backend

The goal is to show that frontend developers can transfer a lot of their knowledge directly into .NET backend development.
