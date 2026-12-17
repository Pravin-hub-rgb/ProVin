import type { Subject } from "../coding-data";

/**
 * Scenario Based Web Dev
 * Eleven modules, one file per lesson, cut from the original module notes.
 * Every lesson is Concept -> Interview scenario -> Common wrong answer ->
 * Strong answer -> Code example -> Key takeaways -> Try it yourself.
 */
export const scenarioWebDevSubject: Subject = {
  id: "scenariowebdev",
  title: "Scenario Based Web Dev",
  description:
    "Concept-first web development tested with real interview scenarios: from how a request reaches the server to designing one that survives going viral",
  lectures: [
    {
      id: "sbwd-roadmap",
      title: "Scenario Based Web Dev Roadmap",
      path: "docs/coding/Scenario Based Web Dev/Scenario Based Web Dev Roadmap.md",
    },
  ],
  phases: [
    {
      id: "sbwd-module0",
      title: "Module 0 — How the Web Works",
      openByDefault: true,
      lectures: [
      { id: "sbwd-0-1", title: "0.1 What happens when you type a URL and press Enter?", path: "docs/coding/Scenario Based Web Dev/Module 0 - How the Web Works/0.1 What happens when you type a URL and press Enter.md" },
      { id: "sbwd-0-2", title: "0.2 HTTP methods, status codes, and headers", path: "docs/coding/Scenario Based Web Dev/Module 0 - How the Web Works/0.2 HTTP methods, status codes, and headers.md" },
      { id: "sbwd-0-3", title: "0.3 HTTP is stateless, so how the server knows who I am", path: "docs/coding/Scenario Based Web Dev/Module 0 - How the Web Works/0.3 HTTP is stateless, so how the server knows who I am.md" },
      { id: "sbwd-0-4", title: "0.4 Reading the Network tab", path: "docs/coding/Scenario Based Web Dev/Module 0 - How the Web Works/0.4 Reading the Network tab.md" },
      ],
    },
    {
      id: "sbwd-module1",
      title: "Module 1 — HTML",
      lectures: [
      { id: "sbwd-1-1", title: "1.1 Semantic HTML and accessibility", path: "docs/coding/Scenario Based Web Dev/Module 1 - HTML/1.1 Semantic HTML and accessibility.md" },
      { id: "sbwd-1-2", title: "1.2 Input types and attributes (the OTP scenario)", path: "docs/coding/Scenario Based Web Dev/Module 1 - HTML/1.2 Input types and attributes (the OTP scenario).md" },
      { id: "sbwd-1-3", title: "1.3 <script>: normal vs async vs defer", path: "docs/coding/Scenario Based Web Dev/Module 1 - HTML/1.3 script - normal vs async vs defer.md" },
      { id: "sbwd-1-4", title: "1.4 Images: lazy loading, priority, and size", path: "docs/coding/Scenario Based Web Dev/Module 1 - HTML/1.4 Images - lazy loading, priority, and size.md" },
      { id: "sbwd-1-5", title: "1.5 Forms: submit behaviour and built-in validation", path: "docs/coding/Scenario Based Web Dev/Module 1 - HTML/1.5 Forms - submit behaviour and built-in validation.md" },
      ],
    },
    {
      id: "sbwd-module2",
      title: "Module 2 — CSS",
      lectures: [
      { id: "sbwd-2-1", title: "2.1 Box model and units", path: "docs/coding/Scenario Based Web Dev/Module 2 - CSS/2.1 Box model and units.md" },
      { id: "sbwd-2-2", title: "2.2 Centering a div", path: "docs/coding/Scenario Based Web Dev/Module 2 - CSS/2.2 Centering a div.md" },
      { id: "sbwd-2-3", title: "2.3 Ways to hide an element (asked very often)", path: "docs/coding/Scenario Based Web Dev/Module 2 - CSS/2.3 Ways to hide an element (asked very often).md" },
      { id: "sbwd-2-4", title: "2.4 Positioning, z-index, and stacking contexts", path: "docs/coding/Scenario Based Web Dev/Module 2 - CSS/2.4 Positioning, z-index, and stacking contexts.md" },
      { id: "sbwd-2-5", title: "2.5 Layout shift and responsive basics", path: "docs/coding/Scenario Based Web Dev/Module 2 - CSS/2.5 Layout shift and responsive basics.md" },
      ],
    },
    {
      id: "sbwd-module3",
      title: "Module 3 — JavaScript Core",
      lectures: [
      { id: "sbwd-3-1", title: "3.1 parseInt vs Number (the OYO scenario)", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.1 parseInt vs Number (the OYO scenario).md" },
      { id: "sbwd-3-2", title: "3.2 var, let, const, and closures in loops", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.2 var, let, const, and closures in loops.md" },
      { id: "sbwd-3-3", title: "3.3 this", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.3 this.md" },
      { id: "sbwd-3-4", title: "3.4 The event loop: what is the output?", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.4 The event loop - what is the output.md" },
      { id: "sbwd-3-5", title: "3.5 Debounce and throttle", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.5 Debounce and throttle.md" },
      { id: "sbwd-3-6", title: "3.6 Type coercion and silent gotchas", path: "docs/coding/Scenario Based Web Dev/Module 3 - JavaScript Core/3.6 Type coercion and silent gotchas.md" },
      ],
    },
    {
      id: "sbwd-module4",
      title: "Module 4 — Async JS and Browser APIs",
      lectures: [
      { id: "sbwd-4-1", title: "4.1 Promises, async/await, and error handling", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.1 Promises, asyncawait, and error handling.md" },
      { id: "sbwd-4-2", title: "4.2 fetch and AbortController (cancel old requests)", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.2 fetch and AbortController (cancel old requests).md" },
      { id: "sbwd-4-3", title: "4.3 Cross-tab logout with the Broadcast Channel API", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.3 Cross-tab logout with the Broadcast Channel API.md" },
      { id: "sbwd-4-4", title: "4.4 Storage: which one and when?", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.4 Storage - which one and when.md" },
      { id: "sbwd-4-5", title: "4.5 IntersectionObserver instead of scroll listeners", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.5 IntersectionObserver instead of scroll listeners.md" },
      { id: "sbwd-4-6", title: "4.6 Web Workers and Service Workers (the big picture)", path: "docs/coding/Scenario Based Web Dev/Module 4 - Async JS and Browser APIs/4.6 Web Workers and Service Workers (the big picture).md" },
      ],
    },
    {
      id: "sbwd-module5",
      title: "Module 5 — React",
      lectures: [
      { id: "sbwd-5-1", title: "5.1 State, re-renders, and keys", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.1 State, re-renders, and keys.md" },
      { id: "sbwd-5-2", title: "5.2 useEffect infinite loop (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.2 useEffect infinite loop (from the reel).md" },
      { id: "sbwd-5-3", title: "5.3 Stale closures", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.3 Stale closures.md" },
      { id: "sbwd-5-4", title: "5.4 Fetch race conditions in effects", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.4 Fetch race conditions in effects.md" },
      { id: "sbwd-5-5", title: "5.5 Rendering 10,000 rows (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.5 Rendering 10,000 rows (from the reel).md" },
      { id: "sbwd-5-6", title: "5.6 memo, useMemo, useCallback: when do they actually help?", path: "docs/coding/Scenario Based Web Dev/Module 5 - React/5.6 memo, useMemo, useCallback - when do they actually help.md" },
      ],
    },
    {
      id: "sbwd-module6",
      title: "Module 6 — Web Performance",
      lectures: [
      { id: "sbwd-6-1", title: "6.1 Measure first: Core Web Vitals", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.1 Measure first - Core Web Vitals.md" },
      { id: "sbwd-6-2", title: "6.2 Code splitting and the Tinder story (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.2 Code splitting and the Tinder story (from the reel).md" },
      { id: "sbwd-6-3", title: "6.3 The LCP image: priority beats format (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.3 The LCP image - priority beats format (from the reel).md" },
      { id: "sbwd-6-4", title: "6.4 Fixing CLS (layout shift)", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.4 Fixing CLS (layout shift).md" },
      { id: "sbwd-6-5", title: "6.5 Fixing INP (slow interactions)", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.5 Fixing INP (slow interactions).md" },
      { id: "sbwd-6-6", title: "6.6 A quick checklist for make this site faster", path: "docs/coding/Scenario Based Web Dev/Module 6 - Web Performance/6.6 A quick checklist for make this site faster.md" },
      ],
    },
    {
      id: "sbwd-module7",
      title: "Module 7 — Security and Auth",
      lectures: [
      { id: "sbwd-7-1", title: "7.1 XSS (Cross-Site Scripting)", path: "docs/coding/Scenario Based Web Dev/Module 7 - Security and Auth/7.1 XSS (Cross-Site Scripting).md" },
      { id: "sbwd-7-2", title: "7.2 Where do you store the auth token?", path: "docs/coding/Scenario Based Web Dev/Module 7 - Security and Auth/7.2 Where do you store the auth token.md" },
      { id: "sbwd-7-3", title: "7.3 CSRF (Cross-Site Request Forgery)", path: "docs/coding/Scenario Based Web Dev/Module 7 - Security and Auth/7.3 CSRF (Cross-Site Request Forgery).md" },
      { id: "sbwd-7-4", title: "7.4 CORS and preflight requests", path: "docs/coding/Scenario Based Web Dev/Module 7 - Security and Auth/7.4 CORS and preflight requests.md" },
      { id: "sbwd-7-5", title: "7.5 Never trust the client", path: "docs/coding/Scenario Based Web Dev/Module 7 - Security and Auth/7.5 Never trust the client.md" },
      ],
    },
    {
      id: "sbwd-module8",
      title: "Module 8 — Frontend System Design",
      lectures: [
      { id: "sbwd-8-1", title: "8.1 A framework for any frontend design question", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.1 A framework for any frontend design question.md" },
      { id: "sbwd-8-2", title: "8.2 Design a search autocomplete", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.2 Design a search autocomplete.md" },
      { id: "sbwd-8-3", title: "8.3 Design an infinite-scroll feed", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.3 Design an infinite-scroll feed.md" },
      { id: "sbwd-8-4", title: "8.4 Optimistic UI (likes, comments, todos)", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.4 Optimistic UI (likes, comments, todos).md" },
      { id: "sbwd-8-5", title: "8.5 Double payment: the idempotency key (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.5 Double payment - the idempotency key (from the reel).md" },
      { id: "sbwd-8-6", title: "8.6 Errors, retries, and offline", path: "docs/coding/Scenario Based Web Dev/Module 8 - Frontend System Design/8.6 Errors, retries, and offline.md" },
      ],
    },
    {
      id: "sbwd-module9",
      title: "Module 9 — Backend and Databases",
      lectures: [
      { id: "sbwd-9-1", title: "9.1 REST API design basics", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.1 REST API design basics.md" },
      { id: "sbwd-9-2", title: "9.2 Idempotency on the server (recap)", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.2 Idempotency on the server (recap).md" },
      { id: "sbwd-9-3", title: "9.3 Rate limiting", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.3 Rate limiting.md" },
      { id: "sbwd-9-4", title: "9.4 Databases: indexes and the N+1 query problem", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.4 Databases - indexes and the N+1 query problem.md" },
      { id: "sbwd-9-5", title: "9.5 Pagination: offset vs cursor", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.5 Pagination - offset vs cursor.md" },
      { id: "sbwd-9-6", title: "9.6 Caching and the cache stampede", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.6 Caching and the cache stampede.md" },
      { id: "sbwd-9-7", title: "9.7 Your app went viral overnight. How do you scale the database? (from the reel)", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.7 Your app went viral overnight. How do you scale the database (from the reel).md" },
      { id: "sbwd-9-8", title: "9.8 Auth on the backend: sessions vs JWT, and password basics", path: "docs/coding/Scenario Based Web Dev/Module 9 - Backend and Databases/9.8 Auth on the backend - sessions vs JWT, and password basics.md" },
      ],
    },
    {
      id: "sbwd-module10",
      title: "Module 10 — Capstone",
      lectures: [
      { id: "sbwd-10-0", title: "10.0 Capstone: Mixed Scenarios, Cheat Sheet, and Study Plan", path: "docs/coding/Scenario Based Web Dev/Module 10 - Capstone/10.0 Capstone - Mixed Scenarios, Cheat Sheet, and Study Plan.md" },
      ],
    },
  ],
};
