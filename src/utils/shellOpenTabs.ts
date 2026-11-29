export type OpenTab = { path: string; label: string }

export const OPEN_TABS_STORAGE_KEY = 'austul-open-tabs'

export function normalizeShellPath(path: string) {
  if (!path) return '/'
  const cleaned = path.split('?')[0].split('#')[0]
  if (cleaned.length > 1 && cleaned.endsWith('/')) return cleaned.slice(0, -1)
  return cleaned || '/'
}

export function tabsScope(path: string) {
  if (path.startsWith('/office')) return 'office'
  if (path.startsWith('/branch')) return 'branch'
  return 'admin'
}

export function isShellPath(path: string) {
  return (
    path.startsWith('/admin') || path.startsWith('/office') || path.startsWith('/branch')
  )
}

export function loadOpenTabs(scope: string): OpenTab[] {
  try {
    const raw = sessionStorage.getItem(`${OPEN_TABS_STORAGE_KEY}:${scope}`)
    if (!raw) return []
    const parsed = JSON.parse(raw) as OpenTab[]
    if (!Array.isArray(parsed)) return []
    return parsed
      .filter((t) => t && typeof t.path === 'string' && typeof t.label === 'string')
      .map((t) => ({ path: normalizeShellPath(t.path), label: t.label }))
  } catch {
    return []
  }
}