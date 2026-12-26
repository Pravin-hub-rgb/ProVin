import type { Subject } from "../coding-data";

export const reactSubject: Subject = {
  id: "react",
  title: "React.js",
  description: "React.js with TypeScript — from internals to production",
  lectures: [
    {
      id: "react-roadmap",
      title: "📋 React Final Roadmap",
      path: "docs/coding/React JS/React-Final-Roadmap.md",
    },
    {
      id: "react-flowchart-excalidraw",
      title: "📋 React Course Flowchart (Excalidraw)",
      path: "docs/coding/React JS/React-flowchart.excalidraw",
      isComponent: true,
    },
    {
      id: "react-course-flowchart-mermaid",
      title: "📊 React Course Flowchart (Mermaid)",
      path: "docs/coding/React JS/react-course-flowchart.md",
    },
    {
      id: "react-story",
      title: "📖 React Story",
      path: "docs/coding/React JS/React Story.md",
    },
    {
      id: "react-interview",
      title: "React Interview Questions (Beginner → Advanced)",
      path: "docs/coding/React JS/Interview Prep/React Interview Questions.md",
    },
  ],
  phases: [
    {
      id: "module0",
      title: "Module 0 — How React Works Internally",
      openByDefault: true,
      lectures: [
        {
          id: "react-0.0",
           title: "0.0 What is React and How This Course Works",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.0 React Kya Hai aur Ye Course Kaise Chalega.md",
        },
        {
          id: "react-0.1",
          title: "0.1 Real DOM vs Virtual DOM",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.1 Real DOM vs Virtual DOM.md",
        },
        {
          id: "react-0.2",
           title: "0.2 Reconciliation, Diffing, and the key Prop",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.2 Reconciliation, Diffing aur key Prop.md",
        },
        {
          id: "react-0.3",
           title: "0.3 Fiber Architecture (Light Level)",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.3 Fiber Architecture (Halka Level).md",
        },
        {
          id: "react-0.5",
          title: "0.5 Batching of State Updates",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.5 Batching of State Updates.md",
        },
        {
          id: "react-0.6",
          title: "0.6 Synthetic Events",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.6 Synthetic Events.md",
        },
        {
          id: "react-0.7",
          title: "0.7 TypeScript Warm-up",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.7 TypeScript Warm-up.md",
        },
        {
          id: "react-0.7.5",
           title: "0.7.5 React Versions — React 19, 18, 17, 16",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.7.5 React Versions - React 19, 18, 17, 16 Ka Kya Naya Hai.md",
        },
        {
          id: "react-0.8",
          title: "0.8 Project Setup",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.8 Project Setup.md",
        },
        {
          id: "react-0.8fix",
          title: "0.8 Fix — npm / npx & Bun Equivalents",
          path: "docs/coding/React JS/fix/0.8 fix.md",
        },
        {
          id: "react-0.8.5",
          title: "0.8.5 The Four Scripts — dev, build, preview, lint",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.8.5 The Four Scripts — dev, build, preview, lint.md",
        },
        {
          id: "intv-0.9",
          title: "0.9 Interview Questions — Module 0",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.9 Interview Questions - Module 0.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-0.0",
          title: "❓ 0.0 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.0 Quiz — React Kya Hai aur Ye Course Kaise Chalega.md",
        },
        {
          id: "quiz-0.1",
          title: "❓ 0.1 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.1 Quiz — Real DOM vs Virtual DOM.md",
        },
        {
          id: "quiz-0.2",
          title: "❓ 0.2 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.2 Quiz - Reconciliation, Diffing aur key Prop.md",
        },
        {
          id: "quiz-0.3",
          title: "❓ 0.3 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.3 Quiz - Fiber Architecture (Halka Level).md",
        },
        {
          id: "quiz-0.5",
          title: "❓ 0.5 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.5 Quiz — Batching of State Updates.md",
        },
        {
          id: "quiz-0.6",
          title: "❓ 0.6 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.6 Quiz — Synthetic Events.md",
        },
        {
          id: "quiz-0.7",
          title: "❓ 0.7 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.7 Quiz — TypeScript Warm-up.md",
        },
        {
          id: "quiz-0.7.5",
          title: "❓ 0.7.5 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.7.5 Quiz — React Versions - React 19, 18, 17, 16 Ka Kya Naya Hai.md",
        },
        {
          id: "quiz-0.8",
          title: "❓ 0.8 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.8 Quiz — Project Setup.md",
        },
        {
          id: "quiz-0.8.5",
          title: "❓ 0.8.5 Quiz",
          path: "docs/coding/React JS/Module 0 - React Kaise Kaam Karta Hai/0.8.5 Quiz — The Four Scripts.md",
        },
      ],
    },
    {
      id: "batch1",
      title: "Batch 1 — Core Building Blocks",
      openByDefault: true,
      lectures: [
        {
          id: "react-1.0",
          title: "1.0 React Project Structure",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.0 React Project Structure.md",
        },
        {
          id: "react-1.1",
          title: "1.1 JSX Explained",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.1 JSX Kya Hai.md",
        },
        {
          id: "react-1.2",
          title: "1.2 First Component",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.2 Pehla Component.md",
        },
        {
          id: "react-1.2.5",
          title: "1.2.5 Class Components - Side Note",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.2.5 Class Components — Side Note.md",
        },
        {
          id: "react-1.3",
          title: "1.3 Import / Export",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.3 Import Export.md",
        },
        {
          id: "react-1.4",
          title: "1.4 Separate Component Files",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.4 Separate Component Files.md",
        },
        {
          id: "react-1.5.1",
          title: "1.5.1 Interface (TypeScript)",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.5.1 Interface.md",
        },
        {
          id: "react-1.5.2",
          title: "1.5.2 Props",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.5.2 Props.md",
        },
        {
          id: "react-1.5.3",
          title: "1.5.3 Optional Props + Destructuring",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.5.3 Optional Props aur Destructuring.md",
        },
        {
          id: "react-1.5.4",
          title: "1.5.4 Callback Props + Event Handling",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.5.4 Callback Props aur Event Handling.md",
        },
        {
          id: "react-1.6",
          title: "1.6 Children + Composition Pattern",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.6 Children aur Composition Pattern.md",
        },
        {
          id: "react-1.7",
          title: "1.7 useState + Event Handling",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.7 useState aur Event Handling.md",
        },
        {
          id: "react-1.8",
          title: "1.8 TypeScript Generics",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.8 TypeScript Generics.md",
        },
        {
          id: "react-1.9",
          title: "1.9 Array State + List Rendering",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.9 Array State aur List Rendering.md",
        },
        {
          id: "react-1.10",
          title: "1.10 Lists, Keys + TypeScript Arrays",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.10 Lists Keys aur TypeScript Arrays.md",
        },
        {
          id: "react-1.11",
          title: "1.11 Conditional Rendering + Filter",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.11 Conditional Rendering aur Filter.md",
        },
        {
          id: "react-1.12",
          title: "1.12 Final Project — Contact Book (Overview)",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12 Final Project - Contact Book.md",
        },
        {
          id: "react-1.12.1",
          title: "1.12.1 Step 1 — Think: App Architecture",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.1 Step 1 — Think App Architecture.md",
        },
        {
          id: "react-1.12.2",
          title: "1.12.2 Step 2 — Foundation: Types + State",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.2 Step 2 — Foundation Types + State.md",
        },
        {
          id: "react-1.12.3",
          title: "1.12.3 Step 3 — Create ContactForm",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.3 Step 3 — Create ContactForm.md",
        },
        {
          id: "react-1.12.4",
          title: "1.12.4 Step 4 — Render the List",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.4 Step 4 — Render the List.md",
        },
        {
          id: "react-1.12.5",
          title: "1.12.5 Step 5 — Favorite Toggle",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.5 Step 5 — Favorite Toggle.md",
        },
        {
          id: "react-1.12.6",
          title: "1.12.6 Step 6 — Search + Category Filter",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.6 Step 6 — Search + Category Filter.md",
        },
        {
          id: "react-1.12.7",
          title: "1.12.7 Step 7 — Component Extraction",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.7 Step 7 — Component Extraction.md",
        },
        {
          id: "react-1.12.8",
          title: "1.12.8 Step 8 — Verify Concepts Used",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.8 Step 8 — Verify Concepts Used.md",
        },
        {
          id: "react-1.12.9",
          title: "1.12.9 Wrap-up",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.12.9 Wrap-up.md",
        },
        {
          id: "intv-1.13",
          title: "1.13 Interview Questions — Batch 1",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.13 Interview Questions - Batch 1.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-1.0",
          title: "❓ 1.0 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.0 Quiz — React Project Structure.md",
        },
        {
          id: "quiz-1.1",
          title: "❓ 1.1 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.1 Quiz — JSX Kya Hai.md",
        },
        {
          id: "quiz-1.2",
          title: "❓ 1.2 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.2 Quiz — Pehla Component.md",
        },
        {
          id: "quiz-1.3",
          title: "❓ 1.3 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.3 Quiz — Import Export.md",
        },
        {
          id: "quiz-1.4",
          title: "❓ 1.4 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.4 Quiz — Component Files.md",
        },
        {
          id: "quiz-1.5.4",
          title: "❓ 1.5 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.5 Quiz — Interface, Props, Callbacks.md",
        },
        {
          id: "quiz-1.6",
          title: "❓ 1.6 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.6 Quiz — Children aur Composition.md",
        },
        {
          id: "quiz-1.7",
          title: "❓ 1.7 Quiz",
          path: "docs/coding/React JS/Batch 1 - Core Building Blocks/1.7 Quiz — useState aur Events.md",
        },
      ],
    },
    {
      id: "batch2",
      title: "Batch 2 — Effects, Data & Refs",
      lectures: [
        {
          id: "react-2.1",
          title: "2.1 useEffect Basics",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.1 useEffect Basics.md",
        },
        {
          id: "react-2.2",
          title: "2.2 API Fetching with useEffect",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.2 API Fetching with useEffect.md",
        },
        {
          id: "react-2.3",
          title: "2.3 TanStack React Query",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.3 TanStack React Query.md",
        },
        {
          id: "react-2.3.1",
          title: "2.3.1 User Directory — One List, One Detail Panel",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.3.1 User Directory — One List, One Detail Panel.md",
        },
        {
          id: "react-2.3.2",
          title: "2.3.2 Product Catalog — Search + Category Filter",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.3.2 Product Catalog — Search + Category Filter.md",
        },
        {
          id: "react-2.3.3",
          title: "2.3.3 Blog Posts — Next/Prev Pagination",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.3.3 Blog Posts — Next/Prev Pagination.md",
        },
        {
          id: "react-2.4",
          title: "2.4 useRef",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.4 useRef.md",
        },
        {
          id: "react-2.5",
          title: "2.5.0 Lifting State Up",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.5.0 Lifting State Up.md",
        },
        {
          id: "react-2.5.1",
          title: "2.5.1 Accordion Mini Project Code",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.5.1 Accordion Mini Project Code.md",
        },
        {
          id: "react-2.5.1fix",
          title: "2.5.1 Fix — Step 7 Execution Flow",
          path: "docs/coding/React JS/fix/2.5.1 step 7 fix.md",
        },
        {
          id: "react-2.5.2",
          title: "2.5.2 Shopping Cart Mini Project Code",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.5.2 Shopping Cart Mini Project Code.md",
        },
{
          id: "react-2.6",
          title: "2.6 Context API",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.6-context-api.md",
        },
        {
          id: "react-2.7",
          title: "2.7 Combined Project — To-Do App v2",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.7 Combined Project - To-Do App v2.md",
        },
        {
          id: "intv-2.8",
          title: "2.8 Interview Questions — Batch 2",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.8 Interview Questions - Batch 2.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-2.1",
          title: "❓ 2.1 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.1 Quiz — useEffect Basics.md",
        },
        {
          id: "quiz-2.2",
          title: "❓ 2.2 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.2 Quiz — API Fetching with useEffect.md",
        },
        {
          id: "quiz-2.3",
          title: "❓ 2.3 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.3 Quiz — TanStack React Query.md",
        },
        {
          id: "quiz-2.4",
          title: "❓ 2.4 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.4 Quiz — useRef.md",
        },
        {
          id: "quiz-2.5",
          title: "❓ 2.5 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.5 Quiz — Lifting State Up.md",
        },
        {
          id: "quiz-2.6",
          title: "❓ 2.6 Quiz",
          path: "docs/coding/React JS/Batch 2 - Effects, Data & Refs/2.6 Quiz — Context API.md",
        },
      ],
    },
    {
      id: "batch3",
      title: "Batch 3 — Navigation & Access Control",
      lectures: [
        {
          id: "react-3.1",
          title: "3.1 React Router Basics",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.1 React Router Basics.md",
        },
        {
          id: "react-3.2",
          title: "3.2 Dynamic Routes & Nested Routes",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.2 Dynamic Routes & Nested Routes.md",
        },
        {
          id: "react-3.3",
          title: "3.3 Protected Routes",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.3 Protected Routes.md",
        },
        {
          id: "react-3.4",
          title: "3.4 Combined Project — Blog Platform",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.4 Combined Project - Blog Platform.md",
        },
        {
          id: "intv-3.5",
          title: "3.5 Interview Questions — Batch 3",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.5 Interview Questions - Batch 3.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-3.1",
          title: "❓ 3.1 Quiz",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.1 Quiz — React Router Basics.md",
        },
        {
          id: "quiz-3.2",
          title: "❓ 3.2 Quiz",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.2 Quiz — Dynamic Routes & Nested Routes.md",
        },
        {
          id: "quiz-3.3",
          title: "❓ 3.3 Quiz",
          path: "docs/coding/React JS/Batch 3 - Navigation & Access Control/3.3 Quiz — Protected Routes.md",
        },
      ],
    },
    {
      id: "batch4",
      title: "Batch 4 — Styling, Forms & Accessibility",
      lectures: [
        {
          id: "react-4.1.1",
          title: "4.1.1 Tailwind CSS and Responsive Design (Theory)",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.1.1 Tailwind CSS aur Responsive Design.md",
        },
        {
          id: "react-4.1.2",
          title: "4.1.2 Gym Landing Page Project",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.1.2 Gym Landing Page Project.md",
        },
        {
          id: "react-4.2.1",
          title: "4.2.1 Accessibility (ARIA, Keyboard, Focus)",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.2.1 Accessibility (ARIA, Keyboard, Focus).md",
        },
        {
          id: "react-4.2.2",
          title: "4.2.2 Focus-Trap Pattern",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.2.2 Focus-Trap Pattern.md",
        },
        {
          id: "react-4.2.3",
          title: "4.2.3 Accessible Contact Form",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.2.3 Accessible Contact Form.md",
        },
        {
          id: "react-4.3",
          title: "4.3 Forms — Manual Controlled Inputs and Validation",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.3 Forms — Manual Controlled Inputs aur Validation.md",
        },
        {
          id: "react-4.4.1",
          title: "4.4.1 React Hook Form — Basics",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.1 React Hook Form — Basics.md",
        },

        {
          id: "react-4.4.2",
          title: "4.4.2 RHF — Built-in Validation",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.2 RHF — Built-in Validation.md",
        },
        {
          id: "react-4.4.3",
          title: "4.4.3 Zod — Introduction",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.3 Zod — Introduction.md",
        },
        {
          id: "react-4.4.4",
          title: "4.4.4 Zod — Validation Rules",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.4 Zod — Validation Rules.md",
        },
        {
          id: "react-4.4.5",
          title: "4.4.5 RHF + Zod — Complete Form",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.5 RHF + Zod — Complete Form.md",
        },
                {
          id: "react-4.4.7",
          title: "4.4.7 Auth Demo — Project Start",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.7 Auth Demo - Project Start.md",
        },
        {
          id: "react-4.4.8",
          title: "4.4.8 Auth Validation — Zod Schemas",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.8 Auth Validation - Zod Schemas.md",
        },
        {
          id: "react-4.4.9",
          title: "4.4.9 Registration Form — RHF + Zod",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.9 Registration Form - RHF + Zod.md",
        },
        {
          id: "react-4.4.10",
          title: "4.4.10 Login Form + Fake Session",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.10 Login Form + Fake Session.md",
        },
        {
          id: "react-4.4.11",
          title: "4.4.11 Protected Routes Practice",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.11 Protected Routes Practice.md",
        },
        {
          id: "react-4.4.12",
          title: "4.4.12 Logout, Persistence aur Wrap-up",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.12 Logout, Persistence aur Wrap-up.md",
        },
        {
          id: "intv-4.6",
          title: "4.6 Interview Questions — Batch 4",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.6 Interview Questions - Batch 4.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-4.1.1",
          title: "❓ 4.1.1 Quiz",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.1.1 Quiz — Tailwind CSS aur Responsive Design.md",
        },
        {
          id: "quiz-4.4.6",
          title: "❓ 4.4.6 Quiz",
          path: "docs/coding/React JS/Batch 4 - Styling, Forms & Accessibility/4.4.6 Quiz — React Hook Form aur Zod.md",
        },
      ],
    },
    {
      id: "batch45",
      title: "Batch 4.5 — State Management",
      lectures: [
        {
          id: "react-4.5.0",
          title: "4.5.0 useReducer — Complex State Management",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.0 useReducer — Complex State Management.md",
        },
        {
          id: "react-4.5.1",
          title: "4.5.1 Project Start — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.1 Project Start — E-Commerce Store.md",
        },
        {
          id: "react-4.5.2",
          title: "4.5.2 Product List — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.2 Product List — E-Commerce Store.md",
        },
        {
          id: "react-4.5.3",
          title: "4.5.3 Product Card — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.3 Product Card — E-Commerce Store.md",
        },
        {
          id: "react-4.5.4",
          title: "4.5.4 Product Detail — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.4 Product Detail — E-Commerce Store.md",
        },
        {
          id: "react-4.5.5",
          title: "4.5.5 Types aur Shared Data — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.5 Types aur Shared Data — E-Commerce Store.md",
        },
        {
          id: "react-4.5.6",
          title: "4.5.6 Cart Context — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.6 Cart Context — E-Commerce Store.md",
        },
        {
          id: "react-4.5.7",
          title: "4.5.7 Cart Drawer — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.7 Cart Drawer — E-Commerce Store.md",
        },
        {
          id: "react-4.5.8",
          title: "4.5.8 Checkout — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.8 Checkout — E-Commerce Store.md",
        },
        {
          id: "react-4.5.9",
          title: "4.5.9 Order Confirmation — E-Commerce Store",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.9 Order Confirmation — E-Commerce Store.md",
        },
        {
          id: "intv-4.5.10",
          title: "4.5.10 Interview Questions — Batch 4.5",
          path: "docs/coding/React JS/Batch 4.5 - State Management/4.5.10 Interview Questions - Batch 4.5.md",
        },
      ],
    },
    {
      id: "batch5",
      title: "Batch 5 — Performance",
      lectures: [
        {
          id: "react-5.1",
          title: "5.1 React.memo — Avoiding Unnecessary Re-renders",
          path: "docs/coding/React JS/Batch 5 - Performance/5.1 React.memo — Unnecessary Re-renders Se Bachna.md",
        },
        {
          id: "react-5.2",
          title: "5.2 useMemo — Caching Expensive Calculations",
          path: "docs/coding/React JS/Batch 5 - Performance/5.2 useMemo — Expensive Calculations Cache Karna.md",
        },
        {
          id: "react-5.3",
          title: "5.3 useCallback — Function Reference Stability",
          path: "docs/coding/React JS/Batch 5 - Performance/5.3 useCallback — Function Reference Stability.md",
        },
        {
          id: "react-5.4",
          title: "5.4 React Compiler - Automatic Memoization",
          path: "docs/coding/React JS/Batch 5 - Performance/5.4 React Compiler - Automatic Memoization.md",
        },
        {
          id: "react-5.5",
          title: "5.5 Mini-Project — Re-render Visualizer",
          path: "docs/coding/React JS/Batch 5 - Performance/5.5 Mini-Project — Re-render Visualizer.md",
        },
                {
          id: "react-5.6",
          title: "5.6 Lazy Loading, Suspense aur Code Splitting",
          path: "docs/coding/React JS/Batch 5 - Performance/5.6 Lazy Loading, Suspense aur Code Splitting.md",
        },
        {
          id: "react-5.7",
          title: "5.7 Mini-Project — Image Gallery",
          path: "docs/coding/React JS/Batch 5 - Performance/5.7 Mini-Project — Image Gallery.md",
        },
        {
          id: "react-5.8",
          title: "5.8 Combined Project — Analytics Dashboard",
          path: "docs/coding/React JS/Batch 5 - Performance/5.8 Combined Project — Analytics Dashboard.md",
        },
        {
          id: "intv-5.9",
          title: "5.9 Interview Questions — Batch 5",
          path: "docs/coding/React JS/Batch 5 - Performance/5.9 Interview Questions - Batch 5.md",
        },
        ],
      quizzes: [
        {
          id: "quiz-5.1",
          title: "❓ 5.1 Quiz",
          path: "docs/coding/React JS/Batch 5 - Performance/5.1 Quiz — React.memo.md",
        },
        {
          id: "quiz-5.4",
          title: "❓ 5.4 Quiz",
          path: "docs/coding/React JS/Batch 5 - Performance/5.4 Quiz - React Compiler.md",
        },
      ],
    },
    {
      id: "batch6",
      title: "Batch 6 — Reusability & State Management",
      lectures: [
        {
          id: "react-6.1",
          title: "6.1 Custom Hooks Basics",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.1 Custom Hooks Basics.md",
        },
        {
          id: "react-6.1.1",
          title: "6.1.1 First Hook — useToggle",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.1.1 First Hook — useToggle.md",
        },
        {
          id: "react-6.1.2",
          title: "6.1.2 useDocumentTitle & usePrevious",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.1.2 useDocumentTitle & usePrevious.md",
        },
        {
          id: "react-6.1.3",
          title: "6.1.3 useBoolean & Wrap-Up",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.1.3 useBoolean & Wrap-Up.md",
        },
        {
          id: "react-6.2",
          title: "6.2 Generic Custom Hooks (useFetch, useLocalStorage)",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.2 Generic Custom Hooks (useFetch, useLocalStorage).md",
        },
        {
          id: "react-6.3",
          title: "6.3 Mini-Project — Refactoring Recipe Finder with Custom Hooks",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.3 Mini-Project — Refactoring Recipe Finder with Custom Hooks.md",
        },
        {
          id: "react-6.4.0",
          title: "6.4.0 Zustand Introduction (with TypeScript)",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.4.0 Zustand Introduction (with TypeScript).md",
        },
        {
          id: "react-6.4.1",
          title: "6.4.1 Persist in Depth — Only Save What Matters",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.4.1 Persist in Depth — Only Save What Matters.md",
        },
        {
          id: "react-6.4.2",
          title: "6.4.2 Persist Across Changes — version and migrate",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.4.2 Persist Across Changes — version and migrate.md",
        },
        {
          id: "react-6.4.3",
          title: "6.4.3 Devtools Middleware — Watching Every Change",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.4.3 Devtools Middleware — Watching Every Change.md",
        },
        {
          id: "react-6.5",
          title: "6.5 Mini-Project — To-Do App with Zustand + Custom Hooks",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.5 Mini-Project — To-Do App with Zustand + Custom Hooks.md",
        },
        {
          id: "react-6.6",
          title: "6.6 Combined Project — Kanban Board",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.6 Combined Project — Kanban Board.md",
        },
        {
          id: "intv-6.6.1",
          title: "6.6.1 Interview Questions — Batch 6",
          path: "docs/coding/React JS/Batch 6 - Reusability & State Management/6.6.1 Interview Questions - Batch 6.md",
        },
      ],
    },
    {
      id: "batch6-rtk",
      title: "Batch 6.7 — Redux Toolkit (Enterprise) — Required",
      lectures: [
        {
          id: "react-6.7.0",
          title: "6.7.0 What is RTK and Why — Why After Zustand",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.0 RTK Kya Hai aur Kyun — Zustand Ke Baad Kyun.md",
        },
        {
          id: "react-6.7.1",
          title: "6.7.1 Redux History — The Old Way (Short Note)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.1 Redux History - The Old Way (Short Note).md",
        },
        {
          id: "react-6.7.2",
          title: "6.7.2 createSlice + configureStore — Better Than Manual",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.2 createSlice + configureStore — Manual Ka Better Version.md",
        },
        {
          id: "react-6.7.3",
          title: "6.7.3 Provider + Typed Hooks — Connecting Store to React",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.3 Provider + Typed Hooks — Store Ko React Se Jodna.md",
        },
        {
          id: "react-6.7.4",
          title: "6.7.4 Async — createAsyncThunk",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.4 Async - createAsyncThunk.md",
        },
        {
          id: "react-6.7.4.5",
          title: "6.7.4.5 Selectors — Store Ka Read Side",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.4.5 Selectors — Store Ka Read Side.md",
        },
        {
          id: "react-6.7.4.6",
          title: "6.7.4.6 Normalization + createEntityAdapter",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.4.6 Normalization + createEntityAdapter.md",
        },
        {
          id: "react-6.7.4.7",
          title: "6.7.4.7 Contacts Mini Project — Part 1 (Data Layer)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.4.7 Mini Project — Contacts, Part 1 (Data Layer).md",
        },
        {
          id: "react-6.7.4.8",
          title: "6.7.4.8 Contacts Mini Project — Part 2 (Selectors + UI)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.4.8 Mini Project — Contacts, Part 2 (Selectors + UI).md",
        },
        {
          id: "react-6.7.5.1",
          title: "6.7.5.1 Expense Tracker — Planning (Think Before Code)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.5.1 Expense Tracker — Planning (Code Se Pehle Sochna).md",
        },
        {
          id: "react-6.7.5.2",
          title: "6.7.5.2 Expense Tracker — Hardcoded UI (See How It Looks First)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.5.2 Expense Tracker — Hardcoded UI (Pehle Dekho Kaise Dikhta Hai).md",
        },
        {
          id: "react-6.7.5.3",
          title: "6.7.5.3 Expense Tracker — Data Layer (Types + Slices + Store)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.5.3 Expense Tracker — Data Layer (Types + Slices + Store).md",
        },
        {
          id: "react-6.7.5.4",
          title: "6.7.5.4 Expense Tracker — Dynamic (Connecting Data Layer to UI)",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.5.4 Expense Tracker — Dynamic (Data Layer Ko UI Se Jodna).md",
        },
        {
          id: "react-6.7.5.5",
          title: "6.7.5.5 Expense Tracker — States, Testing, Persist & Wrap-up",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.5.5 Expense Tracker — States, Testing, Persist & Wrap-up.md",
        },
        {
          id: "intv-6.7.6",
          title: "6.7.6 Interview Questions — Batch 6.7",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7.6 Interview Questions - Batch 6.7.md",
        },
      ],
      quizzes: [
        {
          id: "quiz-6.7.5.5",
          title: "❓ 6.7 Quiz",
          path: "docs/coding/React JS/Batch 6.7 - Redux Toolkit (Enterprise)/6.7 Quiz - Redux Toolkit.md",
        },
      ],
    },
    {
      id: "batch7",
      title: "Batch 7 — Production-Readiness",
      lectures: [
        {
          id: "react-7.1",
          title: "7.1 Error Boundaries",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.1 Error Boundaries.md",
        },
        {
          id: "react-7.1notes",
          title: "7.1 Error Boundaries (Conversation Notes)",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.1 Error Boundaries (Conversation Notes).md",
        },
        {
          id: "react-7.2",
          title: "7.2 Security (XSS, env vars, safe rendering)",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.2 Security (XSS, env vars, safe rendering).md",
        },
        {
          id: "react-7.3",
          title: "7.3 Testing Setup (Vitest + RTL)",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.3 Testing Setup (Vitest + RTL).md",
        },
        {
          id: "react-7.4",
          title: "7.4 Mini-Project — Retroactive Tests",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.4 Mini-Project - Retroactive Tests.md",
        },
        {
          id: "react-7.5",
          title: "7.5 Build & Deploy",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.5 Build & Deploy.md",
        },
        {
          id: "intv-7.6",
          title: "7.6 Interview Questions — Batch 7",
          path: "docs/coding/React JS/Batch 7 - Production-Readiness/7.6 Interview Questions - Batch 7.md",
        },
      ],
    },
    {
      id: "capstone",
      title: "Capstone — TrackIt (Habit Tracker + Dashboard)",
      lectures: [
        {
          id: "react-t.1",
          title: "T.1 Setup and Project Structure",
          path: "docs/coding/React JS/Capstone - TrackIt/T.1 Setup and Project Structure.md",
        },
        {
          id: "react-t.2",
          title: "T.2 Types and Redux Store",
          path: "docs/coding/React JS/Capstone - TrackIt/T.2 Types and Redux Store.md",
        },
        {
          id: "react-t.3",
          title: "T.3 Custom Hooks",
          path: "docs/coding/React JS/Capstone - TrackIt/T.3 Custom Hooks.md",
        },
        {
          id: "react-t.4",
          title: "T.4 Router and Protected Routes",
          path: "docs/coding/React JS/Capstone - TrackIt/T.4 Router and Protected Routes.md",
        },
        {
          id: "react-t.5",
          title: "T.5 Habits Feature — CRUD, Check-in, Streaks",
          path: "docs/coding/React JS/Capstone - TrackIt/T.5 Habits Feature - CRUD, Check-in, Streaks.md",
        },
        {
          id: "react-t.6",
          title: "T.6 Dashboard and Tailwind Styling",
          path: "docs/coding/React JS/Capstone - TrackIt/T.6 Dashboard and Tailwind Styling.md",
        },
        {
          id: "react-t.7",
          title: "T.7 Animations, Error Boundary and Security",
          path: "docs/coding/React JS/Capstone - TrackIt/T.7 Animations Error Boundary and Security.md",
        },
        {
          id: "react-t.8",
          title: "T.8 Tests, Build, Deploy and README",
          path: "docs/coding/React JS/Capstone - TrackIt/T.8 Tests Build Deploy and README.md",
        },
        {
          id: "intv-t.9",
          title: "T.9 Interview Questions - TrackIt",
          path: "docs/coding/React JS/Capstone - TrackIt/T.9 Interview Questions - TrackIt.md",
        },
      ],
    },
    {
      id: "capstone2",
      title: "Capstone 2 - Trading Dashboard (Real-time + Charts)",
      lectures: [
        {
          id: "td-t.1",
          title: "T.1 Setup and Project Structure",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.1 Setup and Project Structure.md",
        },
        {
          id: "td-t.2",
          title: "T.2 Types and State Management",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.2 Types and State Management.md",
        },
        {
          id: "td-t.3",
          title: "T.3 Custom Hooks",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.3 Custom Hooks.md",
        },
        {
          id: "td-t.4",
          title: "T.4 Router and Protected Routes",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.4 Router and Protected Routes.md",
        },
        {
          id: "td-t.5",
          title: "T.5 Trading Feature - Buy Sell Portfolio PnL",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.5 Trading Feature - Buy Sell Portfolio PnL.md",
        },
        {
          id: "td-t.6",
          title: "T.6 Dashboard and Tailwind Styling",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.6 Dashboard and Tailwind Styling.md",
        },
        {
          id: "td-t.7",
          title: "T.7 Charts and Technical Indicators",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.7 Charts and Technical Indicators.md",
        },
        {
          id: "td-t.8",
          title: "T.8 Tests Build Deploy and README",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.8 Tests Build Deploy and README.md",
        },
        {
          id: "td-t.9",
          title: "T.9 Interview Questions - Trading Dashboard",
          path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/T.9 Interview Questions - Trading Dashboard.md",
        },
      ],
      groups: [
        {
          id: "td-docs",
          title: "📋 Planning Docs (Capstone 2)",
          openByDefault: false,
          lectures: [
            {
              id: "td-doc-srs",
              title: "01 - SRS",
              path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/Docs/01-SRS.md",
            },
            {
              id: "td-doc-datamodel",
              title: "02 - Data Model",
              path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/Docs/02-data-model.md",
            },
            {
              id: "td-doc-wireframes",
              title: "03 - Wireframe & Userflow Design",
              path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/Docs/03-wireframe-userflow-design.md",
            },
            {
              id: "td-doc-tickets",
              title: "04 - Tickets",
              path: "docs/coding/React JS/Capstone 2 - Trading Dashboard/Docs/04-tickets.md",
            },
          ],
        },
      ],
    },
    {
      id: "capstone3",
      title: "Capstone 3 - Team Task Dashboard (Kanban + Redux)",
      lectures: [
        {
          id: "tt-t.1",
          title: "T.1 Setup and Project Structure",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/T.1 Setup and Project Structure.md",
        },
        {
          id: "tt-srs",
          title: "SRS - Software Requirements Specification",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team_Task_Dashboard_SRS.md",
        },
        {
          id: "tt-datamodel",
          title: "Data Model (Design Phase)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team Task Dashboard Data Model (Design Phase).md",
        },
        {
          id: "tt-statedesign",
          title: "State Design",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team Task Dashboard State Design.md",
        },
        {
          id: "tt-designbasics",
          title: "Design Basics for Developers (Friendly Guide)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Design Basics for Developers A Friendly Guide (Team Task Dashboard).md",
        },
        {
          id: "tt-uidesign",
          title: "UI Design Guide (Wireframes and Screens)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team Task Dashboard UI Design Guide (Wireframes and Screens).md",
        },
        {
          id: "capstone3-flowchart-excalidraw",
          title: "Task Flow Dashboard (Excalidraw)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/task flow dashboard wireframe.excalidraw",
          isComponent: true,
        },
        {
          id: "capstone3-palette",
          title: "Task Dashboard Palette (HTML)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Task Dashboard Palette.html",
        },
        {
          id: "tt-tickets-v2",
          title: "Tickets v2 (Vertical Slices)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team Task Dashboard Tickets v2 (Vertical Slices).md",
        },
        {
          id: "tt-tickets-planning",
          title: "Tickets (Planning Phase)",
          path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Team Task Dashboard Tickets (Planning Phase).md",
        },
        {
          id: "tt-full-doc",
          title: "Team Task Dashboard — Full Project Document",
          path: "docs/coding/React JS/Team Task Dashboard Full Project Document.md",
        },
      ],
      groups: [
        {
          id: "tt-notes",
          title: "Build Notes (Step-by-Step)",
          openByDefault: false,
          lectures: [
            {
              id: "tt-notes-0.0",
              title: "0.0 Brief - What We're Building",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/0.0 Brief - What We're Building.md",
            },
            {
              id: "tt-notes-1.1",
              title: "1.1 Create Project with Vite",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.1 Create Project with Vite.md",
            },
            {
              id: "tt-notes-1.2",
              title: "1.2 Clear Sample Code and Add Placeholder",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.2 Clear Sample Code and Add Placeholder.md",
            },
            {
              id: "tt-notes-1.3",
              title: "1.3 Add Tailwind CSS",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.3 Add Tailwind CSS.md",
            },
            {
              id: "tt-notes-1.4",
              title: "1.4 Folders Just-in-Time",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.4 Folders Just-in-Time.md",
            },
            {
              id: "tt-notes-1.5",
              title: "1.5 Initialize Git",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.5 Initialize Git.md",
            },
            {
              id: "tt-notes-1.6",
              title: "1.6 Connect to GitHub and Push",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.6 Connect to GitHub and Push.md",
            },
            {
              id: "tt-notes-1.7",
              title: "1.7 Verify the Build",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.7 Verify the Build.md",
            },
            {
              id: "tt-notes-1.8",
              title: "1.8 Write First DEVLOG Entry",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.8 Write First DEVLOG Entry.md",
            },
            {
              id: "tt-notes-1.9",
              title: "1.9 Verification Checklist",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/1.9 Verification Checklist.md",
            },
            {
              id: "tt-notes-2.1",
              title: "2.1 What Is TD-2 - Seeded Users",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.1 What Is TD-2 - Seeded Users.md",
            },
            {
              id: "tt-notes-2.2",
              title: "2.2 User Type",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.2 User Type.md",
            },
            {
              id: "tt-notes-2.3",
              title: "2.3 Seed Data",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.3 Seed Data.md",
            },
            {
              id: "tt-notes-2.4",
              title: "2.4 Users Slice with Entity Adapter",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.4 Users Slice with Entity Adapter.md",
            },
            {
              id: "tt-notes-2.5",
              title: "2.5 Store and Redux-Persist",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.5 Store and Redux-Persist.md",
            },
            {
              id: "tt-notes-2.6",
              title: "2.6 Selectors UsersPage and Testing",
              path: "docs/coding/React JS/Capstone 3 - Team Task Dashboard/Notes/2.6 Selectors UsersPage and Testing.md",
            },
          ],
        },
      ],
    },
    {
      id: "batch8",
      title: "Batch 8 - Project Understanding",
      openByDefault: false,
      lectures: [
        {
          id: "bu-8.0",
          title: "8.0 Introduction - Why Project Understanding Matters",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.0 Introduction - Why Project Understanding Matters.md",
        },
        {
          id: "bu-8.1",
          title: "8.1 Requirements Gathering",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.1 Requirements Gathering.md",
        },
        {
          id: "bu-8.2",
          title: "8.2 Data Modeling",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.2 Data Modeling.md",
        },
        {
          id: "bu-8.3",
          title: "8.3 State Management Design",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.3 State Management Design.md",
        },
        {
          id: "bu-8.4",
          title: "8.4 Architecture and Tradeoffs",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.4 Architecture and Tradeoffs.md",
        },
        {
          id: "bu-8.5",
          title: "8.5 Case Study 1 - Team Task Dashboard",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.5 Case Study 1 - Team Task Dashboard.md",
        },
        {
          id: "bu-8.6",
          title: "8.6 Case Study 2 - TrackIt",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.6 Case Study 2 - TrackIt.md",
        },
        {
          id: "bu-8.7",
          title: "8.7 Case Study 3 - Trading Dashboard",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.7 Case Study 3 - Trading Dashboard.md",
        },
        {
          id: "bu-8.8",
          title: "8.8 Interview Preparation",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.8 Interview Preparation.md",
        },
        {
          id: "bu-8.9",
          title: "8.9 Developer Process and Interview Guide",
          path: "docs/coding/React JS/Batch 8 - Project Understanding/8.9 Developer Process and Interview Guide.md",
        },
      ],
    },
    {
      id: "mock-interview",
      title: "Mock Interview — BookShelf Take-Home",
      lectures: [
        {
          id: "react-m.1",
          title: "M.1 The Brief, Strategy & Submission",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.1 The Brief, Strategy and Submission.md",
        },
        {
          id: "react-m.2",
          title: "M.2 Planning - Requirements, Flow & Wireframes",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.2 Planning - Requirements, Flow & Wireframes.md",
        },
        {
          id: "react-m-library",
          title: "BookShelf Library Wireframe (Excalidraw)",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/library.excalidraw",
          isComponent: true,
        },
        {
          id: "react-m.3",
          title: "M.3 Data Model & Decisions",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.3 Data Model & Decisions.md",
        },
        {
          id: "react-m.4",
          title: "M.4 Auth & Protected Routes",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.4 Auth & Protected Routes.md",
        },
        {
          id: "react-m.5",
          title: "M.5 Data Layer, Books, Detail & Dashboard",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.5 Data Layer, Books, Detail & Dashboard.md",
        },
        {
          id: "react-m.6",
          title: "M.6 Walkthrough Notes (Read After Attempting)",
          path: "docs/coding/React JS/Mock Interview - BookShelf Take-Home/M.6 Walkthrough Notes (Read After Attempting).md",
        },
      ],
    },
  ],
};