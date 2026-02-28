# Lesson 1: From WinForms Screens to Blazor Pages and Components

## Learning Objectives

After completing this lesson, you will understand:

- How a Blazor application is organized (**Pages**, **Components**, **Layouts**) and how that maps to a WinForms solution
- What **Server-Side Rendering (SSR)** means and why it is a practical starting point when moving from desktop to web
- What “rendering” really is (HTML output) compared to WinForms control painting
- How navigation changes from “swap a UserControl” to “navigate to a route”
- How to plan the first web version of the **Engineering Project Manager** without rewriting your domain logic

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

### Desktop UI vs Web UI: Same Goal, Different Mechanics

In WinForms you create a **window**, place **controls**, and the app stays running on the same machine:

- UI code executes locally
- Your “state” is often in memory (fields, properties, singletons)
- Navigation is usually *show/hide controls* or *swap a UserControl*

On the web, your UI is ultimately **HTML** in a browser:

- The browser renders HTML/CSS
- Your server generates HTML (SSR) or sends data to be rendered by code running in the browser (WASM)
- Navigation is naturally expressed as a **URL**

This is why Blazor feels familiar to desktop developers, but you still need to internalize one key fact:

> **In the web, the URL is part of your application interface.**

### Blazor Building Blocks (The New “Mental Model”)

Think of these as the Blazor equivalents of what you used in WinForms:

#### Pages

A **Page** is a component that has a route:

```razor
@page "/projects"
```

Pages are like “main screens” in WinForms, except they are addressable.

#### Components

A **Component** is a reusable building block:

- Project card
- Status badge
- Filters panel
- Form section

In WinForms, this would be like a UserControl you reuse in multiple places.

#### Layouts

A **Layout** is the “shell” of your app:

- Top bar
- Navigation menu
- Common page structure

In WinForms, this is similar to a main form that hosts different content panels.

### SSR: Why Start Here?

With **SSR (Server-Side Rendering)**, the server returns HTML and the browser displays it.

Why this is great for Phase 2:

- It is easy to reason about: **request → HTML → display**
- It forces a “web mindset” early (routes, stateless thinking)
- It avoids introducing too many moving parts on day one

Later, you will add interactivity (Interactive Server / WASM) intentionally.

### Mapping Your WinForms Navigation to Blazor

In Phase 1 you navigated like this:

- One main panel
- Swap UserControls based on the chosen screen

In Blazor, you navigate like this:

- Define Pages (`/dashboard`, `/projects`, `/projects/12`)
- Create links with `NavLink` or navigate programmatically

This is more than “different syntax” — it changes how users use your system:

- They can bookmark a page
- They can share a link
- They can refresh the browser and still land on the same screen

For real systems (and real customers), this is a big deal.

---

## Part 2: Implementing the First Blazor Structure (Practice - 40%)

In this practice, you will create the initial Blazor structure for the Engineering Project Manager.

### Step 1: Create a Blazor Web App (SSR First)

Create a new project (recommended approach):

```bash
dotnet new blazor -n EngineeringProjectManager.Web
```

What you want at this stage:

- A working app
- A Layout
- Pages folder
- A clear place to build your features

### Step 2: Create the Pages (Skeleton Only)

Create these pages:

- `/` (Dashboard)
- `/projects` (Projects list)
- `/projects/{id:int}` (Project details)

Example for the Projects page:

```razor
@page "/projects"

<h1>Projects</h1>

<p>This page will list projects from the Engineering Project Manager.</p>
```

### Step 3: Create a Layout Navigation Menu

In the layout (or Nav menu), add links:

- Dashboard
- Projects

Use `NavLink` to get active styling automatically:

```razor
<NavLink href="/" Match="NavLinkMatch.All">Dashboard</NavLink>
<NavLink href="/projects">Projects</NavLink>
```

### Step 4: Bring Your Domain With You (No Rewrites)

Your core classes (Project, rules, calculations) from Phase 1 should remain usable.

At this stage:

- Don’t move everything
- Don’t refactor into “enterprise architecture”
- Just make sure your domain can be referenced by the web project

The web UI is **a new presentation layer**, not a new product.

---

## Exercises (Do These Before Moving On)

1) **Screen Mapping Exercise**
- List your WinForms screens from Phase 1
- Write the equivalent routes you want in Blazor

Example:
- WinForms: Project Dashboard → Blazor: `/`
- WinForms: Project Details → Blazor: `/projects/{id}`

2) **Layout Design**
Sketch a simple layout:
- Left nav or top nav?
- Where does the page content render?
- Where will user/session info live later?

3) **SSR Mindset Check**
Explain in one paragraph:
- What happens when a user loads `/projects` in SSR?

---

## Key Takeaways

1. Blazor apps are made of **Pages**, **Components**, and **Layouts**.
2. SSR is the most straightforward bridge from desktop to web.
3. In web apps, the **URL is part of your interface contract**.
4. Your Phase 1 domain is still valuable — Blazor is mainly a new UI layer.

---

## Next Steps

Next lesson, you will learn Razor fundamentals and build the first real dashboard rendering with components.
