# Demo Script

This script is written to support a 45 to 60 minute session:

- about 15 minutes of slides
- about 30 minutes of live demo
- extra time for questions and transitions

Use this as a talk track, not something you need to read word-for-word.

## Opening

### Opening line

"This session is for developers who already know TypeScript and want to understand why learning .NET is usually much easier than they expect."

### Main message

"The big idea today is that if you already know how to build a TypeScript app, then a lot of the mental model for working with C# and ASP.NET Core is already in place."

"The syntax changes, but the architecture is familiar."

### Set expectations

"I’m going to spend about 15 minutes on a few core concepts, and then I’ll spend the rest of the time walking through a real solution with one .NET backend and two frontends."

## Slides Section

### Slide 1: Why this topic matters

Suggested talk track:

"A lot of frontend engineers see .NET as a completely different world."

"But when you look at modern ASP.NET Core, especially with minimal APIs, records, async code, and JSON contracts, it starts to feel much closer to the patterns TypeScript developers already use every day."

"So this is not about replacing TypeScript. It’s about showing that TypeScript skills transfer really well into .NET backend work."

### Slide 2: What TypeScript developers already know

Suggested talk track:

"If you build React or TypeScript apps already, you know how to work with typed data, async calls, forms, validation, filtering, CRUD operations, and API contracts."

"Those are exactly the kinds of things you also do in a .NET application."

"So the real question is not: can TypeScript developers learn .NET?"

"The real question is: how much of their existing knowledge carries over?"

### Slide 3: Similarities between TypeScript and C#

Suggested talk track:

"Both ecosystems care about strong data shapes."

"In TypeScript, you use types and interfaces. In C#, you often use records and classes."

"Both ecosystems use async and await."

"Both ecosystems use typed API responses."

"Both ecosystems benefit from validation and predictable contracts."

"That means the developer experience is often more similar than people expect."

### Slide 4: Differences between TypeScript and C#

Suggested talk track:

"The differences are real, but they are usually manageable."

"TypeScript is layered on top of JavaScript. C# runs on the .NET runtime."

"TypeScript types mostly disappear at runtime. C# types are part of the runtime model."

"And the rendering model can differ. React is component-driven, while Razor Pages is more server-rendered and handler-driven."

"But even there, the high-level flow of data and user actions is still familiar."

### Slide 5: Why companies use .NET backends

Suggested talk track:

"A lot of corporations use .NET backends because they want stability, support, performance, and long-term maintainability."

"They may also already use SQL Server, Azure, Microsoft identity systems, and internal .NET libraries."

"So for them, .NET is often the stable backend platform."

"But that does not mean they only use .NET on the frontend."

"They often use React, Angular, mobile apps, partner portals, internal Razor apps, all talking to one backend."

### Slide 6: One backend, many frontends

Suggested talk track:

"This is the key architecture point I want to reinforce."

"Companies do not have to choose between React and .NET."

"They often choose React for one experience, Razor for another, maybe mobile for another, and keep the business rules in a shared API."

"That is exactly what I’m going to show in the demo."

### Slide transition into live demo

"Now I want to move from concepts into code and show this in a real example."

"The solution has three projects: one .NET API, one Razor frontend, and one React frontend."

"Both frontends use the same backend and the same todo domain."

## Live Demo Section

## Part 1: React app first

### Setup line

"I’m starting with the React app first because this should feel the most familiar to a TypeScript-heavy audience."

### What to show

- create a user
- create a task
- assign task to a user
- complete task
- delete task
- show filtering/sorting
- show responsive behavior if useful
- show animated accordions and notifications briefly

### Talk track while demoing

"This is a normal TypeScript-style frontend experience."

"I have local state, API calls, UI interaction, validation, filtering, and a predictable data model."

"Nothing here should feel unusual for a frontend engineer."

### Transition

"Now let’s look at what this app is actually talking to."

## Part 2: .NET API

### What to show

- minimal API endpoints
- DTOs / records
- EF Core context
- SQL Server / LocalDB connection
- note that the backend owns the business rules and persistence

### Talk track

"This is a minimal ASP.NET Core API."

"The nice part for TypeScript developers is that it is not difficult to read. The endpoints are explicit, the contracts are explicit, and the async flow is explicit."

"The DTOs here play a role very similar to TypeScript data contracts."

"This backend stores users and tasks, tracks scheduled day of week, tracks completion day, and exposes clean endpoints for both frontends."

"So if the company wants multiple client apps, the business logic stays centralized here."

### Useful line

"This is where .NET shines in a lot of enterprise environments: a reliable backend layer that can support many clients."

### Transition

"Now that we’ve seen the React client and the shared backend, let’s look at the Razor app."

## Part 3: Razor app

### What to show

- same user/task flows
- same backend behavior
- same filtering/validation/toasts
- same responsive and animation enhancements

### Talk track

"This app is built differently from React, but it is solving the same problem."

"It still has forms, validation, API calls, filtering, and user interaction."

"The rendering model is different, but the application concepts are not."

"That’s one of the most important takeaways for a TypeScript audience."

### Useful line

"Razor is not React, but it’s also not conceptually alien if you already understand frontend application flows."

## Part 4: Direct code comparison

Choose only a few files. Do not spend too long in code.

### Comparison 1: TypeScript type vs C# record

Suggested talk track:

"Here is a TypeScript type, and here is the C# record version of the same idea."

"Different syntax, same goal: define a clear contract."

### Comparison 2: `fetch` vs `HttpClient`

Suggested talk track:

"React uses `fetch` to call the API."

"Razor uses `HttpClient`."

"Same idea: make an async request, deserialize typed data, update the UI."

### Comparison 3: React state vs Razor handlers

Suggested talk track:

"React uses component state and event handlers."

"Razor uses bound properties and page handlers."

"That looks different, but it is still the same user flow: capture input, validate it, send it, refresh the result."

## Enterprise takeaway section

### Suggested wording

"The point of this demo is not that React and Razor are identical."

"The point is that both can work very well with a .NET backend, and that TypeScript developers already understand many of the important ideas involved."

"In real organizations, that matters because teams often want a stable backend and flexible frontend options."

"A .NET API gives them that."

## Closing

### Strong closing lines

"If you already know TypeScript, you are not starting from zero with C#."

"You are learning a new syntax for a lot of ideas you already use."

"And in enterprise software, that combination of frontend flexibility and backend stability is a big reason .NET remains so common."

## If You Need To Fill Time

If the talk is going short, add:

- a quick explanation of SQL Server / EF Core
- a comparison of nullable types in TypeScript and C#
- a short discussion of why strong contracts matter across teams
- a brief note on why one API serving many clients helps scaling teams

## If You Need To Save Time

If the talk is running long, cut:

- detailed CSS/animation discussion
- deep EF Core explanation
- long walkthroughs of validation code
- repeated demonstrations of the same CRUD action in both frontends

Keep:

- React walkthrough
- API overview
- Razor walkthrough
- one or two direct code comparisons
- final enterprise takeaway

## Q&A Prep

Likely questions:

### "Why use Razor at all if React exists?"
Answer:
"Razor is useful for server-rendered apps, internal tools, simpler delivery models, and teams that want .NET end-to-end. It also works well when SEO or simpler hosting models matter."

### "Why not just use Node for the backend?"
Answer:
"You can. The point is not that Node is bad. The point is that .NET is a strong option, especially in enterprise environments where SQL Server, Azure, identity, and long-term support matter."

### "Is this trying to replace frontend frameworks?"
Answer:
"No. It’s showing that .NET backends pair well with frontend frameworks, and that frontend developers can move into that backend space more easily than they might think."

### "How hard is the move from TypeScript to C#?"
Answer:
"Usually easier than people expect. The concepts transfer well. Most of the learning is around syntax, framework conventions, and backend tooling."
