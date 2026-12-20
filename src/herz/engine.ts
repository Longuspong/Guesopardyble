import { rng, shuffle } from '../game/engine'
import type {
  HerzAction,
  HerzCard,
  HerzEntry,
  HerzPlayer,
  HerzSettings,
  HerzState,
  HerzValue,
  Judgment,
} from './types'

export const HERZ_COLORS = ['#ff7aa2', '#6ec6ff']
export const LENGTHS = [8, 12, 16]

export const DEFAULT_HERZ_SETTINGS: HerzSettings = {
  themes: ['glaube', 'bibel', 'ehe', 'erinnerungen', 'zukunft', 'gemeinde', 'lustig'],
  depth: 'mix',
  length: 12,
}

export function createHerz(mode: HerzState['mode'], settings: Partial<HerzSettings> = {}): HerzState {
  return {
    game: 'herz',
    mode,
    settings: { ...DEFAULT_HERZ_SETTINGS, ...settings },
    players: [],
    deck: [],
    index: 0,
    history: [],
    phase: { kind: 'lobby' },
    rev: 0,
  }
}

export function isChoice(c: HerzCard) {
  return !!c.options?.length
}

/** Groß-/Kleinschreibung, Satzzeichen und Leerzeichen ignorieren */
export function normText(v: HerzValue) {
  return String(v)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/** Automatische Bewertung: Auswahlkarten immer, Freitext nur bei exakt gleicher Antwort */
export function autoJudgment(card: HerzCard, own: HerzValue, guess: HerzValue): Judgment | null {
  if (isChoice(card)) return own === guess ? 2 : 0
  return normText(own) && normText(own) === normText(guess) ? 2 : null
}

export function partnerOf(s: HerzState, id: string): HerzPlayer | undefined {
  return s.players.find((p) => p.id !== id)
}

export function buildDeck(cards: HerzCard[], settings: HerzSettings, seed: number, recent: ReadonlySet<string>) {
  const pool = cards.filter(
    (c) => settings.themes.includes(c.theme) && (settings.depth === 'mix' || c.depth === settings.depth),
  )
  const rand = rng(seed)
  // frische Karten zuerst, dann bereits gespielte
  const fresh = shuffle(
    pool.filter((c) => !recent.has(c.id)),
    rand,
  )
  const old = shuffle(
    pool.filter((c) => recent.has(c.id)),
    rand,
  )
  let deck = [...fresh, ...old].slice(0, settings.length)
  // Themen bunt mischen: nicht zweimal dasselbe Thema hintereinander, wenn es sich vermeiden lässt
  deck = spread(deck)
  return deck.map((c) => c.id)
}

function spread(deck: HerzCard[]) {
  const out: HerzCard[] = []
  const rest = [...deck]
  while (rest.length) {
    const last = out[out.length - 1]
    const i = rest.findIndex((c) => c.theme !== last?.theme)
    out.push(rest.splice(i < 0 ? 0 : i, 1)[0])
  }
  return out
}

/** Punkte des Teams und maximal mögliche Punkte */
export function teamScore(s: HerzState) {
  let score = 0
  let max = 0
  for (const h of s.history) {
    for (const v of Object.values(h.judgments)) {
      score += v
      max += 2
    }
  }
  return { score, max, percent: max ? Math.round((score / max) * 100) : 0 }
}

export function currentCard(s: HerzState, cards: Map<string, HerzCard>) {
  return cards.get(s.deck[s.index])
}

export function reduceHerz(s: HerzState, a: HerzAction, cards: Map<string, HerzCard>): HerzState {
  const next = step(s, a, cards)
  return next === s ? s : { ...next, rev: s.rev + 1 }
}

function step(s: HerzState, a: HerzAction, cards: Map<string, HerzCard>): HerzState {
  const ph = s.phase
  switch (a.t) {
    case 'join': {
      const known = s.players.find((p) => p.id === a.id)
      if (known)
        return {
          ...s,
          players: s.players.map((p) => (p.id === a.id ? { ...p, connected: true, name: a.name.slice(0, 16) || p.name } : p)),
        }
      if (ph.kind !== 'lobby' || s.players.length >= 2) return s
      const color = HERZ_COLORS.find((c) => !s.players.some((p) => p.color === c)) ?? HERZ_COLORS[0]
      const name = a.name.trim().slice(0, 16) || `Partner ${s.players.length + 1}`
      return { ...s, players: [...s.players, { id: a.id, name, color, connected: true }] }
    }
    case 'kick':
      if (ph.kind !== 'lobby') return s
      return { ...s, players: s.players.filter((p) => p.id !== a.id) }
    case 'connected':
      return { ...s, players: s.players.map((p) => (p.id === a.id ? { ...p, connected: a.connected } : p)) }
    case 'settings': {
      if (ph.kind !== 'lobby') return s
      const settings = { ...s.settings, ...a.settings }
      if (!settings.themes.length) return s
      return { ...s, settings }
    }
    case 'start': {
      if (ph.kind !== 'lobby' || s.players.length !== 2) return s
      const deck = buildDeck([...cards.values()], s.settings, a.seed, new Set(a.recent ?? []))
      if (!deck.length) return s
      return { ...s, deck, index: 0, history: [], phase: { kind: 'play', answers: {} } }
    }
    case 'submit': {
      if (ph.kind !== 'play' || ph.answers[a.by] || !s.players.some((p) => p.id === a.by)) return s
      const card = currentCard(s, cards)!
      const ok = (v: HerzValue) =>
        isChoice(card) ? typeof v === 'number' && v >= 0 && v < card.options!.length : typeof v === 'string' && v.trim() !== ''
      if (!ok(a.own) || !ok(a.guess)) return s
      const clean = (v: HerzValue) => (typeof v === 'string' ? v.trim().slice(0, 120) : v)
      const answers = { ...ph.answers, [a.by]: { own: clean(a.own), guess: clean(a.guess) } }
      if (!s.players.every((p) => answers[p.id])) return { ...s, phase: { ...ph, answers } }
      return { ...s, phase: { kind: 'reveal', answers, judgments: autoJudgments(s, card, answers) } }
    }
    case 'judge': {
      // bewertet wird vom Spieler, dessen Antwort erraten wurde
      if (ph.kind !== 'reveal' || !s.players.some((p) => p.id === a.by)) return s
      if (![0, 1, 2].includes(a.value)) return s
      return { ...s, phase: { ...ph, judgments: { ...ph.judgments, [a.by]: a.value } } }
    }
    case 'next': {
      if (ph.kind !== 'reveal' || !s.players.every((p) => p.id in ph.judgments)) return s
      const history = [...s.history, { cardId: s.deck[s.index], answers: ph.answers, judgments: ph.judgments }]
      const index = s.index + 1
      if (index >= s.deck.length) return { ...s, history, index, phase: { kind: 'over' } }
      return { ...s, history, index, phase: { kind: 'play', answers: {} } }
    }
    case 'end':
      if (ph.kind === 'lobby') return s
      return { ...s, phase: { kind: 'over' } }
    case 'restart':
      return { ...s, deck: [], index: 0, history: [], phase: { kind: 'lobby' } }
  }
}

function autoJudgments(s: HerzState, card: HerzCard, answers: Record<string, HerzEntry>) {
  const out: Record<string, Judgment> = {}
  for (const p of s.players) {
    const partner = partnerOf(s, p.id)!
    const j = autoJudgment(card, answers[p.id].own, answers[partner.id].guess)
    if (j !== null) out[p.id] = j
  }
  return out
}

export function percentMessage(percent: number) {
  if (percent >= 90) return 'Ihr kennt euch in- und auswendig! 💞'
  if (percent >= 70) return 'Ihr kennt euch richtig gut!'
  if (percent >= 50) return 'Schon ganz schön viel – und noch einiges zu entdecken.'
  if (percent >= 30) return 'Da gibt es noch Spannendes übereinander zu erfahren.'
  return 'Perfekt für viele gute Gespräche!'
}
