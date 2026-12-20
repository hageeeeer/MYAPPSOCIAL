type FieldIconKind = 'user' | 'key' | 'calendar' | 'gender'

export default function FieldIcon({ kind }: { kind: FieldIconKind }) {
  if (kind === 'calendar') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 10h17"/></svg>
  }

  if (kind === 'gender') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="15" r="5"/><path d="m13 11 6-6m-5 0h5v5M9 20v-3m-3 0h6"/></svg>
  }

  if (kind === 'user') {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5.5 20v-1.2a6.5 6.5 0 0 1 13 0V20z"/></svg>
  }

  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="m11 12 8-8 2 2-2 2 1.5 1.5-2.5 2.5-1.5-1.5-2 2"/></svg>
}
