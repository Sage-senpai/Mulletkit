'use client'

import { useState } from 'react'
import { Copy, Check } from 'lucide-react'

interface CodePanelProps {
  code: string
  title?: string
}

export function CodePanel({ code, title = 'SDK Code' }: CodePanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2">
        <span className="text-xs font-medium text-[var(--muted-foreground)]">{title}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs text-[var(--muted-foreground)] hover:bg-[var(--muted)] transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-mk-emerald-500" />
              <span className="text-mk-emerald-500">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-sm leading-relaxed">
        <code className="font-mono text-[var(--foreground)]">{code}</code>
      </pre>
    </div>
  )
}
