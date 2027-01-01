import type { Subject } from "../coding-data";

/**
 * JavaScript — Learning
 * Follows the four-part course flow (foundations → DOM → advanced → engineer).
 * Separate from the interview-first `javascriptSubject` (to be removed later).
 * Lecture files are added phase by phase; roadmap is available now.
 */
export const jsLearningSubject: Subject = {
  id: "jslearning",
  title: "JavaScript — Learning",
  description:
    "Full course flow: foundations to engineer mindset — setup, variables, DOM, closures, async, performance",
  lectures: [
    {
      id: "jslearn-roadmap",
      title: "JS Course Roadmap",
      path: "docs/coding/JS Course/JS Course Roadmap.md",
    },
    {
      id: "jslearn-interview-js",
      title: "JavaScript Interview Questions",
      path: "docs/coding/JS Course/Interview Prep/Interview 01 - JavaScript Interview Questions.md",
    },
  ],
  phases: [
    {
      id: "jslearn-phase1",
      title: "Phase 1 — Foundations Start",
      openByDefault: true,
      lectures: [
        {
          id: "jslearn-1-1",
          title: "1.1 Intro & who this is for",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.1 Intro and who this is for.md",
        },
        {
          id: "jslearn-1-2",
          title: "1.2 History",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.2 History.md",
        },
        {
          id: "jslearn-1-3",
          title: "1.3 ECMAScript",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.3 ECMAScript.md",
        },
        {
          id: "jslearn-1-4",
          title: "1.4 Engines & Runtimes",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.4 Engines and Runtimes.md",
        },
        {
          id: "jslearn-1-5",
          title: "1.5 Words vs Keywords",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.5 Words vs Keywords.md",
        },
        {
          id: "jslearn-1-6",
          title: "1.6 Setup",
          path: "docs/coding/JS Course/Phase 1 - Foundations Start/1.6 Setup.md",
        },
      ],
    },
    {
      id: "jslearn-phase2",
      title: "Phase 2 — Variables & Scope",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-2-1",
          title: "2.1 Variables mindset",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.1 Variables mindset.md",
        },
        {
          id: "jslearn-2-2",
          title: "2.2 var / let / const",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.2 var let const.md",
        },
        {
          id: "jslearn-2-3",
          title: "2.3.1 Three problems with var",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.3.1 Three problems with var.md",
        },
        {
          id: "jslearn-2-3-2",
          title: "2.3.2 Naming variables — rules and case styles",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.3.2 Naming variables — rules and case styles.md",
        },
        {
          id: "jslearn-2-4",
          title: "2.4 Scope",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.4 Scope.md",
        },
        {
          id: "jslearn-2-5",
          title: "2.5 Reassignment vs redeclaration",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.5 Reassignment vs redeclaration.md",
        },
        {
          id: "jslearn-2-6",
          title: "2.6 TDZ & hoisting",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.6 TDZ and hoisting.md",
        },
        {
          id: "jslearn-2-7",
          title: "2.7 Variable confusions",
          path: "docs/coding/JS Course/Phase 2 - Variables and Scope/2.7 Variable confusions.md",
        },
      ],
    },
    {
      id: "jslearn-phase3",
      title: "Phase 3 — Types, Operators, Control",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-3-1",
          title: "3.1 The 51 vs 4 moment",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.1 The 51 vs 4 moment.md",
        },
        {
          id: "jslearn-3-2",
          title: "3.2 Numbers, booleans and text",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.2 Numbers booleans and text.md",
        },
        {
          id: "jslearn-3-3",
          title: "3.3 Arithmetic and unary operators",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.3 Arithmetic and unary operators.md",
        },
        {
          id: "jslearn-3-4",
          title: "3.4 Assignment and comparison",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.4 Assignment and comparison.md",
        },
        {
          id: "jslearn-3-5",
          title: "3.5 Loose vs strict equality",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.5 Loose vs strict equality.md",
        },
        {
          id: "jslearn-3-6",
          title: "3.6 Logical operators and ternary",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.6 Logical operators and ternary.md",
        },
        {
          id: "jslearn-3-7",
          title: "3.7 Precedence",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.7 Precedence.md",
        },
        {
          id: "jslearn-3-8",
          title: "3.8 Truthy and falsy",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.8 Truthy and falsy.md",
        },
        {
          id: "jslearn-3-9",
          title: "3.9 If and switch",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.9 If and switch.md",
        },
        {
          id: "jslearn-3-10",
          title: "3.10 Loops",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.10 Loops.md",
        },
        {
          id: "jslearn-3-11",
          title: "3.11 Phase 3 wrap",
          path: "docs/coding/JS Course/Phase 3 - Types Operators Control/3.11 Phase 3 wrap.md",
        },
        {
          id: "jslearn-3-playground",
          title: "3.12 Interactive playground",
          path: "public/playgrounds/js-phase3-playground.html",
          isEmbed: true,
        },
      ],
    },
    {
      id: "jslearn-phase4",
      title: "Phase 4 — Functions, Arrays, Objects",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-4-1",
          title: "4.1 Functions — write it once",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.1 Functions write it once.md",
        },
        {
          id: "jslearn-4-2",
          title: "4.2 Arrays and objects",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.2 Arrays and objects.md",
        },
        {
          id: "jslearn-4-3",
          title: "4.3 References — one object, many names",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.3 References one object many names.md",
        },
        {
          id: "jslearn-4-4",
          title: "4.4 Copying the tools",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.4 Copying the tools.md",
        },
        {
          id: "jslearn-4-5",
          title: "4.5 The array toolkit",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.5 The array toolkit.md",
        },
        {
          id: "jslearn-4-6",
          title: "4.6 Three ways to write a function",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.6 Three ways to write a function.md",
        },
        {
          id: "jslearn-4-7",
          title: "4.7 Sort and the comparator",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.7 Sort and the comparator.md",
        },
        {
          id: "jslearn-4-8",
          title: "4.8 Callbacks and pure functions",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.8 Callbacks and pure functions.md",
        },
        {
          id: "jslearn-4-9",
          title: "4.9 Guard clauses",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.9 Guard clauses.md",
        },
        {
          id: "jslearn-4-10",
          title: "4.10 Filter, map, and reduce",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.10 Filter map and reduce.md",
        },
        {
          id: "jslearn-4-11",
          title: "4.11 Destructuring, spread, and rest",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.11 Destructuring spread and rest.md",
        },
        {
          id: "jslearn-4-12",
          title: "4.12 Object entries and values",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.12 Object entries and values.md",
        },
        {
          id: "jslearn-4-13",
          title: "4.13 Empty values and converting",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.13 Empty values and converting.md",
        },
        {
          id: "jslearn-4-14",
          title: "4.14 Strings",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.14 Strings.md",
        },
        {
          id: "jslearn-4-15",
          title: "4.15 Math and default parameters",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.15 Math and default parameters.md",
        },
        {
          id: "jslearn-4-16",
          title: "4.16 Comparing objects",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.16 Comparing objects.md",
        },
        {
          id: "jslearn-4-17",
          title: "4.17 Freeze, delete, Set, and Map",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.17 Freeze delete Set and Map.md",
        },
        {
          id: "jslearn-4-18",
          title: "4.18 JSON",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.18 JSON.md",
        },
        {
          id: "jslearn-4-19",
          title: "4.19 Loops and grid arrays",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.19 Loops and grid arrays.md",
        },
        {
          id: "jslearn-4-20",
          title: "4.20 instanceof and phase wrap",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.20 instanceof and phase wrap.md",
        },
        {
          id: "jslearn-4-playground",
          title: "4.21 Interactive playground",
          path: "public/playgrounds/js-phase4-playground.html",
          isEmbed: true,
        },
      ],
    },
    {
      id: "jslearn-phase5",
      title: "Phase 5 — DOM & Events",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-5-1",
          title: "5.1 The live DOM tree",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.1 The live DOM tree.md",
        },
        {
          id: "jslearn-5-2",
          title: "5.2 Selecting elements",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.2 Selecting elements.md",
        },
        {
          id: "jslearn-5-3",
          title: "5.3 The text trio",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.3 The text trio.md",
        },
        {
          id: "jslearn-5-4",
          title: "5.4 Attributes",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.4 Attributes.md",
        },
        {
          id: "jslearn-5-5",
          title: "5.5 Creating and removing elements",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.5 Creating and removing elements.md",
        },
        {
          id: "jslearn-5-6",
          title: "5.6 Styling from JavaScript",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.6 Styling from JavaScript.md",
        },
        {
          id: "jslearn-5-7",
          title: "5.7 Events fundamentals",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.7 Events fundamentals.md",
        },
        {
          id: "jslearn-5-8",
          title: "5.8 Common events",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.8 Common events.md",
        },
        {
          id: "jslearn-5-9",
          title: "5.9 Bubbling and capturing",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.9 Bubbling and capturing.md",
        },
        {
          id: "jslearn-5-10",
          title: "5.10 Delegation",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.10 Delegation.md",
        },
        {
          id: "jslearn-5-11",
          title: "5.11 Forms and the submit event",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.11 Forms and the submit event.md",
        },
        {
          id: "jslearn-5-12",
          title: "5.12 Validation layers",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.12 Validation layers.md",
        },
        {
          id: "jslearn-5-13",
          title: "5.13 Regex",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.13 Regex.md",
        },
        {
          id: "jslearn-5-14",
          title: "5.14 Timers",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.14 Timers.md",
        },
        {
          id: "jslearn-5-15",
          title: "5.15 The engine",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.15 The engine.md",
        },
        {
          id: "jslearn-5-16",
          title: "5.16 The countdown build",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.16 The countdown build.md",
        },
        {
          id: "jslearn-5-19",
          title: "5.19 Live search filter",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.19 Live search filter.md",
        },
        {
          id: "jslearn-5-20",
          title: "5.20 Profile Card Builder",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.20 Profile Card Builder.md",
        },
        {
          id: "jslearn-5-21",
          title: "5.21 Phase 5 wrap",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.21 Phase 5 wrap.md",
        },
      ],
    },
    {
      id: "jslearn-phase6",
      title: "Phase 6 — Storage & Projects",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-6-1",
          title: "6.1 The page that forgets",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.1 The page that forgets.md",
        },
        {
          id: "jslearn-6-2",
          title: "6.2 Strings only",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.2 Strings only.md",
        },
        {
          id: "jslearn-6-3",
          title: "6.3 Cleaning house",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.3 Cleaning house.md",
        },
        {
          id: "jslearn-6-4",
          title: "6.4 Session storage",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.4 Session storage.md",
        },
        {
          id: "jslearn-6-5",
          title: "6.5 Cookies",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.5 Cookies.md",
        },
        {
          id: "jslearn-6-6",
          title: "6.6 Choosing the shelf",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.6 Choosing the shelf.md",
        },
        {
          id: "jslearn-6-7",
          title: "6.7 Theme preference",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.7 Theme preference.md",
        },
        {
          id: "jslearn-6-8",
          title: "6.8 Call-reminder stack",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.8 Call-reminder stack.md",
        },
        {
          id: "jslearn-6-9",
          title: "6.9 Phase 6 wrap",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.9 Phase 6 wrap.md",
        },
      ],
    },
    {
      id: "jslearn-phase7",
      title: "Phase 7 — Advanced JS",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-7-1",
          title: "7.1 The box the engine builds",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.1 The box the engine builds.md",
        },
        {
          id: "jslearn-7-2",
          title: "7.2 Closures",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.2 Closures.md",
        },
        {
          id: "jslearn-7-3",
          title: "7.3 Closure projects",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.3 Closure projects.md",
        },
        {
          id: "jslearn-7-4",
          title: "7.4 Currying",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.4 Currying.md",
        },
        {
          id: "jslearn-7-5",
          title: "7.5 Memoization",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.5 Memoization.md",
        },
        {
          id: "jslearn-7-6",
          title: "7.6 The this keyword",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.6 The this keyword.md",
        },
        {
          id: "jslearn-7-7",
          title: "7.7 call / apply / bind",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.7 call apply bind.md",
        },
        {
          id: "jslearn-7-8",
          title: "7.8 User manager",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.8 User manager.md",
        },
        {
          id: "jslearn-7-9",
          title: "7.9 OOP",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.9 OOP.md",
        },
        {
          id: "jslearn-7-10",
          title: "7.10 How JavaScript runs",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.10 How JavaScript runs.md",
        },
        {
          id: "jslearn-7-11",
          title: "7.11 Error handling",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.11 Error handling.md",
        },
        {
          id: "jslearn-7-12",
          title: "7.12 Async",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.12 Async.md",
        },
        {
          id: "jslearn-7-13",
          title: "7.13 Promise combinators",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.13 Promise combinators.md",
        },
        {
          id: "jslearn-7-14",
          title: "7.14 Fetch and the random-user card",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.14 Fetch and the random-user card.md",
        },
        {
          id: "jslearn-7-15",
          title: "7.15 Phase 7 wrap",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.15 Phase 7 wrap.md",
        },
      ],
    },
    {
      id: "jslearn-phase8",
      title: "Phase 8 — Engineer Mindset",
      openByDefault: false,
      lectures: [
        {
          id: "jslearn-8-1",
          title: "8.1 Design patterns",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.1 Design patterns.md",
        },
        {
          id: "jslearn-8-2",
          title: "8.2 Modules import / export",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.2 Modules import export.md",
        },
        {
          id: "jslearn-8-3",
          title: "8.3 Performance",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.3 Performance.md",
        },
        {
          id: "jslearn-8-4",
          title: "8.4 DOM performance & memory leaks",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.4 DOM performance and memory leaks.md",
        },
        {
          id: "jslearn-8-5",
          title: "8.5 WeakMap & WeakSet",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.5 WeakMap and WeakSet.md",
        },
        {
          id: "jslearn-8-6",
          title: "8.6 Separation of concerns & custom map",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.6 Separation of concerns and custom map.md",
        },
        {
          id: "jslearn-8-7",
          title: "8.7 Call stack, Web APIs, event loop",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.7 Call stack Web APIs event loop.md",
        },
        {
          id: "jslearn-8-8",
          title: "8.8 Generators & yield",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.8 Generators and yield.md",
        },
        {
          id: "jslearn-8-9",
          title: "8.9 Symbol",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.9 Symbol.md",
        },
        {
          id: "jslearn-8-10",
          title: "8.10 Interview & performance wrap-up",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.10 Interview and performance wrap-up.md",
        },
      ],
    },
  ],
};
