import type { Subject } from "../coding-data";

export const javascriptSubject: Subject = {
  id: "javascript",
  title: "JavaScript",
  description: "Complete JavaScript fundamentals for interviews",
  lectures: [
    {
      id: "roadmap",
      title: "📋 Complete JS Course Roadmap",
      path: "docs/coding/JS/js-course-roadmap.md",
    },
    {
      id: "flowchart",
      title: "📊 Course Flowchart (Excalidraw)",
      path: "docs/coding/JS/JS-flowchart.excalidraw",
      isComponent: true,
    },
    {
      id: "js-notes-1",
      title: "📝 JavaScript Notes 1 - Foundations",
      path: "docs/coding/JS/js notes 1.md",
    },
    {
      id: "js-notes-2",
      title: "📝 JavaScript Notes 2 - DOM, Events, Forms, Timers, Storage",
      path: "docs/coding/JS/js notes 2.md",
    },
    {
      id: "js-notes-3",
      title: "📝 JavaScript Notes 3 - Advanced JS",
      path: "docs/coding/JS/js notes 3.md",
    },
    {
      id: "js-flowchart-mermaid",
      title: "📊 Course Flowchart (Mermaid)",
      path: "docs/coding/JS/js-course-flowchart.md",
    },
  ],
  phases: [
    {
      id: "phase1",
      title: "Phase 1 — Foundations",
      openByDefault: true,
      lectures: [
        {
          id: "js-lec0",
          title: "0.0 Introduction to JavaScript",
          path: "docs/coding/JS/Phase 1 - Foundations/0.0 Introduction to JavaScript.md",
        },
        {
          id: "js-lec1",
          title: "1.1 var / let / const",
          path: "docs/coding/JS/Phase 1 - Foundations/1.1 var let const.md",
        },
        {
          id: "js-lec2",
          title: "1.2 Data Types",
          path: "docs/coding/JS/Phase 1 - Foundations/1.2 Data Types.md",
        },
        {
          id: "js-lec3",
          title: "1.3 Scope",
          path: "docs/coding/JS/Phase 1 - Foundations/1.3 Scope.md",
        },
        {
          id: "js-lec4",
          title: "1.4 Hoisting",
          path: "docs/coding/JS/Phase 1 - Foundations/1.4 Hoisting.md",
        },
        {
          id: "js-lec5",
          title: "1.5 Type Coercion & Equality",
          path: "docs/coding/JS/Phase 1 - Foundations/1.5 Type Coercion & Equality.md",
        },
        {
          id: "js-lec6",
          title: "1.6 Functions — All Forms",
          path: "docs/coding/JS/Phase 1 - Foundations/1.6 Functions — All Forms.md",
        },
        {
          id: "js-lec7",
          title: "1.7 Template Literals",
          path: "docs/coding/JS/Phase 1 - Foundations/1.7 Template Literals.md",
        },
        {
          id: "js-lec51",
          title: "1.8 Operators",
          path: "docs/coding/JS/Phase 1 - Foundations/1.8 Operators.md",
        },
        {
          id: "js-lec52",
          title: "1.9 Conditionals & Loops",
          path: "docs/coding/JS/Phase 1 - Foundations/1.9 Conditionals & Loops.md",
        },
        {
          id: "js-lec53",
          title: "1.10 Arrays",
          path: "docs/coding/JS/Phase 1 - Foundations/1.10 Arrays.md",
        },
        {
          id: "js-lec54",
          title: "1.11 Objects",
          path: "docs/coding/JS/Phase 1 - Foundations/1.11 Objects.md",
        },
        {
          id: "js-lec55",
          title: "1.12 DOM Intro",
          path: "docs/coding/JS/Phase 1 - Foundations/1.12 DOM Intro.md",
        }
      ]
    },
    {
      id: "phase2",
      title: "Phase 2 — Core Concepts",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec8",
          title: "2.1 Closures",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.1 Closures.md",
        },
        {
          id: "js-lec9",
          title: "2.2 `this` Keyword",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.2 this Keyword.md",
        },
        {
          id: "js-lec10",
          title: "2.3 call, apply, bind",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.3 call, apply, bind.md",
        },
        {
          id: "js-lec11",
          title: "2.4 Prototype & Prototype Chain",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.4 Prototype & Prototype Chain.md",
        },
        {
          id: "js-lec12",
          title: "2.5 Classes",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.5 Classes.md",
        },
        {
          id: "js-lec13",
          title: "2.6 IIFE",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.6 IIFE.md",
        },
        {
          id: "js-lec56",
          title: "2.7 Execution Context",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.7 Execution Context.md",
        },
        {
          id: "js-lec57",
          title: "2.8 new Keyword & OOP",
          path: "docs/coding/JS/Phase 2 - Core Concepts/2.8 new Keyword & OOP.md",
        }
      ]
    },
    {
      id: "phase3",
      title: "Phase 3 — Async JavaScript",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec14",
          title: "3.1 Synchronous vs Asynchronous",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.1 Synchronous vs Asynchronous.md",
        },
        {
          id: "js-lec15",
          title: "3.2 Event Loop",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.2 Event Loop.md",
        },
        {
          id: "js-lec16",
          title: "3.3 Callbacks",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.3 Callbacks.md",
        },
        {
          id: "js-lec17",
          title: "3.4 Promises",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.4 Promises.md",
        },
        {
          id: "js-lec18",
          title: "3.5 async / await",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.5 async await.md",
        },
        {
          id: "js-lec19",
          title: "3.6 Fetch API",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.6 Fetch API.md",
        },
        {
          id: "js-lec20",
          title: "3.7 Project - API App",
          path: "docs/coding/JS/Phase 3 - Async JavaScript/3.7 Project - API App.md",
        }
      ]
    },
    {
      id: "phase4",
      title: "Phase 4 — Arrays, Objects & Functional Patterns",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec47",
          title: "4.1 Array Methods",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.1 Array Methods.md",
        },
        {
          id: "js-lec21",
          title: "4.2 Destructuring",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.2 Destructuring.md",
        },
        {
          id: "js-lec22",
          title: "4.3 Spread & Rest Operator",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.3 Spread & Rest Operator.md",
        },
        {
          id: "js-lec23",
          title: "4.4 Higher Order Functions",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.4 Higher Order Functions.md",
        },
        {
          id: "js-lec24",
          title: "4.5 Memoization",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.5 Memoization.md",
        },
        {
          id: "js-lec25",
          title: "4.6 Currying",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.6 Currying.md",
        },
        {
          id: "js-lec26",
          title: "4.7 Pure Functions",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.7 Pure Functions.md",
        },
        {
          id: "js-lec27",
          title: "4.8 Optional Chaining & Nullish Coalescing",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.8 Optional Chaining & Nullish Coalescing.md",
        },
        {
          id: "js-lec28",
          title: "4.9 Short-circuit Evaluation",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.9 Short-circuit Evaluation.md",
        },
        {
          id: "js-lec40",
          title: "4.10 WeakMap & WeakSet",
          path: "docs/coding/JS/Phase 4 - Arrays Objects & Functional Patterns/4.10 WeakMap & WeakSet.md",
        }
      ]
    },
    {
      id: "phase5",
      title: "Phase 5 — DOM & Browser",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec29",
          title: "5.1 DOM Manipulation",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.1 DOM Manipulation.md",
        },
        {
          id: "js-lec30",
          title: "5.2 Events",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.2 Events.md",
        },
        {
          id: "js-lec31",
          title: "5.3 Event Bubbling",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.3 Event Bubbling.md",
        },
        {
          id: "js-lec32",
          title: "5.4 Event Delegation",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.4 Event Delegation.md",
        },
        {
          id: "js-lec33",
          title: "5.5 Debounce & Throttle",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.5 Debounce & Throttle.md",
        },
        {
          id: "js-lec34",
          title: "5.6 localStorage & sessionStorage",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.6 localStorage & sessionStorage.md",
        },
        {
          id: "js-lec58",
          title: "5.7 Forms & Validation",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.7 Forms & Validation.md",
        },
        {
          id: "js-lec35",
          title: "5.7 Project - Form Submission",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.7 Project - Form Submission.md",
        },
        {
          id: "js-lec59",
          title: "5.8 Cookies",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.8 Cookies.md",
        },
        {
          id: "js-lec48",
          title: "5.9 Project - Card Stack",
          path: "docs/coding/JS/Phase 5 - DOM & Browser/5.9 Project - Card Stack.md",
        }
      ]
    },
    {
      id: "phase6",
      title: "Phase 6 — Advanced Topics",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec49",
          title: "6.1 Modules (import / export)",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.1 Modules import export.md",
        },
        {
          id: "js-lec36",
          title: "6.2 Error Handling",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.2 Error Handling.md",
        },
        {
          id: "js-lec37",
          title: "6.3 Design Patterns",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.3 Design Patterns.md",
        },
        {
          id: "js-lec38",
          title: "6.4 Memory & Performance",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.4 Memory & Performance.md",
        },
        {
          id: "js-lec39",
          title: "6.5 Generators",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.5 Generators.md",
        },
        {
          id: "js-lec60",
          title: "6.6 Common Mistakes",
          path: "docs/coding/JS/Phase 6 - Advanced Topics/6.6 Common Mistakes.md",
        }
      ]
    },
    {
      id: "phase7",
      title: "Phase 7 — ES6 & Modern JavaScript",
      openByDefault: false,
      lectures: [
        {
          id: "js-lec50",
          title: "7.1 ES6 Overview",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.1 ES6 Overview.md",
        },
        {
          id: "js-lec41",
          title: "7.2 Default Parameters",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.2 Default Parameters.md",
        },
        {
          id: "js-lec42",
          title: "7.3 for...of and for...in",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.3 for...of and for...in.md",
        },
        {
          id: "js-lec43",
          title: "7.4 Map and Set",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.4 Map and Set.md",
        },
        {
          id: "js-lec44",
          title: "7.5 Symbol",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.5 Symbol.md",
        },
        {
          id: "js-lec45",
          title: "7.6 Object Shorthand",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.6 Object Shorthand.md",
        },
        {
          id: "js-lec46",
          title: "7.7 Project - ES6 Feature Showcase",
          path: "docs/coding/JS/Phase 7 - ES6 & Modern JavaScript/7.7 Project - ES6 Feature Showcase.md",
        }
      ]
    }
  ],
};