"use client"

import { MarkdownHooks } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import { visit } from 'unist-util-visit'
import { ToDoDemo } from './todo-demo'
import { ContactDemo } from './contact-demo'
import { ShoppingCartDemo } from './shopping-cart-demo'
import { GymDemo } from './gym-demo'
import { EcommerceDemo } from './ecommerce-demo'
import { ExpenseTrackerDemo } from './expense-tracker-demo'
import { GeoMap } from './geo-map'
import { MermaidDiagram } from './mermaid-diagram'
import type { Element, Root } from 'hast'
import type { ComponentType } from 'react'
import { useEffect } from 'react'

interface MarkdownViewerProps {
  content: string
  theme?: 'light' | 'dark'
}

const markdownComponents: Record<string, ComponentType<any> | string> = {
  code({ node, className, children, ...props }: { node?: Element; className?: string; children?: React.ReactNode; [key: string]: any }) {
    const match = /language-(\w+)/.exec(className || '')
    if (match && match[1] === 'mermaid') {
      return <MermaidDiagram chart={String(children).replace(/\n$/, '')} />
    }
    return match ? (
      <pre className="bg-muted/50 p-4 rounded-lg overflow-x-auto">
        <code className="text-sm" {...props}>
          {children}
        </code>
      </pre>
    ) : (
      <code className="bg-muted/50 px-2 py-1 rounded text-sm" {...props}>
        {children}
      </code>
    )
  },
  table({ children }: { children?: React.ReactNode }) {
    return (
      <div className="overflow-x-auto">
        <table className="border border-border/50">
          {children}
        </table>
      </div>
    )
  },
  th({ children }: { children?: React.ReactNode }) {
    return (
      <th className="border-b border-border/50 px-4 py-2 text-left bg-muted/50 font-semibold">
        {children}
      </th>
    )
  },
  td({ children }: { children?: React.ReactNode }) {
    return (
      <td className="border-b border-border/50 px-4 py-2">
        {children}
      </td>
    )
  },
  h1({ children }: { children?: React.ReactNode }) {
    return (
      <h1 className="text-4xl font-bold text-foreground mb-4 bg-gradient-to-r from-foreground via-foreground to-foreground/70 dark:from-white dark:via-blue-100 dark:to-blue-300 bg-clip-text text-transparent">
        {children}
      </h1>
    )
  },
  h2({ children }: { children?: React.ReactNode }) {
    return (
      <h2 className="text-3xl font-bold text-foreground mb-3 mt-8">
        {children}
      </h2>
    )
  },
  h3({ children }: { children?: React.ReactNode }) {
    return (
      <h3 className="text-2xl font-semibold text-foreground mb-2 mt-6">
        {children}
      </h3>
    )
  },
  h4({ children }: { children?: React.ReactNode }) {
    return (
      <h4 className="text-xl font-medium text-foreground mb-2 mt-4">
        {children}
      </h4>
    )
  },
  p({ children }: { children?: React.ReactNode }) {
    return (
      <div className="text-foreground/80 leading-relaxed mb-4">
        {children}
      </div>
    )
  },
  ul({ children }: { children?: React.ReactNode }) {
    return (
      <ul className="list-disc list-outside pl-5 text-foreground/80 mb-4 space-y-1">
        {children}
      </ul>
    )
  },
  ol({ children }: { children?: React.ReactNode }) {
    return (
      <ol className="list-decimal list-outside pl-5 text-foreground/80 mb-4 space-y-1">
        {children}
      </ol>
    )
  },
  li({ children }: { children?: React.ReactNode }) {
    return (
      <li className="text-foreground/80">
        {children}
      </li>
    )
  },
  blockquote({ children }: { children?: React.ReactNode }) {
    return (
      <blockquote className="border-l-4 border-primary/50 pl-4 py-2 bg-muted/30 rounded-r-lg my-4 italic">
        {children}
      </blockquote>
    )
  },
  a({ href, children }: { href?: string; children?: React.ReactNode }) {
    return (
      <a
        href={href}
        className="text-primary hover:text-primary/80 underline underline-offset-4"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  },
  "contact-demo": ContactDemo,
  "todo-demo": ToDoDemo,
  "shopping-cart-demo": ShoppingCartDemo,
  "gym-demo": GymDemo,
  "ecommerce-demo": EcommerceDemo,
  "expense-tracker-demo": ExpenseTrackerDemo,
  "geo-map": GeoMap,
}

function stripReactProps() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      if (node.properties) {
        delete node.properties.ref
        delete node.properties.key
      }
    })
  }
}

function escapeHtmlEntities(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function escapeRawHtmlString(raw: string): string {
  const fenced: string[] = []
  let s = raw.replace(/([ \t]*(`{3,})([a-zA-Z0-9_-]*)[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*\2[ \t]*)/g, (m) => {
    const idx = fenced.push(m) - 1
    return `QQFENCEQQ${idx}QQENDQQ`
  })
  s = s.replace(/(`[^`\n]*`)/g, (m) => `<code>${escapeHtmlEntities(m.slice(1, -1))}</code>`)
  s = s.replace(/<([^>]+)>/g, (m, inner) => {
    const tagName = inner.split(/\s+/)[0].replace(/^\//, '').toLowerCase()
    if (HTML5_TAGS.has(tagName) || CUSTOM_COMPONENT_TAGS.has(tagName)) return m
    return `&lt;${inner}&gt;`
  })
  return s.replace(/QQFENCEQQ(\d+)QQENDQQ/g, (_, i) => {
    const m = fenced[+i]
    const mm = /^[ \t]*`{3,}([a-zA-Z0-9_-]*)[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*`{3,}[ \t]*$/.exec(m)
    const code = escapeHtmlEntities(mm![2])
    return mm![1] ? `<code class="language-${mm![1]}">${code}</code>` : `<code>${code}</code>`
  })
}

function escapeRawHtml() {
  return (tree: Root) => {
    visit(tree, 'raw', (node: { value: string }) => {
      node.value = escapeRawHtmlString(node.value)
    })
  }
}

const HTML5_TAGS = new Set([
  'a','abbr','address','area','article','aside','audio','b','base','bdi','bdo',
  'blockquote','body','br','button','canvas','caption','cite','code','col',
  'colgroup','data','datalist','dd','del','details','dfn','dialog','div','dl',
  'dt','em','embed','fieldset','figcaption','figure','footer','form','h1','h2',
  'h3','h4','h5','h6','head','header','hgroup','hr','html','i','iframe','img',
  'input','ins','kbd','label','legend','li','link','main','map','mark','menu',
  'meta','meter','nav','noscript','object','ol','optgroup','option','output','p',
  'picture','pre','progress','q','rp','rt','ruby','s','samp','script','section',
  'select','slot','small','source','span','strong','style','sub','summary','sup',
  'table','tbody','td','template','textarea','tfoot','th','thead','time','title',
  'tr','track','u','ul','var','video','wbr',
])

const CUSTOM_COMPONENT_TAGS = new Set(
  Object.keys(markdownComponents).filter(k => /^[a-z][a-z0-9-]*$/.test(k))
)

function escapeNonHtmlAngleBrackets(markdown: string): string {
  const ALLOWED_HTML_TAGS = new Set([...HTML5_TAGS, ...CUSTOM_COMPONENT_TAGS])
  const codeBlocks: string[] = []
  const noCodeBlocks = markdown.replace(/([ \t]*`{3,}[^\n`]*\r?\n[\s\S]*?\r?\n[ \t]*`{3,}[ \t]*)/g, (m) => {
    const idx = codeBlocks.push(m) - 1
    return `QQCODEBLOCKQQ${idx}QQENDQQ`
  })
  const inlines: string[] = []
  const noInline = noCodeBlocks.replace(/(`[^`\n]*`)/g, (m) => {
    const idx = inlines.push(m) - 1
    return `QQINLINEQQ${idx}QQENDQQ`
  })
  const escaped = noInline.replace(/<([^>]+)>/g, (match, inner) => {
    const tagName = inner.split(/\s+/)[0].replace(/^\//, '').toLowerCase()
    if (ALLOWED_HTML_TAGS.has(tagName)) return match
    return `&lt;${inner}&gt;`
  })
  const withInline = escaped.replace(/QQINLINEQQ(\d+)QQENDQQ/g, (_, i) =>
    inlines[+i]
  )
  return withInline.replace(/QQCODEBLOCKQQ(\d+)QQENDQQ/g, (_, i) =>
    codeBlocks[+i]
  )
}

export function MarkdownViewer({ content, theme = 'light' }: MarkdownViewerProps) {
  // Playground embeds post their full height (on load, on lab switches, on
  // resize) — grow the frame to fit so the note pane is the only scrollbar
  // instead of the frame scrolling internally at a fixed height.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as { type?: string; height?: number } | null
      if (data?.type !== 'playground-height' || typeof data.height !== 'number') return
      const height = `${Math.min(Math.max(data.height, 0), 20000)}px`
      document
        .querySelectorAll<HTMLIFrameElement>('iframe[src*="/playgrounds/"]')
        .forEach((frame) => { frame.style.height = height })
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="prose prose-lg dark:prose-invert max-w-none">
      <MarkdownHooks
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[escapeRawHtml, rehypeRaw, stripReactProps]}
        components={markdownComponents}
      >
        {escapeNonHtmlAngleBrackets(content)}
      </MarkdownHooks>
    </div>
  )
}