import type { Subject } from "../coding-data";

/**
 * Project Understanding
 * The course outline's nine sections plus the frontend project examples.
 */
export const projectUnderstandingSubject: Subject = {
  id: "projectunderstanding",
  title: "Project Understanding",
  description:
    "Understanding a project end to end: kinds of projects, planning, design, architecture, building, quality, teamwork, release, and interview prep, plus the frontend project examples",
  lectures: [
    {
      id: "pu-roadmap",
      title: "Project Understanding Course Outline",
      path: "docs/coding/project understanding/01-course-outline.md",
    },
  ],
  phases: [
    {
      id: "pu-phase2",
      title: "Phase 2 — Planning",
      openByDefault: false,
      lectures: [
        {
          id: "pu-2-1",
          title: "2.1 PRD Template",
          path: "docs/coding/project understanding/plan-02-prd-template.md",
        },
      ],
    },
    {
      id: "pu-phase3",
      title: "Phase 3 — Design",
      openByDefault: false,
      lectures: [
        {
          id: "pu-3-1",
          title: "3.1 SQL Database Design Process",
          path: "docs/coding/project understanding/db-01-design-process.md",
        },
        {
          id: "pu-3-2",
          title: "3.2 Relationships Deep Dive",
          path: "docs/coding/project understanding/db-02-relationships-deep.md",
        },
        {
          id: "pu-3-3",
          title: "3.3 Indexes & Performance",
          path: "docs/coding/project understanding/db-03-indexes-performance.md",
        },
        {
          id: "pu-3-4",
          title: "3.4 Naming, Migrations, Seeding & Common Mistakes",
          path: "docs/coding/project understanding/db-04-naming-migrations.md",
        },
      ],
    },
    {
      id: "pu-phase4",
      title: "Phase 4 — Architecture",
      openByDefault: false,
      lectures: [
        {
          id: "pu-4-1",
          title: "4.1 Architecture Cheatsheet",
          path: "docs/coding/project understanding/plan-03-architecture-cheatsheet.md",
        },
      ],
    },
    {
      id: "pu-phase7",
      title: "Phase 7 — Teamwork",
      openByDefault: false,
      lectures: [
        {
          id: "pu-7-1",
          title: "7.1 The Solo Dev Process",
          path: "docs/coding/project understanding/plan-01-solo-dev-process.md",
        },
      ],
    },
    {
      id: "pu-phase9",
      title: "Phase 9 — Explaining it in interviews",
      openByDefault: false,
      lectures: [
        {
          id: "pu-9-1",
          title: "9.1 STAR Method — How to Explain a Project in an Interview",
          path: "docs/coding/project understanding/plan-04-star-method.md",
        },
      ],
    },
    {
      id: "pu-phase10",
      title: "Phase 10 — Frontend Project Examples",
      openByDefault: false,
      lectures: [
        {
          id: "pu-10-1",
          title: "10.1 Task Manager",
          path: "docs/coding/project understanding/project-01-task-manager.md",
        },
        {
          id: "pu-10-2",
          title: "10.2 Job Board",
          path: "docs/coding/project understanding/project-02-job-board.md",
        },
        {
          id: "pu-10-3",
          title: "10.3 Chat App",
          path: "docs/coding/project understanding/project-03-chat-app.md",
        },
        {
          id: "pu-10-4",
          title: "10.4 E-Commerce Store",
          path: "docs/coding/project understanding/project-04-ecommerce.md",
        },
        {
          id: "pu-10-5",
          title: "10.5 Analytics Dashboard",
          path: "docs/coding/project understanding/project-05-analytics-dashboard.md",
        },
        {
          id: "pu-10-6",
          title: "10.6 StaffSync: Task Manager",
          path: "docs/coding/project understanding/db-project-01-staffsync.md",
        },
        {
          id: "pu-10-7",
          title: "10.7 HireHop: Job Board",
          path: "docs/coding/project understanding/db-project-02-hirehop.md",
        },
        {
          id: "pu-10-8",
          title: "10.8 TalkSpace, ShopKaro, DataLens",
          path: "docs/coding/project understanding/db-projects-03-04-05.md",
        },
      ],
    },
  ],
};
