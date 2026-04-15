# Slide Outline

This outline is designed for about 15 minutes of slides before the live demo.

Aim for:
- 6 to 8 slides
- one core idea per slide
- low text density
- simple visuals or code snippets instead of paragraphs

## Slide 2: The Main Idea

### Suggested title
`The Syntax Changes, The Architecture Feels Familiar`

### Suggested bullets
- typed data contracts
- async API calls
- validation
- CRUD workflows
- UI state and user actions

### Speaker goal
Frame the session around transfer of knowledge, not starting over.

### What to say
"If you already know how to build a TypeScript app, a lot of the mental model for .NET backend work is already in place."

## Slide 3: TypeScript and C# Similarities

### Suggested title
`TypeScript and C# Already Share A Lot`

### Suggested bullets
- TypeScript types and interfaces
- C# records and classes
- async / await in both
- typed API responses
- strong tooling and editor support

### Optional visual
Show a TypeScript type next to a C# record.

### What to say
"Both ecosystems care about structure, readability, and predictable data."

## Slide 4: Key Differences

### Suggested title
`What Actually Changes`

### Suggested bullets
- TypeScript runs on JavaScript
- C# runs on .NET
- TypeScript types are mostly compile-time
- C# types are part of the runtime model
- React is component-driven
- Razor is server-rendered and handler-driven

### Speaker goal
Acknowledge the real differences without making them feel overwhelming.

### What to say
"The differences are real, but they usually show up more in syntax and framework conventions than in the core app concepts."

## Slide 5: Why Companies Use .NET Backends

### Suggested title
`Why Enterprises Keep Choosing .NET`

### Suggested bullets
- long-term support
- performance
- SQL Server and Azure integration
- strong security and identity tooling
- easy to support multiple clients

### Speaker goal
Connect technical choices to real company needs.

### What to say
"In enterprise environments, the backend is often optimized for stability and long-term maintainability."

## Slide 6: One Backend, Many Frontends

### Suggested title
`You Do Not Have To Choose Between React And .NET`

### Suggested bullets
- React web app
- Razor internal app
- mobile app
- admin portal
- all calling one shared API

### Optional visual
Simple diagram:
- center: `.NET API`
- around it: `React`, `Razor`, `Mobile`, `Admin`

### What to say
"A .NET API can act as the business-logic hub while frontend teams choose the UI technology that fits their users."

## Slide 7: This Demo Solution

### Suggested title
`What The Demo Shows`

### Suggested bullets
- one minimal .NET API
- one Razor frontend
- one React + TypeScript frontend
- same todo domain
- same API
- same data model

### Speaker goal
Bridge the conceptual slides into the live walkthrough.

### What to say
"The point of the demo is to show the same app idea expressed in two frontend styles on top of one backend."

## Slide 8: Transition To Demo

### Suggested title
`What To Watch For In The Demo`

### Suggested bullets
- same CRUD flow
- same backend endpoints
- TypeScript types vs C# records
- `fetch` vs `HttpClient`
- same app thinking, different syntax

### Speaker goal
Tell the audience exactly what to focus on before you start clicking around.

### What to say
"As we go through the demo, notice how often the ideas stay the same even when the syntax and rendering model change."

## Optional Backup Slide: Final Takeaway

### Suggested title
`Final Takeaway`

### Suggested bullets
- TypeScript knowledge transfers well into .NET
- one backend can serve many frontend experiences
- .NET is a practical backend option for modern frontend teams

### What to say
"Moving from TypeScript to C# is often more of a translation problem than a concept problem."

## Design Tips For The Slide Deck

- Keep slides visually simple
- Prefer short bullets over paragraphs
- Use 1 code example max per slide
- Use contrast and whitespace
- Do not overload the audience before the live demo

## Best Deck Length

Recommended:
- 7 slides if you want to stay comfortable
- 8 slides if you want one stronger enterprise slide or a final recap slide

## Best Flow

1. Title
2. Main idea
3. Similarities
4. Differences
5. Enterprise reasons for .NET
6. One backend, many frontends
7. Demo solution overview
8. Transition to demo
