# Lesson 4: WebAssembly - When the Browser Runs Your App

## Learning Objectives

After completing this lesson, you will understand:

- What WebAssembly means in practice for Blazor apps
- How WASM changes deployment, performance, and capabilities
- When WASM is a good fit for engineering tools
- Common pitfalls: load size, caching, and offline assumptions
- A practical hybrid strategy for the Engineering Project Manager

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

This lesson introduces a Blazor/Web system concept that you will apply directly to the Engineering Project Manager.

### Why it matters

Because web apps demand clear boundaries between UI, state, services, and data access—otherwise the system becomes fragile.

### When to use it (and when not to)

Use these patterns whenever the app grows beyond a few pages and a few components.

### Where you will see it in real systems

Production tools: dashboards, admin panels, reporting apps, customer portals.

### How it works (mental model)

Define a mental model first (what runs where, who owns state, how data flows), then implement with small, testable building blocks.

### What Changes with WASM

With WASM:
- your UI and .NET runtime run in the browser
- your server becomes an API + static file host

This is powerful, but it has tradeoffs:
- initial download size
- cold-start time
- browser constraints

### When WASM Is Great for Automation Tools

- dashboards that must remain responsive
- data visualization and filtering locally
- intermittent connectivity scenarios
- heavy client-side computation (within reason)

### When Interactive Server Is Better

- internal tools with stable low-latency networks
- large enterprise auth and server access patterns
- minimal client footprint is important

### Hybrid Strategy

You can mix:
- SSR for fast first load
- Interactive Server for forms and CRUD
- WASM for analytics pages

Choose intentionally.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Identify a WASM Candidate Page

Good candidate:
- Analytics page (charts, aggregations)

Bad candidate:
- auth-heavy admin panels (often better server-side)

### Step 2: Design the API Contract

If the analytics page is WASM, it should fetch from `/api/...` endpoints.

Keep DTOs small and stable.

### Step 3: Implement a Simple Client-Side Aggregation

Example:
- Fetch project list
- Compute totals by status
- Render chart/table

This proves the WASM concept without needing React or other tooling.

---

## Exercises (Do These Before Moving On)

1) Pick one page in your app that would benefit from WASM and justify it.
2) Define a DTO contract for that page (what data does it really need?).
3) Implement a simple client-side aggregation and show the result in the UI.

---

## Key Takeaways

1. WASM moves execution to the browser; the server becomes an API.
2. WASM is great for responsive analytics and local processing.
3. Interactive Server is often simpler for CRUD and internal tools.
4. Hybrid strategies are common in real products.

---

## Next Steps

Next module: you'll connect your app to a real database using EF Core, while keeping your OOP discipline and clean architecture.
