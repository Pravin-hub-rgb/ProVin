"use client";

import { useEffect, useState, startTransition, useCallback, useRef } from "react";
import type { SetStateAction } from "react";
import { Navbar } from "@/components/navbar";
import { RetroGrid } from "@/components/ui/retro-grid";
import CodingPage from "./coding/page";
import FinancePage from "./finance/page";
import GeneralPage from "./general/page";
import {
  parseNavFromUrl,
  buildNavUrl,
  normalizeNav,
  type Tab,
  type NavState,
} from "@/lib/nav-url";

type SubjectId = string | null;
type LectureId = string | null;

/** What the next URL write should be — see intentRef below. */
type Intent = "push" | "replace" | "none";

export default function Home() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectId>(null);
  const [selectedLecture, setSelectedLecture] = useState<LectureId>(null);
  const [activeTab, setActiveTab] = useState<Tab>("Dashboard");

  // "push"  — the reader clicked something, so add a history entry for it.
  // "replace" — the app opened a default lecture on its own; rewriting the
  //             current entry keeps Back from bouncing straight forward again.
  // "none"  — we are *responding* to Back/Forward. The browser already moved
  //            the URL, so writing back would drag it to where it just left.
  const intentRef = useRef<Intent>("none");

  // Land on the right view. The URL wins when it carries params (shared link,
  // refresh mid-note, Back/Forward); otherwise fall back to localStorage so a
  // refresh keeps the reader where they were. Either way the landing entry is
  // rewritten to match what we are about to render, so the first Back step
  // points somewhere sensible.
  useEffect(() => {
    const hasParams = new URLSearchParams(window.location.search).toString() !== "";
    let next: NavState;

    if (hasParams) {
      next = parseNavFromUrl();
    } else {
      next = normalizeNav({
        tab: localStorage.getItem("activeTab"),
        subject: localStorage.getItem("selectedSubject"),
        lecture: localStorage.getItem("selectedLecture"),
      });
    }

    const current = `${window.location.pathname}${window.location.search}`;
    const target = buildNavUrl(next);
    if (current !== target) window.history.replaceState(null, "", target);

    intentRef.current = "none";
    startTransition(() => {
      setActiveTab(next.tab);
      setSelectedSubject(next.subject);
      setSelectedLecture(next.lecture);
    });
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("activeTab", activeTab);
      localStorage.setItem("selectedSubject", selectedSubject ?? "");
      localStorage.setItem("selectedLecture", selectedLecture ?? "");
    }
  }, [activeTab, selectedSubject, selectedLecture]);

  // Keep the URL in step with the view. The intent is read and cleared here so
  // a Back/Forward-driven change never writes itself back over the entry the
  // browser just moved to. Several synchronous setter calls (Back to Dashboard
  // clears subject *and* lecture) land in one run, so they coalesce into a
  // single history entry rather than two.
  useEffect(() => {
    const intent = intentRef.current;
    intentRef.current = "none";
    if (intent === "none") return;

    const target = buildNavUrl({ tab: activeTab, subject: selectedSubject, lecture: selectedLecture });
    const current = `${window.location.pathname}${window.location.search}`;
    if (target === current) return;

    if (intent === "push") window.history.pushState(null, "", target);
    else window.history.replaceState(null, "", target);
  }, [activeTab, selectedSubject, selectedLecture]);

  // Back/Forward: adopt whatever URL the browser landed on and re-render it.
  useEffect(() => {
    const onPopState = () => {
      intentRef.current = "none";
      const next = parseNavFromUrl();
      setActiveTab(next.tab);
      setSelectedSubject(next.subject);
      setSelectedLecture(next.lecture);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const pushSubject = useCallback((value: SetStateAction<SubjectId>) => {
    intentRef.current = "push";
    setSelectedSubject(value);
  }, []);

  const pushLecture = useCallback((value: SetStateAction<LectureId>) => {
    intentRef.current = "push";
    setSelectedLecture(value);
  }, []);

  // Handed to the tab pages for the lecture they open by themselves. Replacing
  // instead of pushing is what keeps a hand-typed `?subject=X` link from
  // locking Back onto that entry forever. It only applies when nothing else is
  // already asking for a history entry: a subject click arrives as "push" and
  // must not be downgraded, since the child's auto-open effect runs first.
  const replaceLecture = useCallback((value: SetStateAction<LectureId>) => {
    if (intentRef.current === "none") intentRef.current = "replace";
    setSelectedLecture(value);
  }, []);

  const handleTabChange = useCallback((tab: Tab) => {
    intentRef.current = "push";
    setActiveTab(tab);
    setSelectedSubject(null);
    setSelectedLecture(null);
  }, []);

  return (
    <>
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />
      <main className="min-h-[calc(100vh-3.5rem)]">
        {activeTab === "Dashboard" && (
          <div className="relative min-h-[calc(100vh-3.5rem)] overflow-hidden bg-background transition-colors duration-500 flex items-center justify-center">
            <RetroGrid />
            <div className="relative z-10 text-center px-4">
              {/* Main Title */}
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                <span className="block text-muted-foreground text-lg sm:text-xl md:text-2xl font-medium mb-2 sm:mb-4">
                  Welcome to
                </span>
                <span className="relative inline-block">
                  <span
                    className="bg-clip-text text-transparent bg-gradient-to-r 
                    from-foreground via-foreground to-foreground/70 
                    dark:from-white dark:via-blue-100 dark:to-blue-300"
                  >
                    Project Vin
                  </span>
                  {/* Decorative underline */}
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 text-primary/50"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,8 Q150,0 300,8"
                      stroke="currentColor"
                      strokeWidth="3"
                      fill="none"
                      className="animate-pulse"
                    />
                  </svg>
                </span>
                <span className="block mt-2 sm:mt-4">
                  <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-muted-foreground">
                    ({""}
                    <span
                      className="font-bold bg-clip-text text-transparent 
                      bg-gradient-to-r from-primary to-blue-500"
                    >
                      ProVin
                    </span>
                    {")"})
                  </span>
                </span>
              </h1>
            </div>
          </div>
        )}

        {activeTab === "Coding" && <CodingPage
        selectedSubject={selectedSubject}
        setSelectedSubject={pushSubject}
        selectedLecture={selectedLecture}
        setSelectedLecture={pushLecture}
        setLectureSilent={replaceLecture}
        />}

        {activeTab === "Finance" && <FinancePage
        selectedSubject={selectedSubject}
        setSelectedSubject={pushSubject}
        selectedLecture={selectedLecture}
        setSelectedLecture={pushLecture}
        setLectureSilent={replaceLecture}
        />}

        {activeTab === "General" && <GeneralPage
        selectedSubject={selectedSubject}
        setSelectedSubject={pushSubject}
        selectedLecture={selectedLecture}
        setSelectedLecture={pushLecture}
        setLectureSilent={replaceLecture}
        />}
      </main>
    </>
  );
}
