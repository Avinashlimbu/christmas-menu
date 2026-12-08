import { useEffect, useState } from 'react'

// Hearted dishes live in this phone's localStorage: a small key/value store inside the browser.
// Nothing is sent anywhere, so each guest only sees their own hearts.
const KEY = 'christmas-menu-2026:hearts'

function load(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return [] // storage blocked (e.g. some private modes) or bad data: start empty
  }
}

export function useHearts() {
  const [hearted, setHearted] = useState<Set<string>>(() => new Set(load()))

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify([...hearted]))
    } catch {
      // can't save: hearts still work until the page is closed
    }
  }, [hearted])

  const toggle = (id: string) =>
    setHearted((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return { hearted, toggle }
}
