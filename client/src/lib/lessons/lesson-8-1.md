# Lesson 1: SSR vs Interactive Server - Choose Intentionally

## Learning Objectives

After completing this lesson, you will understand:

- What SSR is and why it is fast and scalable
- What Interactive Server is and how events travel
- How latency affects UI behavior in real deployments
- How to decide which parts of the app should be interactive
- How to avoid building the wrong architecture by accident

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

### The Mental Model

Blazor can deliver UI in multiple ways:

- **SSR**: server produces HTML; browser displays it.
- **Interactive Server**: UI logic runs on the server; browser sends UI events.

The mistake is to treat these as 'just options'. They are architectural decisions.

### Automation Analogy

- SSR is like a static HMI screen image: fast to load, no interaction logic.
- Interactive Server is like a thin client HMI connected to a PLC/SCADA server: events go over the network.

### Why Latency Matters

### Round-trip UX toolkit (what to do when every click is a network trip)

In Interactive Server, most UI actions are **round-trips**:

1) user action in the browser  
2) event goes to the server (SignalR / WebSocket)  
3) server runs C# logic and re-renders  

4) a small render diff comes back  
5) the browser updates only what changed

That means your UI must be designed like a real control system: **every command needs feedback**.

Use this toolkit:

- **Loading indicators** for any action that triggers work (fetch, save, navigation that loads data)  
- **Disable buttons** during the operation to avoid double commands  
- **Debounce text inputs** (search/filter) so you don’t send a message on every keystroke  
- **Batch changes** when possible (one update instead of many small updates)  
- **Avoid chatty components** that trigger a fetch on every render

If you design for round-trips intentionally, Interactive Server feels “desktop-like” even on real networks.

If your HMI is in a control room with 5 ms latency, everything feels instant.
If your user is on a VPN with 150 ms latency, every click becomes noticeable.

So you must design:
- loading states
- debounced inputs
- fewer roundtrips

### Practical Rule

Start with SSR.
Add interactivity only where the user needs it:
- forms
- filtering
- live dashboards

Keep non-interactive pages SSR for speed.

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Make the Dashboard SSR-Friendly

Ensure your dashboard can render without relying on client-side JS or interactive-only APIs.

- Render projects as HTML
- Only enable interactivity where needed (filters, buttons)

### Step 2: Isolate Interactivity to Components

Instead of making the whole page interactive, put interactivity inside:
- `FiltersPanel`
- `ProjectGrid`

This keeps first-load fast.

### Step 3: Add Loading States

When a click triggers server work, always show feedback:

```razor
@if (IsLoading)
{
    <p>Loading...</p>
}
else
{
    <QuickGrid Items="FilteredProjects"> ... </QuickGrid>
}
```

This is like 'command accepted' feedback in a control system.

---

## Exercises (Do These Before Moving On)

1) Identify one page that should stay SSR-only and explain why.
2) Identify one component that should be interactive and list the events it handles.
3) Add a loading indicator to at least one data fetch operation.

---

## Key Takeaways

1. SSR and Interactive Server are architectural tools, not random toggles.
2. Latency changes how your UI feels; design for it.
3. Start SSR, add interactivity where it creates value.
4. Good UX includes feedback for every user action.

---

## Next Steps

Next, you'll go deep into the component lifecycle so you can predict what runs when—and stop guessing.
