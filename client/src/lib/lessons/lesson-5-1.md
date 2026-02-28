# Lesson 1: How the Web Works - Client, Server, and the Request/Response Cycle

## Learning Objectives

After completing this lesson, you will understand:

- What the **client** and **server** are in a web application, and what runs where
- The **request/response** cycle and why it is the core of the web
- Why HTTP is **stateless**, and what that means for your application design
- The difference between **UI state** and **data state**
- How these concepts map to automation systems (HMI/SCADA/RTU mindset)
- How this applies to the Engineering Project Manager you built in Phase 1

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson introduces a web concept you must understand before Blazor makes sense.

### Why it matters

Because Blazor is still the web. If you don't understand HTTP, client/server, and rendering models, you'll be debugging blind.

### When to use it (and when not to)

Use this knowledge every time you design routes, APIs, auth, and data flow.

### Where you will see it in real systems

Every web-based engineering tool: web HMIs, dashboards, portals, reporting sites.

### How it works (mental model)

The web is request/response with state management layered on top. Blazor adds rendering models (SSR, Interactive Server, WASM) that change where code runs and how updates flow.

### Why This Matters (Especially If You Come From WinForms)

In Phase 1, you built a WinForms application. In desktop development, your app is a single process:

- Your UI code runs on the same machine as your data and logic
- You can keep objects in memory forever
- You click a button, and the method runs immediately in the same process

Web development feels similar on the surface, but the execution model is different.

If you don't understand the web execution model, you will eventually hit problems like:

- “Why did my state reset?”
- “Why is this slower than WinForms?”
- “Why does this work locally but not after deploy?”
- “Why did my app lose the selected project after refresh?”

So before we write a single Blazor line, we need to understand the **flow of data**.

### The Client and the Server

A web application is split into two worlds:

**Client (Browser)**
- Renders the UI (HTML/CSS)
- Runs user interactions (clicks, typing)
- May run some application logic (depending on the architecture)

**Server**
- Stores data (database)
- Exposes APIs and endpoints
- Executes business logic (depending on the architecture)
- Generates UI (in SSR scenarios)

An automation analogy:

- **Client** is your HMI screen (what the operator sees)
- **Server** is your SCADA/historian/backend (where truth lives)

You can change an HMI screen all you want, but the authoritative data is often on the server side.

### The Request/Response Cycle (The Web’s Scan Cycle)

PLC engineers understand the scan cycle:

1. Read inputs
2. Execute logic
3. Write outputs
4. Repeat

The web has its own “cycle”, but it’s event-based instead of constant scanning:

1. Client sends a **request**
2. Server processes the request
3. Server sends a **response**
4. Client renders the result

That’s it. No continuous scan. No implicit memory between requests.

The request/response cycle is the fundamental unit of work on the web.

#### Example: Loading the Project Dashboard

When your user opens your Project Manager:

1. Browser requests the page (e.g., `/projects`)
2. Server generates a response (HTML, maybe plus data)
3. Browser renders the dashboard

#### Example: Saving a Project

When the user clicks “Save”:

1. Browser sends a request containing the project data
2. Server validates and stores the data
3. Server responds with success or error
4. Browser updates the UI

### Stateless: The Web Doesn’t “Remember” You Automatically

HTTP is **stateless**.

That means the server does not automatically remember:

- who you are
- what you clicked before
- which project you selected
- what was in your form

Each request is independent.

In WinForms, you could do:

```csharp
public class AppState
{
    public Project? SelectedProject { get; set; }
}
```

…and keep it alive for hours.

On the web, a simple page refresh can destroy client-side state if you are not intentional.

So you must decide:

- What state must survive refresh?
- Where is that state stored?
- Who is the source of truth?

### UI State vs Data State (The Source of Truth Question)

**UI State**: purely visual or interaction-related
- Which tab is open
- Which row is selected
- Current text typed in a filter box
- A modal dialog open/closed

**Data State**: information that must be correct and persistent
- Projects
- Employees
- Assignments
- Logged hours
- Calculated costs

A common mistake is treating data state like UI state.

In real systems:

- UI state can be ephemeral
- Data state must be durable and consistent

Automation analogy:

- UI state is like the current screen on an HMI
- Data state is like the actual values in the PLC/RTU/historian

---

## Part 2: Applying This to Our System (Practice - 40%)

We will start Phase 2 with a mental model of a “real web app” version of the Project Manager.

### Step 1: Identify What Runs Where

For the Engineering Project Manager:

**Client responsibilities**
- Render dashboard: list projects, show status badges, show totals
- Collect user input: create/edit projects
- Send requests: “save”, “delete”, “filter”, “load details”

**Server responsibilities**
- Validate business rules
- Persist data (database or file)
- Calculate authoritative totals (if needed)
- Enforce authentication/authorization (Module 10)

### Step 2: Map Actions to Requests

Make a list like this:

- Load dashboard → GET `/projects`
- Load details → GET `/projects/123`
- Create project → POST `/api/projects`
- Update project → PUT `/api/projects/123`
- Delete project → DELETE `/api/projects/123`

You don’t need to implement all of this today.
But you should think this way from now on.

### Step 3: The “Refresh Test”

A simple test that reveals whether you understand web:

> If I refresh the page, what happens?

- Does the selected project remain selected?
- Does the list reload correctly?
- Does my app break?

This is the difference between “I made a UI” and “I made a web application”.

---

## Key Takeaways

1. The web is based on **request/response** (not a scan cycle)
2. HTTP is **stateless** by default — you must design state intentionally
3. Separate **UI state** from **data state**
4. Think in terms of: “What runs on the client?” and “What runs on the server?”
5. This is the foundation for understanding SSR, server interactivity, and WebAssembly

---

## Next Steps

In the next lesson, you will learn the practical vocabulary of the web:

- HTTP methods (GET/POST/PUT/DELETE)
- status codes
- JSON
- HTTPS and why it exists
