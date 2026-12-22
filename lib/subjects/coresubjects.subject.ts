import type { Subject } from "../coding-data";

export const coreSubjectsSubject: Subject = {
  id: "coresubjects",
  title: "Core Subjects",
  description: "DBMS, Computer Networks, OOP & Operating Systems — CS fundamentals for interviews & real-world dev",
  lectures: [
    {
      id: "cs-roadmap",
      title: "📋 Core Subjects Roadmap",
      path: "docs/coding/Core Subjects/Core Subjects Roadmap.md",
    },
  ],
  phases: [
    {
      id: "cs-batch1",
      title: "Batch 1 — DBMS",
      openByDefault: true,
      lectures: [
        {
          id: "cs-1.0",
          title: "1.0 DBMS — The Gist Flow",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.0 DBMS — The Gist Flow.md",
        },
        {
          id: "cs-1.1",
          title: "1.1 DBMS vs RDBMS",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.1 DBMS vs RDBMS.md",
        },
        {
          id: "cs-1.2",
          title: "1.2 Keys",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.2 Keys.md",
        },
        {
          id: "cs-1.3",
          title: "1.3 ER Diagrams",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.3 ER Diagrams.md",
        },
        {
          id: "cs-1.4",
          title: "1.4 Normalization (1NF, 2NF, 3NF, BCNF)",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.4 Normalization (1NF, 2NF, 3NF, BCNF).md",
        },
        {
          id: "cs-1.5",
          title: "1.5 SQL Basics",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.5 SQL Basics.md",
        },
        {
          id: "cs-1.6",
          title: "1.6 SQL — Grouping + Filters",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.6 SQL — Grouping + Filters.md",
        },
        {
          id: "cs-1.7",
          title: "1.7 Joins (INNER, LEFT, RIGHT, FULL, SELF)",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.7 Joins (INNER, LEFT, RIGHT, FULL, SELF).md",
        },
        {
          id: "cs-1.8",
          title: "1.8 SQL vs NoSQL",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.8 SQL vs NoSQL.md",
        },
        {
          id: "cs-1.9",
          title: "1.9 Scaling + CAP",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.9 Scaling + CAP.md",
        },
        {
          id: "cs-1.10",
          title: "1.10 Transactions + ACID",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.10 Transactions + ACID.md",
        },
        {
          id: "cs-1.11",
          title: "1.11 Isolation Levels",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.11 Isolation Levels.md",
        },
        {
          id: "cs-1.12",
          title: "1.12 Concurrency — Lost Update + Locks",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.12 Concurrency — Lost Update + Locks.md",
        },
        {
          id: "cs-1.13",
          title: "1.13 Indexing — Fast Lookup Ka Raaz",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.13 Indexing — Fast Lookup Ka Raaz.md",
        },
        {
          id: "cs-1.14",
          title: "1.14 B+ Trees",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.14 B+ Trees.md",
        },
        {
          id: "cs-1.15",
          title: "1.15 Interactive — Shop Register + B+ Tree",
          path: "docs/coding/Core Subjects/Batch 1 - DBMS/1.15 Interactive — Shop Register + B+ Tree.md",
        },
      ],
    },
    {
      id: "cs-batch2",
      title: "Batch 2 — Computer Networks",
      lectures: [
        {
          id: "cs-2.0",
          title: "2.0 CN — The Gist Flow",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.0 CN — The Gist Flow.md",
        },
        {
          id: "cs-2.0.5",
          title: "2.0.5 Client-Server vs Peer-to-Peer",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.0.5 Client-Server vs Peer-to-Peer.md",
        },
        {
          id: "cs-2.1",
          title: "2.1 DNS + IP Addressing — Naam se Number",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.1 DNS + IP Addressing — Naam se Number.md",
        },
        {
          id: "cs-2.2",
          title: "2.2 DHCP + ARP + NAT",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.2 DHCP + ARP + NAT.md",
        },
        {
          id: "cs-2.3",
          title: "2.3 Ports",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.3 Ports.md",
        },
        {
          id: "cs-2.4",
          title: "2.4 Routing — Hop by Hop",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.4 Routing — Hop by Hop.md",
        },
        {
          id: "cs-2.5",
          title: "2.5 Packets + TCP vs UDP",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.5 Packets + TCP vs UDP.md",
        },
        {
          id: "cs-2.6",
          title: "2.6 HTTP vs HTTPS + TLS",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.6 HTTP vs HTTPS + TLS.md",
        },
        {
          id: "cs-2.7",
          title: "2.7 REST API + HTTP Methods + Status Codes",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.7 REST API + HTTP Methods + Status Codes.md",
        },
        {
          id: "cs-2.8",
          title: "2.8 WebSockets — Real-Time Connection",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.8 WebSockets — Real-Time Connection.md",
        },
        {
          id: "cs-2.9",
          title: "2.9 Congestion Control",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.9 Congestion Control.md",
        },
        {
          id: "cs-2.10",
          title: "2.10 Switch vs Router + Network Types",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.10 Switch vs Router + Network Types.md",
        },
        {
          id: "cs-2.11",
          title: "2.11 Subnetting",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.11 Subnetting.md",
        },
        {
          id: "cs-2.12",
          title: "2.12 Troubleshooting — ipconfig, ping, tracert",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.12 Troubleshooting — ipconfig, ping, tracert.md",
        },
        {
          id: "cs-2.13",
          title: "2.13 Layered Models — TCP-IP + OSI",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.13 Layered Models — TCP-IP + OSI.md",
        },
        {
          id: "cs-2.14",
          title: "2.14 Interactive — How a Request Travels",
          path: "docs/coding/Core Subjects/Batch 2 - Computer Networks/2.14 Interactive — How a Request Travels.md",
        },
      ],
    },
    {
      id: "cs-batch3",
      title: "Batch 3 — OOP",
      lectures: [
        {
          id: "cs-3.0",
          title: "3.0 OOP — The Gist Flow",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.0 OOP — The Gist Flow.md",
        },
        {
          id: "cs-3.1",
          title: "3.1 Class vs Object",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.1 Class vs Object.md",
        },
        {
          id: "cs-3.2",
          title: "3.2 Static",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.2 Static.md",
        },
        {
          id: "cs-3.3",
          title: "3.3 Constructors",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.3 Constructors.md",
        },
        {
          id: "cs-3.4",
          title: "3.4 Encapsulation & the First Two Modifiers",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.4 Encapsulation & the First Two Modifiers.md",
        },
        {
          id: "cs-3.5",
          title: "3.5 Inheritance + super()",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.5 Inheritance + super().md",
        },
        {
          id: "cs-3.6",
          title: "3.6 Types of Inheritance",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.6 Types of Inheritance.md",
        },
        {
          id: "cs-3.7",
          title: "3.7 Overriding, Overloading & Polymorphism",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.7 Overriding, Overloading & Polymorphism.md",
        },
        {
          id: "cs-3.8",
          title: "3.8 Abstract Classes",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.8 Abstract Classes.md",
        },
        {
          id: "cs-3.9",
          title: "3.9 Interfaces",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.9 Interfaces.md",
        },
        {
          id: "cs-3.10",
          title: "3.10 Abstraction — The Final Definition",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.10 Abstraction — The Final Definition.md",
        },
        {
          id: "cs-3.11",
          title: "3.11 Access Modifiers in Full + Packages",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.11 Access Modifiers in Full + Packages.md",
        },
        {
          id: "cs-3.12",
          title: "3.12 Exception Handling",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.12 Exception Handling.md",
        },
        {
          id: "cs-3.13",
          title: "3.13 Coupling",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.13 Coupling.md",
        },
        {
          id: "cs-3.14",
          title: "3.14 SOLID Principles",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.14 SOLID Principles.md",
        },
        {
          id: "cs-3.15",
          title: "3.15 Design Patterns",
          path: "docs/coding/Core Subjects/Batch 3 - OOP/3.15 Design Patterns.md",
        },
      ],
    },
    {
      id: "cs-batch4",
      title: "Batch 4 — Operating Systems",
      lectures: [
        {
          id: "cs-4.0",
          title: "4.0 OS — The Gist Flow",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.0 OS — The Gist Flow.md",
        },
        {
          id: "cs-4.1",
          title: "4.1 What is an OS",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.1 What is an OS.md",
        },
        {
          id: "cs-4.2",
          title: "4.2 History — From ENIAC to Personal Computers",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.2 History — From ENIAC to Personal Computers.md",
        },
        {
          id: "cs-4.3",
          title: "4.3 Kernel Mode & User Mode",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.3 Kernel Mode & User Mode.md",
        },
        {
          id: "cs-4.4",
          title: "4.4 System Calls",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.4 System Calls.md",
        },
        {
          id: "cs-4.5",
          title: "4.5 Program vs Process & the PCB",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.5 Program vs Process & the PCB.md",
        },
        {
          id: "cs-4.6",
          title: "4.6 Threads & the Node.js Angle",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.6 Threads & the Node.js Angle.md",
        },
        {
          id: "cs-4.7",
          title: "4.7 Process States",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.7 Process States.md",
        },
        {
          id: "cs-4.8",
          title: "4.8 Context Switching",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.8 Context Switching.md",
        },
        {
          id: "cs-4.9",
          title: "4.9 CPU Scheduling — SJF, FCFS, Round Robin",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.9 CPU Scheduling — SJF, FCFS, Round Robin.md",
        },
        {
          id: "cs-4.10",
          title: "4.10 Inter-Process Communication",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.10 Inter-Process Communication.md",
        },
        {
          id: "cs-4.11",
          title: "4.11 Race Conditions & Mutex",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.11 Race Conditions & Mutex.md",
        },
        {
          id: "cs-4.12",
          title: "4.12 Semaphores & Atomic Operations",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.12 Semaphores & Atomic Operations.md",
        },
        {
          id: "cs-4.13",
          title: "4.13 Deadlock & The Four Conditions",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.13 Deadlock & The Four Conditions.md",
        },
        {
          id: "cs-4.14",
          title: "4.14 Memory & Paging",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.14 Memory & Paging.md",
        },
        {
          id: "cs-4.15",
          title: "4.15 Virtual Memory & Thrashing",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.15 Virtual Memory & Thrashing.md",
        },
        {
          id: "cs-4.16",
          title: "4.16 File Systems",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.16 File Systems.md",
        },
        {
          id: "cs-4.17",
          title: "4.17 The OS Family Tree",
          path: "docs/coding/Core Subjects/Batch 4 - Operating Systems/4.17 The OS Family Tree.md",
        },
      ],
    },
    {
      id: "phase5",
      title: "Interview Prep",
      openByDefault: false,
      lectures: [
        {
          id: "cs-int-dbms",
          title: "DBMS Interview Prep",
          path: "docs/coding/Core Subjects/DBMS-Interview-Prep.md",
        },
        {
          id: "cs-int-cn",
          title: "Computer Networks Interview Prep",
          path: "docs/coding/Core Subjects/CN-Interview-Prep.md",
        },
        {
          id: "cs-int-oop",
          title: "OOP Interview Prep",
          path: "docs/coding/Core Subjects/OOP-Interview-Prep.md",
        },
        {
          id: "cs-int-os",
          title: "Operating Systems Interview Prep",
          path: "docs/coding/Core Subjects/OS-Interview-Prep.md",
        },
      ],
    },
  ],
};
