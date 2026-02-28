# Lesson 3: SSR vs Interactive Server vs WebAssembly - Choosing the Right Blazor Model

## Learning Objectives

After completing this lesson, you will understand:

- What **SSR (Server-Side Rendering)** means in practice
- What **Interactive Server** means and why it feels like a desktop app
- What **WebAssembly (WASM)** means and what changes when code runs in the browser
- The real tradeoffs: latency, scalability, offline behavior, deployment complexity
- How to choose the right model for each part of the Engineering Project Manager
- A practical “decision framework” you can apply to real projects

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

Interactive Server is a Blazor model where components execute on the server, and the browser becomes a thin rendering client connected through a persistent SignalR channel (usually WebSockets).

### Why it matters

It gives you a desktop-like programming model (full .NET on the server, easy access to DB/files) while still delivering a modern web UI. But you trade off scalability and network dependency.

### When to use it (and when not to)

Use Interactive Server when:
- users are on stable networks
- you want rapid development without building a separate API first
- you need server-side access to protected resources

Avoid it when:
- you need offline behavior
- you expect high-latency networks
- you want the UI to scale independently of server memory per user

### Where you will see it in real systems

Common in internal engineering tools:
- dashboards
- admin panels
- report tools

Especially where the backend already exists and the UI is mostly forms and tables.

### How it works (mental model)

A persistent WebSocket stays open. A Microsoft JS bridge captures browser events and sends them to the server. The server re-renders components, computes a render-tree diff (not full HTML), and sends a small render batch back over SignalR. The JS applies DOM updates without full page reload.

### The Most Important Question: Where Does the Code Run?

Blazor is not one thing.
Blazor is a component model that can run in different hosting modes.

The key question is always:

> Where does the code run after the user clicks?

Different modes answer this differently.

### SSR (Server-Side Rendering)

In SSR, the server generates HTML and sends it to the browser.

- Browser receives HTML
- Browser renders it
- No “live” component interactivity by default

SSR is great for:

- fast first render
- SEO (if you care)
- simple pages that mostly display data
- low client requirements

SSR feels like:

- “server builds the screen”
- “browser is just a renderer”

Automation analogy:

- SSR is like an HMI screen that is fully generated from a central system snapshot.
- Great for display, not great for rich interaction without additional mechanisms.

### Interactive Server

Interactive Server adds a live connection (typically SignalR) so events can be handled on the server.

- HTML is rendered
- A live circuit is established
- Clicks/typing events are sent to the server
- Server runs component code
- Server sends UI diffs back to the browser

This feels very similar to desktop programming:

- you click a button
- a method runs
- the UI updates

But remember: the code runs on the **server**, and the client is sending events across the network.

Pros:
- fast development experience
- full .NET on the server
- easy access to server resources (DB, file system)

Cons:
- network latency affects interaction
- server must maintain many live connections
- scalability considerations

Automation analogy:

- Interactive Server is like a thin-client HMI:
  input events are sent to a central server that executes logic and updates the screen.

### WebAssembly (WASM)

With WASM, the application code runs inside the browser.

- browser downloads the app (assemblies + resources)
- components execute locally
- server is usually just an API + static file host

Pros:
- UI interactions are local (no round-trip per click)
- offline-ish behavior is possible (with caching strategies)
- scaling UI is “cheaper” on the server side

Cons:
- initial download cost
- limited access to server resources directly
- you must think in terms of client/server boundaries early

Automation analogy:

- WASM is like deploying logic closer to the edge.
  It reduces dependence on a central server for every UI interaction.

### The Tradeoff Table (The Practical Reality)

Ask these questions:

1) **Is first load speed important?**
- SSR is excellent
- Interactive Server is good
- WASM depends on download size

2) **Is click/typing latency important?**
- Interactive Server depends on network latency
- WASM is local and fast

3) **Do you need direct access to server resources?**
- Interactive Server is easiest
- WASM requires APIs

4) **Do you need to scale to many users?**
- SSR scales well
- Interactive Server requires careful planning
- WASM scales UI well, but API still needs scaling

---

## Part 2: Applying This to Our System (Practice - 40%)

### Step 1: Decide What Each Part Should Be

For the Engineering Project Manager, you can make smart choices:

**Good SSR candidates**
- Landing page
- Read-only project list pages
- Reports that are mostly “view only”

**Good Interactive Server candidates**
- Create/Edit forms
- Complex tables with filters and inline editing
- Workflows that feel like a desktop tool

**Good WASM candidates**
- Heavy analytics dashboards (charts, interactive visualizations)
- “offline-ish” viewing of cached data
- UI-heavy experiences where latency matters

### Step 2: A Practical Default Strategy

A strong strategy for Phase 2 is:

1. Start SSR for structure and pages
2. Add Interactive Server only where interactivity is needed
3. Introduce WASM later for specific UI-heavy features

This matches real-world engineering:
- start simple
- make tradeoffs intentionally
- evolve as complexity grows

### Step 3: The “Network Round-Trip” Awareness

In Interactive Server mode, every click can result in a round-trip:

- click → event to server → server logic → UI diff back

This is fine for most business apps.
But for rapid UI interactions (dragging sliders, high-frequency UI), you should think twice.

---

## Key Takeaways

1. Blazor is a component model that can run in different modes
2. SSR: server sends HTML (great for display)
3. Interactive Server: server runs UI logic with live connection (desktop-like)
4. WASM: browser runs UI logic (fast interaction, needs APIs)
5. The best architecture is a conscious choice, not a default button click

---

## Next Steps

In the next lesson, you will learn the “full path of data” in a web application:

- Domain models vs DTOs
- Where state lives (URL, memory, storage, database)
- A clear mental model for building the Phase 2 version of the Project Manager
