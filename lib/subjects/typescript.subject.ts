import type { Subject } from "../coding-data";

export const typescriptSubject: Subject = {
  id: "typescript",
  title: "TypeScript",
  description: "Type safe JavaScript — from basics to advanced patterns",
  lectures: [],
  phases: [
    {
      id: "phase1",
      title: "Phase 1 — Core Types & Basics",
      openByDefault: true,
      lectures: [
        {
          id: "ts-1.1",
          title: "1.1 What TypeScript Is",
          path: "docs/coding/TypeScript/Phase 1 - Core Types & Basics/1.1 What TypeScript Is.md",
        },
        {
          id: "ts-1.2",
          title: "1.2 Primitives, Arrays, Tuples & Inference",
          path: "docs/coding/TypeScript/Phase 1 - Core Types & Basics/1.2 Primitives, Arrays, Tuples & Inference.md",
        },
        {
          id: "ts-1.3",
          title: "1.3 Objects & Interfaces",
          path: "docs/coding/TypeScript/Phase 1 - Core Types & Basics/1.3 Objects & Interfaces.md",
        },
        {
          id: "ts-1.4",
          title: "1.4 Functions, Unions & Literal Types",
          path: "docs/coding/TypeScript/Phase 1 - Core Types & Basics/1.4 Functions, Unions & Literal Types.md",
        },
        {
          id: "ts-1.5",
          title: "1.5 Utility Types — Record, Pick, Omit, Partial, and More",
          path: "docs/coding/TypeScript/Phase 1 - Core Types & Basics/1.5 Utility Types.md",
        },
      ],
    },
    {
      id: "phase2",
      title: "Phase 2 — The Type System",
      lectures: [
        {
          id: "ts-2.1",
          title: "2.1 Narrowing & Type Guards",
          path: "docs/coding/TypeScript/Phase 2 - The Type System/2.1 Narrowing & Type Guards.md",
        },
        {
          id: "ts-2.2",
          title: "2.2 Generics",
          path: "docs/coding/TypeScript/Phase 2 - The Type System/2.2 Generics.md",
        },
        {
          id: "ts-2.3",
          title: "2.3 keyof, typeof & Index Signatures",
          path: "docs/coding/TypeScript/Phase 2 - The Type System/2.3 keyof, typeof & Index Signatures.md",
        },
        {
          id: "ts-2.4",
          title: "2.4 Mapped & Conditional Types",
          path: "docs/coding/TypeScript/Phase 2 - The Type System/2.4 Mapped & Conditional Types.md",
        },
      ],
    },
    {
      id: "phase3",
      title: "Phase 3 — Real-World TypeScript",
      lectures: [
        {
          id: "ts-3.1",
          title: "3.1 Enums, as const & satisfies",
          path: "docs/coding/TypeScript/Phase 3 - Real-World TypeScript/3.1 Enums, as const & satisfies.md",
        },
        {
          id: "ts-3.2",
          title: "3.2 TypeScript & the DOM",
          path: "docs/coding/TypeScript/Phase 3 - Real-World TypeScript/3.2 TypeScript & the DOM.md",
        },
        {
          id: "ts-3.3",
          title: "3.3 tsconfig & Strict Mode",
          path: "docs/coding/TypeScript/Phase 3 - Real-World TypeScript/3.3 tsconfig & Strict Mode.md",
        },
        {
          id: "ts-3.4",
          title: "3.4 .d.ts & @types",
          path: "docs/coding/TypeScript/Phase 3 - Real-World TypeScript/3.4 .d.ts & @types.md",
        },
      ],
    },
  ],
};
