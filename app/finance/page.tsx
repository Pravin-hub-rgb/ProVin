"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { ChevronDown, ChevronRight, Book, FileText } from "lucide-react"
import { LectureViewer } from "@/components/lecture-viewer"
import { SidebarLayout } from "@/components/sidebar-layout"
import { cfoSubject } from "@/lib/finance-subjects/cfo.subject"
import { algotradingSubject } from "@/lib/finance-subjects/algotrading.subject"
import { getDefaultLecture } from "@/lib/subject-utils"
import { loadMarkdownContent, type Subject, type Lecture } from "@/lib/finance-data"
import { getSubjectProgress } from "@/lib/progress-utils"
import { useLanguage } from "@/lib/language-context"
import hinglishManifest from "@/docs/coding-hi/manifest.json"
import SubjectCard from "@/components/subject-card"
import styles from "../coding/page.module.css"

import type { Dispatch, SetStateAction } from "react"

type FinancePageProps = {
  selectedSubject: string | null
  setSelectedSubject: Dispatch<SetStateAction<string | null>>
  selectedLecture: string | null
  setSelectedLecture: Dispatch<SetStateAction<string | null>>
  /** URL-replacing variant, used only for the lecture this page opens by itself. */
  setLectureSilent?: Dispatch<SetStateAction<string | null>>
}

export default function FinancePage({selectedSubject, setSelectedSubject, selectedLecture, setSelectedLecture, setLectureSilent}: FinancePageProps) {
  const { language, setHasHinglish } = useLanguage()

  // What the auto-open effect below writes through: the silent (replace)
  // variant when the host page supplied one, the plain setter otherwise.
  const setLecture = setLectureSilent ?? setSelectedLecture

  const currentSubject = selectedSubject === 'cfo' ? cfoSubject : selectedSubject === 'algotrading' ? algotradingSubject : null
  
  // Find lecture in both top level and inside phases
  let currentLecture: Lecture | null = null
  if (currentSubject) {
    const lectures = currentSubject.lectures
    // Check top level lectures first
    currentLecture = lectures?.find(l => l.id === selectedLecture) ?? null
    
    // If not found, check all phases
    if (!currentLecture && currentSubject.phases) {
      for (const phase of currentSubject.phases) {
        const found = phase.lectures.find(l => l.id === selectedLecture)
        if (found) {
          currentLecture = found
          break
        }
      }
    }
  }
  const [sidebarWidth, setSidebarWidth] = useState(300)
  const [openPhases, setOpenPhases] = useState<Record<string, boolean>>({})
  const lastScrollSaveRef = useRef(0)
  
  const [markdownContent, setMarkdownContent] = useState<string>('')
  const contentRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState<Record<string, boolean>>({})
  const [allProgress, setAllProgress] = useState<Record<string, Record<string, boolean>>>({})

  const saveProgress = useCallback(async (lectureId: string, completed: boolean) => {
    setProgress(prev => ({ ...prev, [lectureId]: completed }))
    if (currentSubject?.id) {
      setAllProgress(prev => ({
        ...prev,
        [currentSubject.id!]: {
          ...(prev[currentSubject.id!] ?? {}),
          [lectureId]: completed,
        },
      }))
    }
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subjectId: currentSubject?.id, lectureId, completed }),
      })
    } catch (err) {
      console.error("Failed to save progress", err)
    }
  }, [currentSubject?.id])

  useEffect(() => {
    if (currentSubject) {
      fetch(`/api/progress?subjectId=${currentSubject.id}`)
        .then(res => res.json())
        .then(data => setProgress(data))
        .catch(() => {})
    } else {
      setProgress({})
    }
  }, [currentSubject])

  const financeSubjects: Subject[] = [cfoSubject, algotradingSubject]

  useEffect(() => {
    fetch("/api/progress")
      .then((res) => res.json())
      .then((data) => setAllProgress(data))
      .catch(() => {})
  }, [])

  // Handle open phases state when subject changes
  useEffect(() => {
    if (currentSubject?.phases) {
      const initialState: Record<string, boolean> = {}
      
      // Find which phase contains the currently selected lecture
      let activePhaseId: string | null = null
      if (selectedLecture) {
        for (const phase of currentSubject.phases) {
          if (phase.lectures.some(l => l.id === selectedLecture)) {
            activePhaseId = phase.id
            break
          }
        }
      }

      currentSubject.phases.forEach(phase => {
        if (phase.id === activePhaseId) {
          initialState[phase.id] = true
        } else {
          initialState[phase.id] = false
        }
      })
      
      setOpenPhases(initialState)
    }
  }, [currentSubject, selectedLecture])

  // Open the subject's first lecture when no lecture is selected. This is not a
  // step the reader chose, so it is written through setLecture (a URL replace)
  // rather than the pushing setter — otherwise Back would land here and be
  // dragged straight forward again.
  useEffect(() => {
    if (!selectedSubject) {
      if (typeof setLecture === "function") {
        setLecture(null)
      }
      return
    }
    if (currentSubject && !selectedLecture) {
      const first = getDefaultLecture(currentSubject) as Lecture | null
      if (first) setLecture(first.id)
    }
  }, [selectedSubject, selectedLecture, currentSubject, setLecture])

  // Load markdown content when lecture changes
  useEffect(() => {
    if (currentLecture) {
      const loadContent = async () => {
        setIsLoading(true)
        try {
          const content = await loadMarkdownContent(currentLecture.path, language)
          setMarkdownContent(content)
        } catch (error) {
          setMarkdownContent(`# Error Loading Notes\n\n${error instanceof Error ? error.message : 'Unknown error'}`)
        } finally {
          setIsLoading(false)
        }
      }
      loadContent()
      const hiPath = currentLecture.path.replace("docs/finance/", "docs/finance-hi/")
      setHasHinglish(!!(hinglishManifest as Record<string, boolean>)[hiPath])
    } else {
      setHasHinglish(false)
    }
  }, [selectedLecture, language])

  useEffect(() => {
    if (isLoading) return
    if (!contentRef.current) return
    if (!selectedLecture) return
    try {
      const saved = localStorage.getItem(`scroll-${selectedLecture}`)
      if (saved) contentRef.current.scrollTop = parseInt(saved, 10) || 0
      else contentRef.current.scrollTop = 0
    } catch {}
  }, [selectedLecture, isLoading])

  useEffect(() => {
    if (!selectedLecture) return
    const timer = setTimeout(() => {
      const el = document.querySelector(`[data-lecture-id="${selectedLecture}"]`) as HTMLElement | null
      if (el) {
        try { el.scrollIntoView({ block: "nearest", behavior: "auto" }) } catch {}
      }
    }, 50)
    return () => clearTimeout(timer)
  }, [selectedLecture])

  // Render Dashboard View
  if (!selectedSubject) {
    return (
      <div className="min-h-[calc(100vh-3.5rem)] bg-background transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-10">
            <h1 className="text-3xl font-bold text-foreground mb-2">Finance Dashboard</h1>
            <p className="text-muted-foreground">Select a subject to view learning materials</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {financeSubjects.map((subject) => {
              const { completed, total, percent } = getSubjectProgress(
                subject,
                allProgress[subject.id] ?? {},
              )
              return (
                <SubjectCard
                  key={subject.id}
                  title={subject.title}
                  description={subject.description}
                  completed={completed}
                  total={total}
                  percent={percent}
                  onClick={() => setSelectedSubject(subject.id)}
                />
              )
            })}
          </div>
        </div>
      </div>
    )
  }

  // Render Notes View
  if (!currentSubject) {
    return null
  }

  // Narrow lectures type for the render section
  const lectureList = currentSubject.lectures ?? []

  return (
    <div className="h-[calc(100vh-3.5rem)] max-md:h-[calc(100dvh-7.5rem)] bg-background transition-colors duration-500 relative overflow-hidden">
      <button
        onClick={() => {
          setSelectedSubject(null)
          setSelectedLecture(null)
          setOpenPhases({})
        }}
        className="absolute top-4 left-4 z-[101] flex items-center gap-2 px-3 py-2 bg-background/80 backdrop-blur-xl border border-border/50 rounded-md text-sm hover:bg-accent/50 transition-colors"
      >
        <ChevronRight className="w-4 h-4 rotate-180" />
        Back to Dashboard
      </button>
      
      <div className="flex h-full pt-12">
        {/* Sidebar */}
        <SidebarLayout
          sidebarWidth={sidebarWidth}
          onSidebarWidthChange={setSidebarWidth}
        >
          <div className="p-6 pb-20">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Book className="w-5 h-5 text-primary" />
              {currentSubject.title}
            </h2>
            
            <div className="space-y-3">

              {/* Top Level Lectures */}
              {lectureList.length > 0 && (
                <div className="border border-border/50 rounded-lg overflow-hidden">
                  <div className="border-t border-border/50 bg-background/50">
                    {lectureList.map((lecture) => (
                      <div key={lecture.id} className="flex items-center hover:bg-accent/50 transition-colors">
                        <input
                          type="checkbox"
                          aria-label={`Mark ${lecture.title} complete`}
                          checked={progress[lecture.id] ?? false}
                          onChange={(e) => saveProgress(lecture.id, e.target.checked)}
                          className="ml-6 accent-primary shrink-0"
                        />
                        <button
                          onClick={() => setSelectedLecture(lecture.id)} data-lecture-id={lecture.id}
                          className={`flex flex-1 items-center gap-3 px-4 py-3 text-left text-sm ${
                            selectedLecture === lecture.id
                              ? "bg-primary/15 text-foreground font-semibold"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <FileText className="w-4 h-4" />
                          {lecture.title}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Phases Groups if subject has phases */}
              {currentSubject.phases && currentSubject.phases.map((phase) => (
                <div key={phase.id} className="border border-border/50 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenPhases(prev => ({
                      ...prev,
                      [phase.id]: !prev[phase.id]
                    }))}
                    className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-accent/50 transition-colors"
                  >
                    <span className="font-medium text-foreground">{phase.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">{phase.lectures.length} topics</span>
                      {openPhases[phase.id] ? (
                        <ChevronDown className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                  </button>
                  
                  {openPhases[phase.id] && (
                    <div className="border-t border-border/50 bg-background/50">
                      {phase.lectures.map((lecture) => (
                        <div key={lecture.id} className="flex items-center hover:bg-accent/50 transition-colors">
                          <input
                            type="checkbox"
                            aria-label={`Mark ${lecture.title} complete`}
                            checked={progress[lecture.id] ?? false}
                            onChange={(e) => saveProgress(lecture.id, e.target.checked)}
                            className="ml-6 accent-primary shrink-0"
                          />
                          <button
                            onClick={() => setSelectedLecture(lecture.id)} data-lecture-id={lecture.id}
                            className={`flex flex-1 items-center gap-3 px-3 py-2.5 text-left text-sm ${
                              selectedLecture === lecture.id
                                ? "bg-primary/15 text-foreground font-semibold"
                                : "text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <FileText className="w-3.5 h-3.5" />
                            {lecture.title}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

            </div>
          </div>
        </SidebarLayout>

        {/* Content Area */}
        <div ref={contentRef} onScroll={() => {
          if (contentRef.current && selectedLecture) {
            const now = Date.now()
            if (now - lastScrollSaveRef.current < 100) return
            lastScrollSaveRef.current = now
            try { localStorage.setItem(`scroll-${selectedLecture}`, String(contentRef.current.scrollTop)) } catch {}
          }
        }} className={`flex-1 overflow-auto p-8 ${styles.contentArea}`}>
          {currentLecture ? (  
            <div className="pb-12 px-4 lg:px-8">
              <div className="mb-6">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                  {currentLecture.title}
                </h1>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-500 rounded-full" />
              </div>
              
              {/* Lecture Content */}
              {isLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                  <p className="mt-4 text-muted-foreground">Loading notes...</p>
                </div>
               ) : (
                  <LectureViewer content={markdownContent} />
               )}
            </div>
          ) : (
            <div className="w-full max-w-[1200px] mx-auto text-center py-16">
              <div className="text-6xl mb-4">📖</div>
              <h2 className="text-2xl font-bold text-foreground mb-4">Select a Lecture</h2>
              <p className="text-muted-foreground">
                Choose a lecture from the sidebar to view its notes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}