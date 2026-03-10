import { useState } from 'react'
import Button from './Button'

export default function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 900)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="codeBlock">
      <div className="codeBlockTop">
        <span className="codeBlockTitle">Snippet</span>
        <Button variant="ghost" size="sm" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <pre className="codePre">
        <code>{code}</code>
      </pre>
    </div>
  )
}
