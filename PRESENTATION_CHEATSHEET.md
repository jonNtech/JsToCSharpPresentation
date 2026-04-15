# Presentation Cheatsheet

## Core Message

TypeScript developers already know most of the thinking needed for ASP.NET Core.

The biggest change is syntax, not architecture.

## What This Solution Shows

- One .NET backend
- Two frontend styles
- Same business rules
- Same API contract
- Same CRUD workflow

## Three Projects

### `DotnetApi`
- Minimal ASP.NET Core API
- SQL Server / LocalDB backend
- Stores users and tasks

### `RazorToDo`
- Server-rendered frontend
- Blue navbar
- Uses `HttpClient` to call the API

### `reacttodo`
- React + TypeScript frontend
- Green navbar
- Uses `fetch` to call the same API

## Fast Comparison Points

### TypeScript type vs C# record
- TypeScript: defines shape
- C#: defines shape

Talking point:
"These are both contracts for moving predictable data through the app."

### `fetch` vs `HttpClient`
- React uses `fetch`
- Razor uses `HttpClient`

Talking point:
"Same idea: send request, get typed data back, update the UI."

### React state vs Razor page model
- React stores local component state
- Razor uses page handlers and model binding

Talking point:
"Different rendering model, same application flow."

### Validation
- React validates before submit
- Razor validates on the page and server

Talking point:
"Best practice is layered validation, not choosing only one side."

## Why Companies Like .NET Backends

- Stable long-term platform
- Strong performance
- Mature tooling
- Strong SQL Server and Azure story
- Easy to support multiple frontends from one backend

Talking point:
"Corporations often want one reliable backend serving many clients."

## Why Multiple Frontends Matter

One API can support:
- React SPA
- Razor internal tool
- mobile app
- admin app
- partner portal

Talking point:
"The backend becomes the shared business-logic layer."

## Best Sound Bites

- "The syntax is different, but the architecture is familiar."
- "A .NET API can be the hub for many frontend choices."
- "Moving from TypeScript to C# is usually a translation problem, not a concept problem."
- "React and Razor are different clients talking to the same backend."
- "Enterprise teams often choose .NET for consistency and React for frontend flexibility."

## Suggested Demo Order

1. Show React first
2. Show the API endpoints
3. Show the Razor app
4. Compare TypeScript types to C# records
5. Close on one backend, many frontends

## Final Close

"If you already know how to build a TypeScript todo app, you already understand most of what you need to work effectively with a .NET backend."
