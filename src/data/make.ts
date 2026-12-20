import type { CategoryId, Level, Question, Quote } from '../game/types'

export interface Row {
  /** Schwierigkeit 1–5 (= 100–500 Punkte) */
  l: Level
  q: string
  a: string
  w: [string, string, string]
  /** Bibelstelle */
  r: string
  /** Erklärung nach der Auflösung */
  n?: string
  /** Suchwort(e) für die Stellenprüfung */
  kw?: string
  /** Zitatprüfung */
  qt?: Quote
}

/** IDs bleiben stabil, solange neue Fragen nur hinten angehängt werden. */
export function make(cat: CategoryId, rows: Row[]): Question[] {
  return rows.map((r, i) => ({
    id: `${cat}-${i + 1}`,
    cat,
    level: r.l,
    q: r.q,
    a: r.a,
    wrong: r.w,
    ref: r.r,
    note: r.n,
    kw: r.kw,
    quote: r.qt,
  }))
}

export const LUT = (b: number, c: number, v: number, v2?: number): Quote => ({ tr: 'LUT', b, c, v, v2 })
export const ELB = (b: number, c: number, v: number, v2?: number): Quote => ({ tr: 'ELB', b, c, v, v2 })
