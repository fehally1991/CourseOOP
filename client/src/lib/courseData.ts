export interface Lesson {
  id: string;
  title: string;
  moduleId: string;
  lessonNumber: number;
  objectives: string[];
  content: string;
  estimatedTime: number; // in minutes
}

export interface Module {
  id: string;
  title: string;
  moduleNumber: number;
  description: string;
  lessons: Lesson[];
}

// Import lesson content from separate files
import lesson1_1_content from './lessons/lesson-1-1.md?raw';
import lesson1_2_content from './lessons/lesson-1-2.md?raw';
import lesson1_3_content from './lessons/lesson-1-3.md?raw';
import lesson1_4_content from './lessons/lesson-1-4.md?raw';

import lesson2_1_content from './lessons/lesson-2-1.md?raw';
import lesson2_2_content from './lessons/lesson-2-2.md?raw';
import lesson2_3_content from './lessons/lesson-2-3.md?raw';
import lesson2_4_content from './lessons/lesson-2-4.md?raw';

import lesson3_1_content from './lessons/lesson-3-1.md?raw';
import lesson3_2_content from './lessons/lesson-3-2.md?raw';
import lesson3_3_content from './lessons/lesson-3-3.md?raw';
import lesson3_4_content from './lessons/lesson-3-4.md?raw';

import lesson4_1_content from './lessons/lesson-4-1.md?raw';
import lesson4_2_content from './lessons/lesson-4-2.md?raw';
import lesson4_3_content from './lessons/lesson-4-3.md?raw';
import lesson4_4_content from './lessons/lesson-4-4.md?raw';
import lesson5_1_content from './lessons/lesson-5-1.md?raw';
import lesson5_2_content from './lessons/lesson-5-2.md?raw';
import lesson5_3_content from './lessons/lesson-5-3.md?raw';
import lesson5_4_content from './lessons/lesson-5-4.md?raw';
import lesson6_1_content from './lessons/lesson-6-1.md?raw';
import lesson6_2_content from './lessons/lesson-6-2.md?raw';
import lesson6_3_content from './lessons/lesson-6-3.md?raw';
import lesson6_4_content from './lessons/lesson-6-4.md?raw';
import lesson7_1_content from './lessons/lesson-7-1.md?raw';
import lesson7_2_content from './lessons/lesson-7-2.md?raw';
import lesson7_3_content from './lessons/lesson-7-3.md?raw';
import lesson7_4_content from './lessons/lesson-7-4.md?raw';
import lesson8_1_content from './lessons/lesson-8-1.md?raw';
import lesson8_2_content from './lessons/lesson-8-2.md?raw';
import lesson8_3_content from './lessons/lesson-8-3.md?raw';
import lesson8_4_content from './lessons/lesson-8-4.md?raw';
import lesson9_1_content from './lessons/lesson-9-1.md?raw';
import lesson9_2_content from './lessons/lesson-9-2.md?raw';
import lesson9_3_content from './lessons/lesson-9-3.md?raw';
import lesson9_4_content from './lessons/lesson-9-4.md?raw';
import lesson10_1_content from './lessons/lesson-10-1.md?raw';
import lesson10_2_content from './lessons/lesson-10-2.md?raw';
import lesson10_3_content from './lessons/lesson-10-3.md?raw';
import lesson10_4_content from './lessons/lesson-10-4.md?raw';

export const courseData: Module[] = [
  {
    id: "module-1",
    title: "The Object-Oriented Mindset & C# Fundamentals",
    moduleNumber: 1,
    description: "Learn the fundamentals of object-oriented programming and build your first C# application.",
    lessons: [
      {
        id: "lesson-1-1",
        title: "From Ladder Logic to Objects",
        moduleId: "module-1",
        lessonNumber: 1,
        objectives: [
          "The fundamental difference between sequential/imperative programming and object-oriented programming",
          "What an object is, how it differs from a class, and why this distinction matters",
          "The core principles that make OOP powerful: encapsulation, abstraction, modularity, and state management",
          "How OOP relates to real-world problem modeling and why it's superior to tag-based systems for complex applications",
          "The transition path from PLC thinking to OOP thinking",
          "How the .NET ecosystem and C# enable you to build professional applications"
        ],
        estimatedTime: 45,
        content: lesson1_1_content
      },
      {
        id: "lesson-1-2",
        title: "Your First Application: The Project Dashboard",
        moduleId: "module-1",
        lessonNumber: 2,
        objectives: [
          "How to set up Visual Studio for C# development",
          "The structure of a WinForms application and how it differs from console applications",
          "The event-driven programming model and how it relates to UI interactions",
          "How to create a basic form with controls",
          "How to handle user events and respond to them",
          "The relationship between the designer and code-behind"
        ],
        estimatedTime: 50,
        content: lesson1_2_content
      },
      {
        id: "lesson-1-3",
        title: "Modeling Your World: Classes and Objects",
        moduleId: "module-1",
        lessonNumber: 3,
        objectives: [
          "How to design classes that model real-world entities",
          "The difference between properties and fields",
          "How to create properties with getters and setters",
          "How to write methods that operate on object state",
          "How to create constructors to initialize objects",
          "How to work with collections of objects"
        ],
        estimatedTime: 55,
        content: lesson1_3_content
      },
      {
        id: "lesson-1-4",
        title: "Protecting Your Data: Encapsulation",
        moduleId: "module-1",
        lessonNumber: 4,
        objectives: [
          "Why encapsulation is essential for building maintainable code",
          "Access modifiers and their purpose (public, private, protected, internal)",
          "How to use properties to control access to fields",
          "How to validate data in properties",
          "How to enforce business rules through encapsulation",
          "The relationship between encapsulation and object invariants"
        ],
        estimatedTime: 60,
        content: lesson1_4_content
      }
    ]
  },
  {
    id: "module-2",
    title: "Advanced OOP: Inheritance, Polymorphism, and Abstraction",
    moduleNumber: 2,
    description: "Master inheritance hierarchies, polymorphic design, and abstraction principles. Build flexible, maintainable systems.",
    lessons: [
      {
        id: "lesson-2-1",
        title: "Understanding Inheritance - Code Reuse Through Hierarchy",
        moduleId: "module-2",
        lessonNumber: 1,
        objectives: [
          "What inheritance is and why it's useful for code reuse",
          "Base classes and derived classes",
          "Method overriding and virtual methods",
          "The Liskov Substitution Principle",
          "When to use inheritance and when to avoid it",
          "How to design inheritance hierarchies for the Project Manager system"
        ],
        estimatedTime: 55,
        content: lesson2_1_content
      },
      {
        id: "lesson-2-2",
        title: "Polymorphism in Action - Designing Flexible Systems",
        moduleId: "module-2",
        lessonNumber: 2,
        objectives: [
          "What polymorphism means and why it enables flexible code",
          "Static vs. dynamic polymorphism",
          "How polymorphism allows writing generic code",
          "The Open/Closed Principle",
          "Common polymorphism patterns",
          "How to use polymorphism in the Project Manager system"
        ],
        estimatedTime: 60,
        content: lesson2_2_content
      },
      {
        id: "lesson-2-3",
        title: "Abstraction and Interfaces - Building Contracts",
        moduleId: "module-2",
        lessonNumber: 3,
        objectives: [
          "What abstraction means in OOP",
          "Abstract classes and their purpose",
          "Interfaces as contracts for behavior",
          "How to design interfaces that are cohesive and focused",
          "The Interface Segregation Principle",
          "How to apply interfaces in the Project Manager system"
        ],
        estimatedTime: 55,
        content: lesson2_3_content
      },
      {
        id: "lesson-2-4",
        title: "Putting It Together - Building a Hierarchy for the Project Manager",
        moduleId: "module-2",
        lessonNumber: 4,
        objectives: [
          "How to design a complete inheritance hierarchy",
          "How to use polymorphism to handle different project types",
          "How to use interfaces to define contracts",
          "How to apply SOLID principles in practice",
          "How to refactor existing code to use inheritance and polymorphism",
          "Best practices for designing OOP systems"
        ],
        estimatedTime: 65,
        content: lesson2_4_content
      }
    ]
  },
  {
    id: "module-3",
    title: "Collections, LINQ, Async/Await, and Exception Handling",
    moduleNumber: 3,
    description: "Master modern C# development with collections, LINQ queries, asynchronous programming, and robust error handling.",
    lessons: [
      {
        id: "lesson-3-1",
        title: "Collections and Generics - Managing Multiple Objects",
        moduleId: "module-3",
        lessonNumber: 1,
        objectives: [
          "Why collections are essential for managing multiple objects",
          "Generic types and type safety with List<T>, Dictionary<TKey, TValue>, HashSet<T>",
          "The collection hierarchy: IEnumerable<T>, ICollection<T>, IList<T>",
          "Performance characteristics of different collection types",
          "How to choose the right collection for your needs",
          "Practical examples using the Engineering Project Manager system"
        ],
        estimatedTime: 50,
        content: lesson3_1_content
      },
      {
        id: "lesson-3-2",
        title: "LINQ - Querying and Transforming Data",
        moduleId: "module-3",
        lessonNumber: 2,
        objectives: [
          "What LINQ is and why it's powerful for working with collections",
          "Method syntax vs. query syntax",
          "Core LINQ operations: Where, Select, OrderBy, GroupBy, Join, Aggregate",
          "Deferred execution and its performance implications",
          "LINQ to Objects vs. LINQ to Entities",
          "Composing complex queries from simple pieces",
          "Real-world reporting and analysis examples"
        ],
        estimatedTime: 55,
        content: lesson3_2_content
      },
      {
        id: "lesson-3-3",
        title: "Async/Await - Asynchronous Programming for Responsive Applications",
        moduleId: "module-3",
        lessonNumber: 3,
        objectives: [
          "Why asynchronous programming is essential for responsive applications",
          "The difference between synchronous and asynchronous code",
          "How async/await works under the hood",
          "Tasks and Task<T> as the foundation of async",
          "Common async patterns and best practices",
          "How to apply async/await in the Project Manager system"
        ],
        estimatedTime: 60,
        content: lesson3_3_content
      },
      {
        id: "lesson-3-4",
        title: "Exception Handling - Building Robust Systems",
        moduleId: "module-3",
        lessonNumber: 4,
        objectives: [
          "What exceptions are and why they matter",
          "The try-catch-finally pattern",
          "Different exception types and when to use them",
          "How to create custom exceptions",
          "Exception handling best practices",
          "How to build robust error handling in the Project Manager system"
        ],
        estimatedTime: 50,
        content: lesson3_4_content
      }
    ]
  },
  {
    id: "module-4",
    title: "Debugging, Building, and Professional Development",
    moduleNumber: 4,
    description: "Master debugging techniques, build processes, performance optimization, and professional project structure for both desktop and web applications.",
    lessons: [
      {
        id: "lesson-4-1",
        title: "Debugging Techniques and Visual Studio Debugger Tools",
        moduleId: "module-4",
        lessonNumber: 1,
        objectives: [
          "The difference between debugging and testing",
          "How to use Visual Studio's debugger effectively",
          "Breakpoints, watches, and stepping through code",
          "Debugging async code and multithreaded applications",
          "Common debugging techniques and strategies",
          "How to find and fix bugs systematically"
        ],
        estimatedTime: 55,
        content: lesson4_1_content
      },
      {
        id: "lesson-4-2",
        title: "Building and NuGet Packages",
        moduleId: "module-4",
        lessonNumber: 2,
        objectives: [
          "How the C# build process works",
          "Project structure and organization",
          "NuGet packages and dependency management",
          "How to install and manage packages",
          "Creating your own NuGet packages",
          "Build configurations and release vs. debug builds"
        ],
        estimatedTime: 50,
        content: lesson4_2_content
      },
      {
        id: "lesson-4-3",
        title: "Performance Profiling and Optimization",
        moduleId: "module-4",
        lessonNumber: 3,
        objectives: [
          "What performance profiling is and why it matters",
          "Common performance bottlenecks",
          "Using Visual Studio's profiler",
          "Memory profiling and garbage collection",
          "CPU profiling and optimization",
          "Performance best practices"
        ],
        estimatedTime: 55,
        content: lesson4_3_content
      },
      {
        id: "lesson-4-4",
        title: "Best Practices and Project Structure",
        moduleId: "module-4",
        lessonNumber: 4,
        objectives: [
          "Generic project structure patterns for both WinForms and Blazor",
          "The Repository pattern for data access",
          "The Service layer pattern for business logic",
          "Dependency injection and inversion of control",
          "Key differences between desktop and web applications",
          "How to design applications that transition from desktop to web"
        ],
        estimatedTime: 60,
        content: lesson4_4_content
      }
    ]
  },
  {
    id: "module-5",
    title: "Web Foundations for Automation Engineers",
    moduleNumber: 5,
    description: "Understand how the web works so you can build Blazor apps with the right mental model.",
    lessons: [
      {
        id: "lesson-5-1",
        title: "How the Web Works: Client, Server, and the Request/Response Cycle",
        moduleId: "module-5",
        lessonNumber: 1,
        objectives: [
          "How client/server communication works at a high level",
          "What a request and response are, and why the web is stateless",
          "How to trace a user action from UI to server and back",
          "How this maps to automation systems you already know"
        ],
        estimatedTime: 45,
        content: lesson5_1_content
      },
      {
        id: "lesson-5-2",
        title: "HTTP and HTTPS: Methods, Status Codes, and JSON",
        moduleId: "module-5",
        lessonNumber: 2,
        objectives: [
          "The most important HTTP methods and when to use each",
          "Common status codes and what they mean in practice",
          "What JSON is and why APIs use it",
          "How HTTPS protects your data and why it matters"
        ],
        estimatedTime: 45,
        content: lesson5_2_content
      },
      {
        id: "lesson-5-3",
        title: "SSR, Interactive Server, and WebAssembly: Picking the Right Model",
        moduleId: "module-5",
        lessonNumber: 3,
        objectives: [
          "What SSR is and why it is fast for first load",
          "How Interactive Server works and how events travel",
          "What WebAssembly changes and when it is worth it",
          "How to choose an approach based on real constraints"
        ],
        estimatedTime: 55,
        content: lesson5_3_content
      },
      {
        id: "lesson-5-4",
        title: "Data Flow and State: DTOs, Storage, and a Real Web Architecture",
        moduleId: "module-5",
        lessonNumber: 4,
        objectives: [
          "How data flows through UI, services, APIs, and databases",
          "What DTOs are and why boundaries matter",
          "Where state should live (URL, memory, storage, DB)",
          "How to design the Engineering Project Manager as a real web system"
        ],
        estimatedTime: 55,
        content: lesson5_4_content
      }
    ]
  },
  {
    id: "module-6",
    title: "Blazor Fundamentals: Pages, Razor, Routing, and Forms",
    moduleNumber: 6,
    description: "Build the web version of your Engineering Project Manager using Blazor fundamentals.",
    lessons: [
      {
        id: "lesson-6-1",
        title: "From WinForms Screens to Blazor Pages and Layouts",
        moduleId: "module-6",
        lessonNumber: 1,
        objectives: [
          "How Blazor Pages and Layouts replace WinForms navigation patterns",
          "How routing works and how pages are discovered",
          "How to structure your app like a real product",
          "How to keep responsibilities clear between UI and services"
        ],
        estimatedTime: 50,
        content: lesson6_1_content
      },
      {
        id: "lesson-6-2",
        title: "Razor Fundamentals Applied to the Project Dashboard",
        moduleId: "module-6",
        lessonNumber: 2,
        objectives: [
          "How Razor blends C# and markup safely",
          "How to render lists, conditionals, and formatted values",
          "How to build the first version of the web dashboard",
          "How to keep UI logic clean and predictable"
        ],
        estimatedTime: 55,
        content: lesson6_2_content
      },
      {
        id: "lesson-6-3",
        title: "Routing and Navigation: URLs that Feel Like a Real App",
        moduleId: "module-6",
        lessonNumber: 3,
        objectives: [
          "How to navigate using URLs and route parameters",
          "How to build a Project Details page using an ID route parameter",
          "How query strings enable shareable filters",
          "How navigation becomes part of your system design"
        ],
        estimatedTime: 55,
        content: lesson6_3_content
      },
      {
        id: "lesson-6-4",
        title: "Forms and Validation: Create/Edit Projects with EditForm",
        moduleId: "module-6",
        lessonNumber: 4,
        objectives: [
          "How to build Create/Edit forms using EditForm",
          "How validation works with DataAnnotations",
          "How to show validation feedback in a professional way",
          "How to connect forms to your service layer"
        ],
        estimatedTime: 60,
        content: lesson6_4_content
      }
    ]
  },
  {
    id: "module-7",
    title: "Component Architecture: Building a Professional UI",
    moduleNumber: 7,
    description: "Turn pages into reusable components and production-ready tables.",
    lessons: [
      {
        id: "lesson-7-1",
        title: "Componentize the Dashboard: UI as Architecture",
        moduleId: "module-7",
        lessonNumber: 1,
        objectives: [
          "How to extract reusable components from pages",
          "How SRP applies to UI components",
          "How to design stable component APIs",
          "How to build core building blocks for your app"
        ],
        estimatedTime: 55,
        content: lesson7_1_content
      },
      {
        id: "lesson-7-2",
        title: "Parameters and EventCallback: Clean Parent/Child Communication",
        moduleId: "module-7",
        lessonNumber: 2,
        objectives: [
          "How to pass data into components using parameters",
          "How to raise events from child components using EventCallback",
          "How to model UI interaction as explicit signal flow",
          "How to keep state ownership predictable"
        ],
        estimatedTime: 55,
        content: lesson7_2_content
      },
      {
        id: "lesson-7-3",
        title: "Cascading Values and Layout State: Share Without Chaos",
        moduleId: "module-7",
        lessonNumber: 3,
        objectives: [
          "When cascading parameters are appropriate and when they are harmful",
          "How Layouts centralize shared wiring",
          "How to build an observable AppState service",
          "How to avoid global-variable UI architecture"
        ],
        estimatedTime: 55,
        content: lesson7_3_content
      },
      {
        id: "lesson-7-4",
        title: "QuickGrid: Production Tables for Real Engineering Data",
        moduleId: "module-7",
        lessonNumber: 4,
        objectives: [
          "How to replace naive tables with QuickGrid",
          "How to implement sorting and paging",
          "How to template columns for custom rendering",
          "How to keep engineering tables usable at scale"
        ],
        estimatedTime: 50,
        content: lesson7_4_content
      }
    ]
  },
  {
    id: "module-8",
    title: "Interactivity, Lifecycle, and State",
    moduleNumber: 8,
    description: "Make your UI predictable and understand Blazor rendering models.",
    lessons: [
      {
        id: "lesson-8-1",
        title: "SSR vs Interactive Server: Choose Intentionally",
        moduleId: "module-8",
        lessonNumber: 1,
        objectives: [
          "How SSR and Interactive Server differ operationally",
          "How latency impacts UI behavior in real deployments",
          "How to isolate interactivity where it creates value",
          "How to avoid accidental architectural complexity"
        ],
        estimatedTime: 55,
        content: lesson8_1_content
      },
      {
        id: "lesson-8-2",
        title: "Component Lifecycle: Predictable Rendering",
        moduleId: "module-8",
        lessonNumber: 2,
        objectives: [
          "What triggers rendering and re-rendering",
          "When lifecycle methods run and how to use them correctly",
          "How to prevent accidental refetching and loops",
          "How to debug lifecycle issues with observation"
        ],
        estimatedTime: 60,
        content: lesson8_2_content
      },
      {
        id: "lesson-8-3",
        title: "State Patterns: URL State, AppState, and Browser Storage",
        moduleId: "module-8",
        lessonNumber: 3,
        objectives: [
          "How to store state in the URL for shareable behavior",
          "How to centralize UI context in an AppState service",
          "How to use browser storage for preferences responsibly",
          "How to keep state explicit and observable"
        ],
        estimatedTime: 60,
        content: lesson8_3_content
      },
      {
        id: "lesson-8-4",
        title: "WebAssembly: When the Browser Runs Your App",
        moduleId: "module-8",
        lessonNumber: 4,
        objectives: [
          "What WebAssembly means for Blazor apps",
          "When WASM is worth the tradeoff",
          "How to design API contracts for a WASM UI",
          "How to plan a practical hybrid strategy"
        ],
        estimatedTime: 55,
        content: lesson8_4_content
      }
    ]
  },
  {
    id: "module-9",
    title: "Data Access and System Architecture",
    moduleNumber: 9,
    description: "Connect to a real database and introduce an API boundary.",
    lessons: [
      {
        id: "lesson-9-1",
        title: "Domain vs DTO vs UI Models: Keep Your Boundaries Clean",
        moduleId: "module-9",
        lessonNumber: 1,
        objectives: [
          "The difference between domain models, DTOs, and UI models",
          "Why boundaries prevent long-term maintenance pain",
          "How to avoid binding EF entities directly to the UI",
          "How to design stable contracts between layers"
        ],
        estimatedTime: 55,
        content: lesson9_1_content
      },
      {
        id: "lesson-9-2",
        title: "EF Core Setup: DbContext, Migrations, and SQLite/SQL Server",
        moduleId: "module-9",
        lessonNumber: 2,
        objectives: [
          "How to set up EF Core with a DbContext",
          "How migrations evolve schema safely",
          "How to choose SQLite vs SQL Server",
          "How to seed initial data for development and demos"
        ],
        estimatedTime: 70,
        content: lesson9_2_content
      },
      {
        id: "lesson-9-3",
        title: "Repository and Service Layers: OOP Discipline in Data Access",
        moduleId: "module-9",
        lessonNumber: 3,
        objectives: [
          "How to define repositories and services with clear responsibilities",
          "How interfaces protect you from storage changes",
          "How to enforce business rules in the service layer",
          "How to keep async data access predictable"
        ],
        estimatedTime: 65,
        content: lesson9_3_content
      },
      {
        id: "lesson-9-4",
        title: "API Boundary: Blazor UI Consuming a WebAPI",
        moduleId: "module-9",
        lessonNumber: 4,
        objectives: [
          "Why an API boundary matters in production",
          "How to design REST endpoints for your domain",
          "How to consume APIs using HttpClient in Blazor",
          "How to treat API contracts like stable engineering protocols"
        ],
        estimatedTime: 65,
        content: lesson9_4_content
      }
    ]
  },
  {
    id: "module-10",
    title: "Production Readiness",
    moduleNumber: 10,
    description: "Deploy, observe, secure, and optimize your app like a real product.",
    lessons: [
      {
        id: "lesson-10-1",
        title: "Deployment and Environments: Solving 'It Works on My Machine'",
        moduleId: "module-10",
        lessonNumber: 1,
        objectives: [
          "How publishing differs from development runs",
          "How environments change configuration without code changes",
          "How to manage appsettings and secrets safely",
          "How to deploy with a repeatable checklist mindset"
        ],
        estimatedTime: 55,
        content: lesson10_1_content
      },
      {
        id: "lesson-10-2",
        title: "Logging and Error Handling: Observability for Real Systems",
        moduleId: "module-10",
        lessonNumber: 2,
        objectives: [
          "Why logs are the primary production debugging tool",
          "How to create useful, structured logs",
          "How to implement global error handling and friendly UI feedback",
          "How to add basic diagnostics that reduce downtime"
        ],
        estimatedTime: 60,
        content: lesson10_2_content
      },
      {
        id: "lesson-10-3",
        title: "Authentication and Authorization: Just Enough to Be Real",
        moduleId: "module-10",
        lessonNumber: 3,
        objectives: [
          "The difference between authentication and authorization",
          "How roles/claims map to real engineering workflows",
          "How to protect both UI and API actions",
          "How to centralize permission checks"
        ],
        estimatedTime: 60,
        content: lesson10_3_content
      },
      {
        id: "lesson-10-4",
        title: "Performance and UX: Make It Feel Professional",
        moduleId: "module-10",
        lessonNumber: 4,
        objectives: [
          "Why perceived performance drives adoption",
          "How to design loading/empty/error states",
          "How to handle large datasets with paging/virtualization",
          "How to reduce unnecessary renders and network calls"
        ],
        estimatedTime: 55,
        content: lesson10_4_content
      }
    ]
  },
];

export function getLessonById(id: string): Lesson | undefined {
  for (const module of courseData) {
    const lesson = module.lessons.find(l => l.id === id);
    if (lesson) return lesson;
  }
  return undefined;
}

export function getModuleById(id: string): Module | undefined {
  return courseData.find(m => m.id === id);
}

export function getNextLesson(currentLessonId: string): Lesson | undefined {
  const currentLesson = getLessonById(currentLessonId);
  if (!currentLesson) return undefined;
  
  const module = getModuleById(currentLesson.moduleId);
  if (!module) return undefined;
  
  const currentIndex = module.lessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex < module.lessons.length - 1) {
    return module.lessons[currentIndex + 1];
  }
  
  return undefined;
}

export function getPreviousLesson(currentLessonId: string): Lesson | undefined {
  const currentLesson = getLessonById(currentLessonId);
  if (!currentLesson) return undefined;
  
  const module = getModuleById(currentLesson.moduleId);
  if (!module) return undefined;
  
  const currentIndex = module.lessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex > 0) {
    return module.lessons[currentIndex - 1];
  }
  
  return undefined;
}