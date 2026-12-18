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
          title: "4.1 Functions — all forms",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.1 Functions all forms.md",
        },
        {
          id: "jslearn-4-2",
          title: "4.2 Arrays",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.2 Arrays.md",
        },
        {
          id: "jslearn-4-3",
          title: "4.3 Objects",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.3 Objects.md",
        },
        {
          id: "jslearn-4-4",
          title: "4.4 Destructuring & spread",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.4 Destructuring and spread.md",
        },
        {
          id: "jslearn-4-5",
          title: "4.5 Shallow vs deep copy, optional chaining",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.5 Shallow deep copy optional chaining.md",
        },
        {
          id: "jslearn-4-6",
          title: "4.6 Objects practice & confusions",
          path: "docs/coding/JS Course/Phase 4 - Functions Arrays Objects/4.6 Objects practice and confusions.md",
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
          title: "5.1 DOM mindset & selection",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.1 DOM mindset and selection.md",
        },
        {
          id: "jslearn-5-2",
          title: "5.2 Text / HTML / attributes",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.2 Text HTML attributes.md",
        },
        {
          id: "jslearn-5-3",
          title: "5.3 Dynamic DOM & CSS from JS",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.3 Dynamic DOM and CSS from JS.md",
        },
        {
          id: "jslearn-5-4",
          title: "5.4 Events fundamentals",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.4 Events fundamentals.md",
        },
        {
          id: "jslearn-5-5",
          title: "5.5 Bubbling, delegation, capturing",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.5 Bubbling delegation capturing.md",
        },
        {
          id: "jslearn-5-6",
          title: "5.6 Forms, validation, regex",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.6 Forms validation regex.md",
        },
        {
          id: "jslearn-5-7",
          title: "5.7 Timers",
          path: "docs/coding/JS Course/Phase 5 - DOM and Events/5.7 Timers.md",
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
          title: "6.1 localStorage / sessionStorage / cookies",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.1 LocalStorage SessionStorage Cookies.md",
        },
        {
          id: "jslearn-6-2",
          title: "6.2 Theme preference",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.2 Theme preference.md",
        },
        {
          id: "jslearn-6-3",
          title: "6.3 Project — Search filter",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.3 Project Search filter.md",
        },
        {
          id: "jslearn-6-4",
          title: "6.4 Project — Call-reminder stack",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.4 Project Call-reminder stack.md",
        },
        {
          id: "jslearn-6-5",
          title: "6.5 Storage Q&A",
          path: "docs/coding/JS Course/Phase 6 - Storage and Projects/6.5 Storage Q and A.md",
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
          title: "7.1 Scope, execution context, lexical scoping",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.1 Scope execution context lexical scoping.md",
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
          title: "7.4 this keyword",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.4 this keyword.md",
        },
        {
          id: "jslearn-7-5",
          title: "7.5 call / apply / bind",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.5 call apply bind.md",
        },
        {
          id: "jslearn-7-6",
          title: "7.6 Project — User manager",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.6 Project User manager.md",
        },
        {
          id: "jslearn-7-7",
          title: "7.7 OOP",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.7 OOP.md",
        },
        {
          id: "jslearn-7-8",
          title: "7.8 Async",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.8 Async.md",
        },
        {
          id: "jslearn-7-9",
          title: "7.9 Fetch + random-user project",
          path: "docs/coding/JS Course/Phase 7 - Advanced JS/7.9 Fetch and random-user project.md",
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
          title: "8.2 Performance",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.2 Performance.md",
        },
        {
          id: "jslearn-8-3",
          title: "8.3 DOM performance & memory leaks",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.3 DOM performance and memory leaks.md",
        },
        {
          id: "jslearn-8-4",
          title: "8.4 Separation of concerns & custom map",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.4 Separation of concerns and custom map.md",
        },
        {
          id: "jslearn-8-5",
          title: "8.5 Call stack, Web APIs, event loop",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.5 Call stack Web APIs event loop.md",
        },
        {
          id: "jslearn-8-6",
          title: "8.6 Interview & performance wrap-up",
          path: "docs/coding/JS Course/Phase 8 - Engineer Mindset/8.6 Interview and performance wrap-up.md",
        },
      ],
    },
  ],
};
