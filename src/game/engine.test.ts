import { describe, expect, it } from 'vitest'
import { BANK, CATEGORY_IDS, QUESTIONS } from '../data'
import { buildBoard, createGame, DEFAULT_SETTINGS, reduce, TIMING, type Ctx } from './engine'
import type { Action, GameState, Mode } from './types'

const ctx: Ctx = { bank: BANK, catIds: CATEGORY_IDS }
let t = 1_000_000

function run(s: GameState, ...actions: Action[]) {
  for (const a of actions) s = reduce(s, a, t, ctx)
  return s
}

function setup(mode: Mode, names: string[], settings = {}) {
  let s = createGame(mode, settings)
  names.forEach((n, i) => (s = run(s, { t: 'join', id: `p${i + 1}`, name: n })))
  return run(s, { t: 'start', seed: 42 })
}

const q = (s: GameState) => (s.phase.kind === 'question' ? s.phase : null)

describe('Fragenkatalog', () => {
  it('hat für jede Kategorie und Stufe genug Fragen', () => {
    for (const cat of CATEGORY_IDS)
      for (let l = 1; l <= 5; l++) expect(QUESTIONS.filter((x) => x.cat === cat && x.level === l).length).toBeGreaterThanOrEqual(5)
  })
})

describe('buildBoard', () => {
  it('baut 6×5 Felder ohne doppelte Fragen und mit Finalfrage', () => {
    const { board, cats, final } = buildBoard(QUESTIONS, DEFAULT_SETTINGS, CATEGORY_IDS, 7)
    expect(cats).toHaveLength(6)
    expect(board).toHaveLength(30)
    expect(new Set(board.map((c) => c.questionId)).size).toBe(30)
    expect(board.filter((c) => c.daily)).toHaveLength(1)
    expect(final).not.toBeNull()
    expect(board.map((c) => c.questionId)).not.toContain(final!.questionId)
    for (const c of board) {
      const qq = BANK.get(c.questionId)!
      expect(qq.cat).toBe(c.cat)
      expect(qq.level * 100).toBe(c.value)
      expect(c.options[c.correct]).toBe(qq.a)
    }
  })

  it('nimmt gewählte Kategorien und meidet kürzlich gespielte Fragen', () => {
    const settings = { ...DEFAULT_SETTINGS, categories: ['zahlen', 'tiere'] as const }
    const recent = new Set(QUESTIONS.filter((x) => x.cat === 'zahlen' && x.level === 1).slice(0, 4).map((x) => x.id))
    const { board, cats } = buildBoard(QUESTIONS, { ...settings, categories: [...settings.categories] }, CATEGORY_IDS, 3, recent)
    expect(cats).toEqual(['zahlen', 'tiere'])
    const z100 = board.find((c) => c.id === 'zahlen-100')!
    expect(recent.has(z100.questionId)).toBe(false)
  })
})

describe('Solo', () => {
  it('richtige Antwort gibt Punkte, falsche zieht ab', () => {
    let s = setup('solo', ['Anna'])
    const c = s.board.find((x) => !x.daily && x.value === 200)!
    s = run(s, { t: 'pick', by: 'p1', cellId: c.id })
    expect(q(s)?.answering).toBe('p1')
    s = run(s, { t: 'answer', by: 'p1', choice: c.correct })
    expect(s.players[0].score).toBe(200)
    expect(s.phase.kind).toBe('reveal')
    s = run(s, { t: 'continue' })
    const c2 = s.board.find((x) => !x.daily && !x.used && x.value === 300)!
    s = run(s, { t: 'pick', by: 'p1', cellId: c2.id }, { t: 'answer', by: 'p1', choice: (c2.correct + 1) % 4 })
    expect(s.players[0].score).toBe(-100)
  })

  it('ohne Minuspunkte bleibt der Stand bei falscher Antwort', () => {
    let s = setup('solo', ['Anna'], { negative: false })
    const c = s.board.find((x) => !x.daily)!
    s = run(s, { t: 'pick', by: 'p1', cellId: c.id }, { t: 'answer', by: 'p1', choice: (c.correct + 1) % 4 })
    expect(s.players[0].score).toBe(0)
  })

  it('Zeitablauf zählt als falsch', () => {
    let s = setup('solo', ['Anna'])
    const c = s.board.find((x) => !x.daily && x.value === 100)!
    s = run(s, { t: 'pick', by: 'p1', cellId: c.id })
    t += TIMING.directAnswer + 10
    s = run(s, { t: 'tick' })
    expect(s.phase.kind).toBe('reveal')
    expect(s.players[0].score).toBe(-100)
  })

  it('Doppelt oder nichts: Einsatz wird begrenzt und gewertet', () => {
    let s = setup('solo', ['Anna'])
    const dd = s.board.find((x) => x.daily)!
    s = run(s, { t: 'pick', by: 'p1', cellId: dd.id })
    expect(s.phase.kind).toBe('wager')
    s = run(s, { t: 'wager', by: 'p1', amount: 99999 })
    expect(q(s)?.wager).toBe(500) // max(Punkte, 500)
    s = run(s, { t: 'answer', by: 'p1', choice: dd.correct })
    expect(s.players[0].score).toBe(500)
  })
})

describe('Ein Handy für alle', () => {
  it('wechselt nach jeder Frage den Spieler', () => {
    let s = setup('local', ['A', 'B', 'C'])
    const first = s.chooser!
    const c = s.board.find((x) => !x.daily)!
    s = run(s, { t: 'pick', by: first, cellId: c.id }, { t: 'answer', by: first, choice: c.correct }, { t: 'continue' })
    const order = s.players.map((p) => p.id)
    expect(s.chooser).toBe(order[(order.indexOf(first) + 1) % 3])
  })
})

describe('Online mit Buzzer', () => {
  function openQuestion() {
    let s = setup('online', ['A', 'B', 'C'])
    const c = s.board.find((x) => !x.daily)!
    s = run(s, { t: 'pick', by: s.chooser!, cellId: c.id })
    return { s, c }
  }

  it('Buzzern erst nach der Lesezeit, der Erste gewinnt', () => {
    let { s } = openQuestion()
    s = run(s, { t: 'buzz', by: 'p2' })
    expect(q(s)?.answering).toBeNull()
    t = q(s)!.buzzOpenAt + 1
    s = run(s, { t: 'buzz', by: 'p2' }, { t: 'buzz', by: 'p3' })
    expect(q(s)?.answering).toBe('p2')
  })

  it('falsche Antwort sperrt den Spieler, andere dürfen nochmal', () => {
    let { s, c } = openQuestion()
    t = q(s)!.buzzOpenAt + 1
    s = run(s, { t: 'buzz', by: 'p2' }, { t: 'answer', by: 'p2', choice: (c.correct + 1) % 4 })
    expect(q(s)?.lockedOut).toEqual(['p2'])
    expect(s.players.find((p) => p.id === 'p2')!.score).toBe(-c.value)
    s = run(s, { t: 'buzz', by: 'p2' })
    expect(q(s)?.answering).toBeNull()
    s = run(s, { t: 'buzz', by: 'p3' }, { t: 'answer', by: 'p3', choice: c.correct })
    expect(s.phase.kind).toBe('reveal')
    expect(s.chooser).toBe('p3')
    expect(s.players.find((p) => p.id === 'p3')!.score).toBe(c.value)
  })

  it('wenn alle falsch liegen, wird aufgelöst', () => {
    let { s, c } = openQuestion()
    const wrong = (c.correct + 1) % 4
    t = q(s)!.buzzOpenAt + 1
    for (const id of ['p1', 'p2', 'p3']) s = run(s, { t: 'buzz', by: id }, { t: 'answer', by: id, choice: wrong })
    expect(s.phase.kind).toBe('reveal')
  })

  it('niemand buzzert → nach Ablauf auflösen, Reveal geht automatisch weiter', () => {
    let { s } = openQuestion()
    t = q(s)!.deadline + 5
    s = run(s, { t: 'tick' })
    expect(s.phase.kind).toBe('reveal')
    t += TIMING.reveal + 5
    s = run(s, { t: 'tick' })
    expect(s.phase.kind).toBe('board')
  })

  it('getrennte Spieler blockieren das Finale nicht', () => {
    let s = setup('online', ['A', 'B'], { dailyDoubles: 0 })
    s = { ...s, board: s.board.map((c) => ({ ...c, used: true })), phase: { kind: 'reveal', cellId: s.board[0].id, log: [], until: 0 } }
    s = run(s, { t: 'continue' })
    expect(s.phase.kind).toBe('finalIntro')
    s = run(s, { t: 'continue' }, { t: 'connected', id: 'p2', connected: false })
    expect(s.phase.kind).toBe('finalWager')
    s = run(s, { t: 'finalWager', by: 'p1', amount: 0 })
    expect(s.phase.kind).toBe('finalQuestion')
    s = run(s, { t: 'finalAnswer', by: 'p1', choice: s.final!.correct })
    expect(s.phase.kind).toBe('finalReveal')
  })
})

describe('Finale', () => {
  it('wertet Einsätze für alle aus', () => {
    let s = setup('local', ['A', 'B'])
    s = { ...s, players: s.players.map((p, i) => ({ ...p, score: i === 0 ? 1000 : 300 })) }
    s = { ...s, board: s.board.map((c) => ({ ...c, used: true })), phase: { kind: 'reveal', cellId: s.board[0].id, log: [], until: 0 } }
    s = run(s, { t: 'continue' }, { t: 'continue' })
    s = run(s, { t: 'finalWager', by: 'p1', amount: 600 }, { t: 'finalWager', by: 'p2', amount: 9999 })
    expect(s.phase.kind).toBe('finalQuestion')
    const ok = s.final!.correct
    s = run(s, { t: 'finalAnswer', by: 'p1', choice: (ok + 1) % 4 }, { t: 'finalAnswer', by: 'p2', choice: ok })
    expect(s.phase.kind).toBe('finalReveal')
    expect(s.players.map((p) => p.score)).toEqual([400, 600])
    s = run(s, { t: 'continue' })
    expect(s.phase.kind).toBe('gameOver')
    s = run(s, { t: 'restart' })
    expect(s.phase.kind).toBe('lobby')
    expect(s.players.every((p) => p.score === 0)).toBe(true)
  })
})

describe('Lobby', () => {
  it('maximal 6 Spieler, Solo nur 1', () => {
    let s = createGame('online')
    for (let i = 0; i < 8; i++) s = run(s, { t: 'join', id: `x${i}`, name: `N${i}` })
    expect(s.players).toHaveLength(6)
    let solo = createGame('solo')
    solo = run(solo, { t: 'join', id: 'a', name: 'A' }, { t: 'join', id: 'b', name: 'B' })
    expect(solo.players).toHaveLength(1)
  })

  it('Wiederverbinden während des Spiels behält die Punkte', () => {
    let s = setup('online', ['A', 'B'])
    s = { ...s, players: s.players.map((p) => ({ ...p, score: 300 })) }
    s = run(s, { t: 'connected', id: 'p2', connected: false }, { t: 'join', id: 'p2', name: 'B' })
    expect(s.players.find((p) => p.id === 'p2')).toMatchObject({ connected: true, score: 300 })
    s = run(s, { t: 'join', id: 'neu', name: 'Zu spät' })
    expect(s.players).toHaveLength(2)
  })
})
