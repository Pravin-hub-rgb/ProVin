/**
 * Maps the dashboard's view state (which tab, which subject, which lecture)
 * onto the query string `?tab=&subject=&lecture=`.
 *
 * The view itself still lives in React state inside app/page.tsx — this module
 * only serialises it, so the browser has real history entries to walk through
 * when the reader presses Back or Forward.
 */

import { subjects as codingSubjects } from "./coding-data"
import { cfoSubject } from "./finance-subjects/cfo.subject"
import { algotradingSubject } from "./finance-subjects/algotrading.subject"
import { spokenEnglishSubject } from "./general-subjects/spoken-english.subject"
import { chessSubject } from "./general-subjects/chess-to-1000.subject"
import { geopoliticsSubject } from "./general-subjects/geopolitics.subject"
import { engineSubject } from "./general-subjects/engine.subject"
import { englishGrammarSubject } from "./general-subjects/english-grammar.subject"

export type Tab = "Dashboard" | "Coding" | "Finance" | "General"

export type NavState = {
  tab: Tab
  subject: string | null
  lecture: string | null
}

export type RawNavState = {
  tab: string | null
  subject: string | null
  lecture: string | null
}

/** Loose shape shared by every subject/phase/group/lecture tree. */
type NavNode = {
  id?: string
  lectures?: NavNode[]
  quizzes?: NavNode[]
  phases?: NavNode[]
  groups?: NavNode[]
}

const TABS: Tab[] = ["Dashboard", "Coding", "Finance", "General"]

/** Subjects that may appear under each tab — used to reject ids from elsewhere. */
const subjectsByTab: Record<Exclude<Tab, "Dashboard">, readonly NavNode[]> = {
  Coding: codingSubjects,
  Finance: [cfoSubject, algotradingSubject],
  General: [spokenEnglishSubject, chessSubject, geopoliticsSubject, engineSubject, englishGrammarSubject],
}

/** Depth-first walk over lectures, quizzes, phases and groups. */
function containsId(node: NavNode, id: string): boolean {
  for (const children of [node.lectures, node.quizzes, node.phases, node.groups]) {
    if (!children) continue
    for (const child of children) {
      if (!child) continue
      if (child.id === id || containsId(child, id)) return true
    }
  }
  return false
}

/**
 * Coerce whatever came in (query string, localStorage, anywhere else) into a
 * state the app can actually render.
 *
 * An unknown tab becomes Dashboard; an unknown subject or lecture is dropped
 * rather than passed through, because a subject id nothing recognises leaves
 * the tab page rendering a blank screen.
 */
export function normalizeNav(raw: RawNavState): NavState {
  const tab = TABS.includes(raw.tab as Tab) ? (raw.tab as Tab) : "Dashboard"
  if (tab === "Dashboard") return { tab, subject: null, lecture: null }

  const subjectEntry = subjectsByTab[tab].find((s) => s.id === raw.subject)
  if (!subjectEntry) return { tab, subject: null, lecture: null }

  const lecture = raw.lecture && containsId(subjectEntry, raw.lecture) ? raw.lecture : null
  return { tab, subject: subjectEntry.id ?? null, lecture }
}

/** Read the current URL into view state. Client-side only. */
export function parseNavFromUrl(): NavState {
  const params = new URLSearchParams(window.location.search)
  return normalizeNav({
    tab: params.get("tab"),
    subject: params.get("subject"),
    lecture: params.get("lecture"),
  })
}

/** Serialise view state back into a path + query string. Client-side only. */
export function buildNavUrl(state: NavState): string {
  const params = new URLSearchParams()
  // Dashboard owns no subject or lecture; writing them would produce a URL that
  // parsing immediately discards, leaving the address bar out of step with the
  // view. Same rule as normalizeNav, applied in reverse.
  if (state.tab !== "Dashboard") {
    params.set("tab", state.tab)
    // A lecture without its subject has no meaning (parsing would drop it, so
    // the URL and the view would drift apart) — never write one.
    if (state.subject) {
      params.set("subject", state.subject)
      if (state.lecture) params.set("lecture", state.lecture)
    }
  }
  const query = params.toString()
  return query ? `${window.location.pathname}?${query}` : window.location.pathname
}
