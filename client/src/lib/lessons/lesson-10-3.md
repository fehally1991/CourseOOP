# Lesson 3: Authentication and Authorization - Just Enough to Be Real

## Learning Objectives

After completing this lesson, you will understand:

- The difference between authentication and authorization
- Why roles/claims matter in engineering tools
- How to protect pages and actions in Blazor
- How to design permission checks without sprinkling logic everywhere
- How to keep security simple but correct

---

## Part 1: The Conceptual Foundation (Theory - 60%)

### What it is

**Authentication** answers: *Who are you?*  
**Authorization** answers: *What are you allowed to do?*

In business tools, authorization is often implemented using:
- roles (Admin, Engineer, Viewer)
- claims (capabilities like `can:delete_project`)

### Why it matters

In automation environments, access control is not optional:

- not everyone can change settings
- not everyone can approve work
- not everyone can delete records

Without authorization, your tool becomes a risk.

### When to use it (and when not to)

Use auth when:
- your app has more than one type of user
- actions have consequences (delete, approve, publish)

Avoid overcomplicating auth early:
- keep a small role model first
- grow into claims when needed

### Where you will see it in real systems

- SCADA roles (operator vs engineer vs admin)
- historian permissions
- IT-managed enterprise portals

### How it works (mental model)

Authentication creates an identity (a principal).  
Authorization checks that identity against rules before allowing actions.

**Important:** UI checks are convenience. Server checks are security.

### Common pitfalls

- trusting the UI only (anyone can call your API)
- scattering role checks everywhere (centralize policy)
- storing secrets in client code (never do this)

---

## Part 2: Implementing in the Engineering Project Manager (Practice - 40%)

### Step 1: Add an Auth Concept

Use a minimal auth approach appropriate for your architecture.
Even if it is a simplified training implementation, keep boundaries clear.

### Step 2: Protect Routes

Protect edit/admin pages.
Redirect to login or show access denied.

### Step 3: Protect Actions

Hide or disable buttons for unauthorized users.
But also enforce on the server side.

UI checks are convenience; server checks are security.

---

## Exercises (Do These Before Moving On)

1) Add a Viewer role and ensure they cannot see Edit/Delete actions.
2) Protect the API endpoints so unauthorized calls are rejected.
3) Write down your permission matrix (role → allowed actions).

---

## Key Takeaways

1. Authentication identifies the user; authorization controls actions.
2. Roles/claims are practical and common in real tools.
3. Protect both UI and server; never trust only the UI.
4. Centralize permission logic to avoid scattered checks.

---

## Next Steps

Next, you'll improve performance and UX so the app remains smooth with real data volumes.
