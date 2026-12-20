import { describe, expect, it } from 'vitest'
import { HERZ_BY_ID, HERZ_CARDS, THEMES } from './cards'
import { autoJudgment, buildDeck, createHerz, currentCard, DEFAULT_HERZ_SETTINGS, reduceHerz, teamScore } from './engine'
import type { HerzAction, HerzState } from './types'

const run = (s: HerzState, ...as: HerzAction[]) => as.reduce((st, a) => reduceHerz(st, a, HERZ_BY_ID), s)

function started(settings = {}) {
  let s = createHerz('local', settings)
  s = run(s, { t: 'join', id: 'a', name: 'Anna' }, { t: 'join', id: 'b', name: 'Ben' }, { t: 'start', seed: 7 })
  return s
}

/** beantwortet die aktuelle Karte so, dass beide Tipps stimmen (oder bewusst nicht) */
function answer(s: HerzState, hit: boolean) {
  const card = currentCard(s, HERZ_BY_ID)!
  const choice = !!card.options
  const own = choice ? 1 : 'Spaziergang am See'
  const wrong = choice ? 2 : 'Kino'
  return run(s, { t: 'submit', by: 'a', own, guess: own }, { t: 'submit', by: 'b', own, guess: hit ? own : wrong })
}

describe('Herzensfragen-Karten', () => {
  it('hat Karten in jedem Thema, beiden Tiefen und eindeutige IDs', () => {
    expect(new Set(HERZ_CARDS.map((c) => c.id)).size).toBe(HERZ_CARDS.length)
    for (const t of THEMES) expect(HERZ_CARDS.filter((c) => c.theme === t.id).length).toBeGreaterThanOrEqual(15)
    expect(HERZ_CARDS.some((c) => c.depth === 'tief')).toBe(true)
    for (const c of HERZ_CARDS.filter((c) => c.options)) expect(c.options).toHaveLength(4)
  })
})

describe('Herzensfragen-Engine', () => {
  it('lässt höchstens zwei Spieler zu und startet erst zu zweit', () => {
    let s = createHerz('online')
    s = run(s, { t: 'join', id: 'a', name: 'Anna' }, { t: 'start', seed: 1 })
    expect(s.phase.kind).toBe('lobby')
    s = run(s, { t: 'join', id: 'b', name: 'Ben' }, { t: 'join', id: 'c', name: 'Carl' })
    expect(s.players).toHaveLength(2)
    s = run(s, { t: 'start', seed: 1 })
    expect(s.phase.kind).toBe('play')
    expect(s.deck).toHaveLength(DEFAULT_HERZ_SETTINGS.length)
  })

  it('baut das Deck nach Themen und Tiefe, frische Karten zuerst', () => {
    const settings = { ...DEFAULT_HERZ_SETTINGS, themes: ['ehe' as const], depth: 'tief' as const, length: 5 }
    const deck = buildDeck(HERZ_CARDS, settings, 3, new Set())
    expect(deck).toHaveLength(5)
    for (const id of deck) expect(HERZ_BY_ID.get(id)).toMatchObject({ theme: 'ehe', depth: 'tief' })
    const recent = new Set(deck)
    const deck2 = buildDeck(HERZ_CARDS, settings, 3, recent)
    const freshCount = HERZ_CARDS.filter((c) => c.theme === 'ehe' && c.depth === 'tief').length - 5
    expect(deck2.slice(0, Math.min(5, freshCount)).every((id) => !recent.has(id))).toBe(true)
  })

  it('wartet auf beide Antworten und deckt dann auf', () => {
    let s = started()
    const card = currentCard(s, HERZ_BY_ID)!
    const v = card.options ? 0 : 'x'
    s = run(s, { t: 'submit', by: 'a', own: v, guess: v })
    expect(s.phase.kind).toBe('play')
    // doppelt abschicken zählt nicht
    const again = run(s, { t: 'submit', by: 'a', own: v, guess: v })
    expect(again).toBe(s)
    s = run(s, { t: 'submit', by: 'b', own: v, guess: v })
    expect(s.phase.kind).toBe('reveal')
  })

  it('bewertet Auswahlkarten automatisch, Freitext nur bei gleicher Antwort', () => {
    const choice = HERZ_CARDS.find((c) => c.options)!
    const free = HERZ_CARDS.find((c) => !c.options)!
    expect(autoJudgment(choice, 1, 1)).toBe(2)
    expect(autoJudgment(choice, 1, 2)).toBe(0)
    expect(autoJudgment(free, 'Pizza!', ' pizza ')).toBe(2)
    expect(autoJudgment(free, 'Pizza', 'Pasta')).toBeNull()
  })

  it('braucht alle Bewertungen für die nächste Karte und zählt als Team', () => {
    let s = started({ themes: ['lustig'], length: 8 })
    for (let i = 0; i < 8; i++) {
      s = answer(s, i % 2 === 0)
      const ph = s.phase
      if (ph.kind !== 'reveal') throw new Error('kein Aufdecken')
      const open = ['a', 'b'].filter((id) => !(id in ph.judgments))
      if (open.length) expect(run(s, { t: 'next' })).toBe(s)
      for (const id of open) s = run(s, { t: 'judge', by: id, value: i % 2 === 0 ? 2 : 1 })
      s = run(s, { t: 'next' })
    }
    expect(s.phase.kind).toBe('over')
    expect(s.history).toHaveLength(8)
    const { score, max, percent } = teamScore(s)
    expect(max).toBe(32)
    expect(score).toBeGreaterThan(0)
    expect(percent).toBe(Math.round((score / max) * 100))
  })

  it('setzt mit restart zurück in die Lobby', () => {
    let s = started()
    s = run(s, { t: 'end' })
    expect(s.phase.kind).toBe('over')
    s = run(s, { t: 'restart' })
    expect(s.phase.kind).toBe('lobby')
    expect(s.players).toHaveLength(2)
  })
})
