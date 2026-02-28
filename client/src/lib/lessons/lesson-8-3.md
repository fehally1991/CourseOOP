# Lesson 3: State Patterns - URL State, AppState, and Browser Storage

## Learning Objectives

After completing this lesson, you will understand:

- How to store state in the URL so users can share links
- How to centralize UI state in an AppState service
- How to use browser storage responsibly (Local/Session)
- How to prevent state from becoming a hidden global mess
- How to design state the same way you design control logic: explicit and observable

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

### Why State Is Hard

State is easy when you have one page.
State becomes hard when you have:
- filters
- selection
- editing
- navigation

### State Options

1) **URL state**: best for shareable filters and navigation
2) **AppState service**: best for app-wide UI context
3) **Browser storage**: best for user preferences

### The Automation Rule

State must be:
- explicit
- observable
- owned by one place

If not, debugging becomes a nightmare.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Store Filters in the URL

When filters change, update the query string:

- `?status=In%20Progress&site=Astoria`

When the page loads, read from the URL and apply filters.

This makes your dashboard links shareable.

### Step 2: Use AppState for Cross-Cutting Context

Keep things like SelectedSite, Theme, and User preferences in `AppState`.
Make updates raise `Changed` events (as you built in Module 7).

### Step 3: Persist Preferences

Example preferences:
- last selected site
- items per page

Store them in browser storage **only** when it benefits the user.
Keep the domain model out of storage; store simple primitives.

---

## Exercises (Do These Before Moving On)

1) Make your dashboard filter shareable via query string.
2) Persist 'ItemsPerPage' preference and restore it on load.
3) Write down which state belongs in URL vs AppState vs storage for your app.

---

## Key Takeaways

1. URL state makes apps shareable and debuggable.
2. AppState is for cross-cutting UI context, not business data.
3. Browser storage is for user preferences, not your domain model.
4. Explicit ownership of state prevents chaos.

---

## Next Steps

Next, you'll explore WebAssembly so you can decide when running code in the browser is worth the tradeoff.
