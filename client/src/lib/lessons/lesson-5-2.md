# Lesson 2: HTTP and HTTPS - The Protocol of Real Web Applications

## Learning Objectives

After completing this lesson, you will understand:

- What **HTTP** is and why every web application depends on it
- How **HTTP methods** map to real application actions (CRUD)
- What **headers** and **body** are, and where data lives in a request
- The most important **status codes** and how to interpret them
- What **HTTPS** actually protects (and what it does not)
- How this maps directly to the Engineering Project Manager flows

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

### HTTP: The Communication Contract of the Web

If you come from automation, think of HTTP as a standardized protocol like:

- Modbus (register reads/writes)
- DNP3 (points + events)
- OPC UA (structured data + browsing)

The difference: HTTP is the protocol used by browsers and web servers.

At its core, HTTP is just a structured message:

- A method (what do you want?)
- A URL (where?)
- Optional headers (metadata)
- Optional body (data payload)

### HTTP Methods: The Web Equivalent of “Operations”

Most application behavior can be described as CRUD:

- **Create**
- **Read**
- **Update**
- **Delete**

HTTP gives you standard methods for this:

- **GET** → Read (fetch data)
- **POST** → Create (send data to create something)
- **PUT** → Update (replace/update something)
- **DELETE** → Delete

#### Example: Project Manager API Mapping

- Get all projects → `GET /api/projects`
- Get project details → `GET /api/projects/123`
- Create project → `POST /api/projects`
- Update project → `PUT /api/projects/123`
- Delete project → `DELETE /api/projects/123`

Even if you start with SSR and no API, this mapping is how you think about data flow.

### Where Does Data Go? URL vs Headers vs Body

**URL**
- Identifies the resource
- Often includes parameters (e.g., `/projects/123`)
- Can include query string filters (e.g., `/projects?status=InProgress`)

**Headers**
- Metadata about the request/response
- Example: `Content-Type`, authentication tokens, caching directives

**Body**
- The payload (usually JSON for modern apps)
- Used mostly with POST/PUT/PATCH

#### JSON: The Default Language of Web Data

Your WinForms app passed objects in memory.

On the web, you serialize data into a text format, most commonly **JSON**:

```json
{
  "id": 123,
  "name": "Substation Z Upgrade",
  "status": "In Progress",
  "budgetHours": 120
}
```

JSON is just a data representation.
It is not “better than objects”.
It’s what allows two systems to exchange data over HTTP.

### Status Codes: How the Server Talks Back

When a request finishes, the server responds with a status code.

You don’t need to memorize all of them.
You need to know the ones you will see every day:

**Success**
- `200 OK` → request succeeded, response contains data
- `201 Created` → created successfully (common after POST)
- `204 No Content` → succeeded, no response body (common after DELETE)

**Client Errors**
- `400 Bad Request` → invalid input (validation failed)
- `401 Unauthorized` → not logged in / missing auth
- `403 Forbidden` → logged in, but not allowed
- `404 Not Found` → resource doesn’t exist

**Server Errors**
- `500 Internal Server Error` → unexpected failure on server

Automation analogy:

- Status codes are like diagnostic codes on a relay/RTAC:
  they tell you what happened in a standardized way.

### HTTPS: Why It Exists

HTTP sends data as plain text over the network.

HTTPS is HTTP + encryption (TLS).

HTTPS protects:

- confidentiality (no one can read your traffic)
- integrity (traffic cannot be modified silently)
- authentication (you are talking to the server you think you are)

It does not magically secure your application logic.
If you expose an endpoint that allows deleting projects without authorization, HTTPS will not fix that.

HTTPS secures the pipe, not the rules.

---

## Part 2: Applying This to Our System (Practice - 40%)

### Step 1: Describe Our Requests in Plain English

Take these actions and describe them as HTTP:

1) “Load the dashboard list of projects”
2) “Open project details”
3) “Create a new project”
4) “Update project status”
5) “Delete a project”

Now map them to:

- method
- URL
- body (if needed)
- expected status code

### Step 2: A Practical Debugging Mindset

When something breaks in a web app, ask:

1. Did the browser send the request?
2. Did the server receive it?
3. What status code came back?
4. What did the response body say?

This mindset will save you hours when you start integrating Blazor with APIs and databases.

### Step 3: “Contract Thinking”

In automation you think in terms of signal contracts:

- scaling
- units
- limits
- meaning

In web you think in terms of API contracts:

- request shape
- response shape
- status codes
- validation errors

This is why DTOs exist (Module 9).

---

## Key Takeaways

1. HTTP is the standard request/response protocol of the web
2. Methods map naturally to CRUD
3. JSON is the common data format for web apps
4. Status codes are how the server communicates success/failure
5. HTTPS secures the communication channel, not your business rules

---

## Next Steps

In the next lesson, you will learn how Blazor fits into these concepts:

- SSR (Server-Side Rendering)
- Interactive Server
- WebAssembly (WASM)

You will understand what code runs where, and how data moves between client and server.
