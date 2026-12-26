"use client"

import { Component, memo, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import dynamic from "next/dynamic"
import { generateNKeysBetween } from "fractional-indexing"
import type {
  AppState,
  BinaryFiles,
  ExcalidrawInitialDataState,
  ExcalidrawProps,
} from "@excalidraw/excalidraw/types"
import type { ExcalidrawElement, OrderedExcalidrawElement } from "@excalidraw/excalidraw/element/types"
import "@excalidraw/excalidraw/index.css"

const Excalidraw = dynamic(
  () => import("@excalidraw/excalidraw").then((mod) => mod.Excalidraw),
  {
    ssr: false,
    loading: () => <div className="flex items-center justify-center h-full">Loading diagram...</div>,
  },
)

// Excalidraw re-renders (and fires onChange) on *every* update of its own, so
// this component's badge state must never reach it: memo keeps our
// saving/saved renders from bubbling back into another onChange.
const MemoizedExcalidraw = memo(Excalidraw)

const SAVE_DEBOUNCE_MS = 2000

type SavePayload = {
  file: string
  elements: readonly OrderedExcalidrawElement[]
  appState: AppState
  files: BinaryFiles
}

/** The subset of a scene element the helpers below touch (raw JSON on disk). */
type SceneElement = {
  id: string
  type?: string
  index?: string | null
  containerId?: string | null
}

/**
 * Excalidraw calls onChange on every update — including pure UI changes like
 * hover, cursor and zoom — so "did the scene change" can only be answered by
 * looking at the elements themselves. id + version + index change on a real
 * edit and on nothing else.
 */
function sceneSignature(elements: readonly OrderedExcalidrawElement[]): string {
  let signature = String(elements.length)
  for (let i = 0; i < elements.length; i++) {
    const element = elements[i]
    signature += "|" + element.id + ":" + element.version + ":" + element.index
  }
  return signature
}

/**
 * Excalidraw's dev build throws `InvalidFractionalIndexError` — which takes the
 * whole page down, because nothing catches it — when a bound text element is
 * ordered before its container (`text.index <= container.index`). Excalidraw
 * repairs ordinary index problems itself but explicitly does *not* repair this
 * one, and it validates before it repairs, so a bad file crashes on load.
 *
 * This runs before the scene is handed to Excalidraw: if everything already
 * holds it returns the input untouched, otherwise it re-orders so every bound
 * text sits directly after its container and renumbers the scene.
 */
function normalizeElements(raw: unknown): ExcalidrawElement[] {
  const input = (Array.isArray(raw) ? raw : []) as SceneElement[]
  if (input.length === 0) return input as unknown as ExcalidrawElement[]

  const byId = new Map<string, SceneElement>(
    input.map((element) => [element.id, element] as [string, SceneElement]),
  )
  const isIndexed = (element: SceneElement | undefined): element is SceneElement & { index: string } =>
    typeof element?.index === "string" && element.index.length > 0

  let allIndexed = true
  let sorted = true
  let boundTextOk = true
  for (let i = 0; i < input.length; i++) {
    const element = input[i]
    const prev = input[i - 1]
    if (!isIndexed(element)) allIndexed = false
    if (i > 0 && isIndexed(element) && isIndexed(prev) && prev.index >= element.index) {
      sorted = false
    }
    if (element.type === "text" && element.containerId) {
      const container = byId.get(element.containerId)
      if (!container || !isIndexed(container) || !isIndexed(element) || element.index <= container.index) {
        boundTextOk = false
      }
    }
  }
  if (allIndexed && sorted && boundTextOk) return input as unknown as ExcalidrawElement[]

  // 1. order by fractional index (ties keep their existing array order, which
  //    is what z-order follows). Scenes without indices keep their array order.
  const indexOf = (element: SceneElement) => element.index ?? ""
  const ordered = allIndexed
    ? [...input].sort((a, b) => {
        const ax = indexOf(a)
        const bx = indexOf(b)
        return ax < bx ? -1 : ax > bx ? 1 : 0
      })
    : [...input]

  // 2. every bound text goes directly after its container
  const textsByContainer = new Map<string, SceneElement[]>()
  for (const element of ordered) {
    if (element.type === "text" && element.containerId) {
      const existing = textsByContainer.get(element.containerId)
      if (existing) existing.push(element)
      else textsByContainer.set(element.containerId, [element])
    }
  }

  const placed = new Set<string>()
  const result: SceneElement[] = []
  const push = (element: SceneElement) => {
    if (!placed.has(element.id)) {
      placed.add(element.id)
      result.push(element)
    }
  }
  for (const element of ordered) {
    if (element.type === "text" && element.containerId) continue // placed with its container
    push(element)
    const boundTexts = textsByContainer.get(element.id)
    if (boundTexts) for (const text of boundTexts) push(text)
  }
  // orphaned bound texts (container missing from the scene) go last
  for (const element of ordered) push(element)

  // 3. renumber so array order and index order agree
  const keys = generateNKeysBetween(null, null, result.length)
  for (let i = 0; i < result.length; i++) result[i].index = keys[i]

  return result as unknown as ExcalidrawElement[]
}

/** Keeps a broken diagram from taking the whole page down with it. */
class ExcalidrawErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error) {
    console.error("Excalidraw failed to render:", error)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex h-96 flex-col items-center justify-center gap-3 px-4 text-center">
          <p className="font-medium text-red-500">Couldn&apos;t render this diagram</p>
          <p className="text-sm text-muted-foreground">{this.state.error.message}</p>
          <button
            onClick={() => this.setState({ error: null })}
            className="rounded-md border border-border bg-background px-3 py-1.5 text-sm hover:bg-muted"
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

export function ExcalidrawViewer({ file }: { file: string }) {
  const [initialData, setInitialData] = useState<ExcalidrawInitialDataState | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const pendingRef = useRef<SavePayload | null>(null)
  const dirtyRef = useRef(false)
  const signatureRef = useRef<string | null>(null)
  const sceneCacheRef = useRef<{
    scene: readonly OrderedExcalidrawElement[]
    ids: string[]
    versions: number[]
    indices: string[]
  } | null>(null)
  const mountedRef = useRef(true)

  // Tells every setState below whether the component is still around. Its
  // cleanup runs before the flush cleanup, so a save on unmount never calls
  // setState on a dead component.
  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  const flush = useCallback(async () => {
    const payload = pendingRef.current
    if (!payload || !dirtyRef.current) return
    pendingRef.current = null
    if (mountedRef.current) setSaving(true)
    try {
      const data = {
        type: "excalidraw",
        version: 2,
        source: "https://excalidraw.com",
        elements: payload.elements,
        appState: {
          ...payload.appState,
          collaborators: undefined,
        },
        files: payload.files,
      }
      const res = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file: payload.file, content: JSON.stringify(data, null, 2) }),
      })
      if (!res.ok) throw new Error(`Save failed (${res.status})`)
      dirtyRef.current = false
      if (mountedRef.current) {
        if (savedTimerRef.current) clearTimeout(savedTimerRef.current)
        setSaved(true)
        savedTimerRef.current = setTimeout(() => {
          savedTimerRef.current = null
          if (mountedRef.current) setSaved(false)
        }, 2000)
      }
    } catch (err) {
      console.error("Save failed:", err)
      // keep the payload so the next change (or the unmount flush) retries
      if (pendingRef.current === null) pendingRef.current = payload
    } finally {
      if (mountedRef.current) setSaving(false)
    }
  }, [])

  const handleChange = useCallback<NonNullable<ExcalidrawProps["onChange"]>>(
    (elements, appState, files) => {
      // Excalidraw re-renders (and fires onChange) for hover/cursor/zoom too,
      // and it mutates elements in place during drags — so "nothing changed"
      // is answered by scanning id/version/index against a snapshot of the
      // last seen scene: allocation-free for the common no-op case.
      const cache = sceneCacheRef.current
      if (cache && cache.scene === elements && cache.ids.length === elements.length) {
        let unchanged = true
        for (let i = 0; i < elements.length; i++) {
          const element = elements[i]
          if (
            element.id !== cache.ids[i] ||
            element.version !== cache.versions[i] ||
            element.index !== cache.indices[i]
          ) {
            unchanged = false
            break
          }
        }
        if (unchanged) return
      }
      sceneCacheRef.current = {
        scene: elements,
        ids: elements.map((element) => element.id),
        versions: elements.map((element) => element.version),
        indices: elements.map((element) => element.index),
      }
      const signature = sceneSignature(elements)
      // the first event after a diagram loads is its baseline, not an edit
      if (signatureRef.current === null) {
        signatureRef.current = signature
        return
      }
      if (signature === signatureRef.current) return
      signatureRef.current = signature
      pendingRef.current = { file, elements, appState, files }
      dirtyRef.current = true
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current)
      saveTimerRef.current = setTimeout(() => {
        saveTimerRef.current = null
        void flush()
      }, SAVE_DEBOUNCE_MS)
    },
    [file, flush],
  )

  // Load the diagram. Runs on mount and whenever `file` changes: the pending
  // baseline is dropped, anything still unsaved for the previous file is
  // flushed first, and the in-flight request is aborted on switch.
  useEffect(() => {
    signatureRef.current = null
    sceneCacheRef.current = null
    if (dirtyRef.current) void flush()

    const controller = new AbortController()
    setError(null)
    setInitialData(null)

    fetch(`/api/notes?file=${encodeURIComponent(file)}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load file")
        return res.json()
      })
      .then((data) => {
        if (controller.signal.aborted) return
        setInitialData({ ...data, elements: normalizeElements(data?.elements ?? []) })
      })
      .catch((err) => {
        if (controller.signal.aborted) return
        setError(err instanceof Error ? err.message : "Failed to load file")
      })

    return () => controller.abort()
  }, [file, flush])

  // The debounce timer belongs to the current file only; when it goes away
  // (file switch or unmount) flush whatever it was holding.
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current)
        saveTimerRef.current = null
      }
      if (dirtyRef.current) void flush()
    }
  }, [file, flush])

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current)
        savedTimerRef.current = null
      }
    }
  }, [])

  if (error) {
    return <div className="flex items-center justify-center h-full text-red-500">Error: {error}</div>
  }

  if (!initialData) {
    return <div className="flex items-center justify-center h-96">Loading diagram...</div>
  }

  return (
    <div className="relative" style={{ height: "85vh", width: "100%" }}>
      <ExcalidrawErrorBoundary>
        <MemoizedExcalidraw
          key={file}
          initialData={initialData}
          viewModeEnabled={false}
          onChange={handleChange}
        />
      </ExcalidrawErrorBoundary>
      {(saving || saved) && (
        <div className="absolute top-2 right-2 bg-background/80 px-3 py-1 rounded text-sm z-50">
          {saving ? "Saving..." : "Saved ✓"}
        </div>
      )}
    </div>
  )
}
