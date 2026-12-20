import type {
  Action,
  AnswerLog,
  DuelAnswer,
  Cell,
  CategoryId,
  GameState,
  Level,
  Mode,
  Player,
  Question,
  Settings,
} from './types'

export const VALUES = [100, 200, 300, 400, 500] as const
export const MAX_PLAYERS = 6
export const PLAYER_COLORS = ['#f6c344', '#4fc3f7', '#ef6f6c', '#7ed957', '#c58cf2', '#ff9f43']

export const TIMING = {
  /** Mindest-Lesezeit bevor der Buzzer frei ist (online) */
  readMin: 2000,
  readMax: 5000,
  readPerChar: 25,
  /** wie lange gebuzzert werden kann */
  buzzWindow: 15000,
  /** nach falscher Antwort: weitere Buzzer-Zeit für die anderen */
  rebuzzWindow: 8000,
  /** Antwortzeit nach dem Buzzern */
  answer: 12000,
  /** Antwortzeit ohne Buzzer (Solo / ein Handy / Doppelt-oder-nichts) */
  directAnswer: 30000,
  reveal: 6000,
  finalIntro: 3500,
  finalWager: 30000,
  finalQuestion: 40000,
  /** Duell: Zeit pro Frage */
  duelQuestion: 20000,
  /** Duell (online): Zeit für die Kategoriewahl, danach wird zufällig gewählt */
  duelPick: 30000,
  /** Duell (online): Puffer zum Lesen der Auflösung */
  duelResult: 15000,
}

export const DUEL_ROUNDS = 6
/** Fragen pro Duell-Runde: Schwierigkeitsstufen und Punkte */
export const DUEL_SLOTS: { levels: Level[]; value: number }[] = [
  { levels: [1, 2], value: 100 },
  { levels: [3], value: 200 },
  { levels: [4, 5], value: 300 },
]

export const DEFAULT_SETTINGS: Settings = {
  format: 'board',
  categories: 'random',
  catCount: 6,
  dailyDoubles: 1,
  finalRound: true,
  negative: true,
  hostIsBoard: false,
}

// ---------- Zufall (mit Seed, damit Tests reproduzierbar sind) ----------

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// ---------- Aufbau ----------

export function createGame(mode: Mode, settings: Partial<Settings> = {}): GameState {
  return {
    mode,
    settings: { ...DEFAULT_SETTINGS, ...settings },
    players: [],
    chooser: null,
    board: [],
    boardCats: [],
    final: null,
    duel: null,
    phase: { kind: 'lobby' },
    rev: 0,
  }
}

function options(q: Question, rand: () => number) {
  const opts = shuffle([q.a, ...q.wrong], rand)
  return { options: opts, correct: opts.indexOf(q.a) }
}

export function buildBoard(
  bank: Question[],
  settings: Settings,
  allCats: CategoryId[],
  seed: number,
  recent: ReadonlySet<string> = new Set(),
) {
  const rand = rng(seed)
  const available = allCats.filter((c) => VALUES.every((_, i) => bank.some((q) => q.cat === c && q.level === i + 1)))
  const cats =
    settings.categories === 'random'
      ? shuffle(available, rand).slice(0, Math.max(1, Math.min(settings.catCount, available.length)))
      : settings.categories.filter((c) => available.includes(c))

  const used = new Set<string>()
  const pickQuestion = (pool: Question[]) => {
    const fresh = pool.filter((q) => !recent.has(q.id) && !used.has(q.id))
    const list = fresh.length ? fresh : pool.filter((q) => !used.has(q.id))
    const q = list[Math.floor(rand() * list.length)]
    used.add(q.id)
    return q
  }

  const board: Cell[] = []
  for (const cat of cats) {
    VALUES.forEach((value, i) => {
      const level = (i + 1) as Level
      const q = pickQuestion(bank.filter((x) => x.cat === cat && x.level === level))
      board.push({ id: `${cat}-${value}`, cat, value, questionId: q.id, ...options(q, rand), used: false, daily: false })
    })
  }

  // Doppelt-oder-nichts-Felder bevorzugt in den schwereren Reihen
  const ddCandidates = shuffle(
    board.filter((c) => c.value >= 300),
    rand,
  )
  ddCandidates.slice(0, settings.dailyDoubles).forEach((c) => (c.daily = true))

  // Finalfrage: möglichst aus einer Kategorie, die nicht auf dem Brett liegt
  let finalPool = bank.filter((q) => q.level >= 4 && !cats.includes(q.cat) && !used.has(q.id))
  if (!finalPool.length) finalPool = bank.filter((q) => q.level >= 4 && !used.has(q.id))
  const fq = finalPool.length ? pickQuestion(finalPool) : null
  const final = fq ? { questionId: fq.id, ...options(fq, rand) } : null

  return { board, cats, final }
}

// ---------- Hilfen ----------

export function readTime(q: Question) {
  return Math.min(TIMING.readMax, Math.max(TIMING.readMin, q.q.length * TIMING.readPerChar))
}

export function maxWager(score: number) {
  return Math.max(score, VALUES[VALUES.length - 1])
}

export function connectedPlayers(s: GameState) {
  return s.players.filter((p) => p.connected)
}

function bump(s: GameState): GameState {
  return { ...s, rev: s.rev + 1 }
}

function addScore(players: Player[], id: string, delta: number) {
  return players.map((p) => (p.id === id ? { ...p, score: p.score + delta } : p))
}

function nextPlayer(s: GameState, id: string | null) {
  if (!s.players.length) return null
  const i = s.players.findIndex((p) => p.id === id)
  return s.players[(i + 1) % s.players.length].id
}

/** Solo & ein Handy: es wird direkt geantwortet, kein Buzzer */
function isDirect(s: GameState) {
  return s.mode !== 'online'
}

function afterCell(s: GameState, now: number, cellId: string, log: AnswerLog[]): GameState {
  const board = s.board.map((c) => (c.id === cellId ? { ...c, used: true } : c))
  const until = s.mode === 'online' ? now + TIMING.reveal : 0
  return { ...s, board, phase: { kind: 'reveal', cellId, log, until } }
}

function toNextRound(s: GameState, now: number): GameState {
  if (s.board.every((c) => c.used)) {
    if (s.settings.finalRound && s.final && s.players.length) {
      return { ...s, phase: { kind: 'finalIntro', until: now + TIMING.finalIntro } }
    }
    return { ...s, phase: { kind: 'gameOver' } }
  }
  return { ...s, phase: { kind: 'board' } }
}

// ---------- Reducer ----------

export interface Ctx {
  bank: Map<string, Question>
  catIds: CategoryId[]
}

export function reduce(s: GameState, a: Action, now: number, ctx: Ctx): GameState {
  const next = step(s, a, now, ctx)
  return next === s ? s : bump(next)
}

function step(s: GameState, a: Action, now: number, ctx: Ctx): GameState {
  const ph = s.phase

  switch (a.t) {
    case 'join': {
      const existing = s.players.find((p) => p.id === a.id)
      if (existing) {
        return { ...s, players: s.players.map((p) => (p.id === a.id ? { ...p, connected: true, name: a.name || p.name } : p)) }
      }
      if (ph.kind !== 'lobby' || s.players.length >= MAX_PLAYERS) return s
      if (s.mode === 'solo' && s.players.length >= 1) return s
      if (s.settings.format === 'duel' && s.players.length >= 2) return s
      const used = new Set(s.players.map((p) => p.color))
      const color = PLAYER_COLORS.find((c) => !used.has(c)) ?? PLAYER_COLORS[0]
      const name = a.name.trim().slice(0, 16) || `Spieler ${s.players.length + 1}`
      return { ...s, players: [...s.players, { id: a.id, name, score: 0, color, connected: true }] }
    }

    case 'leave':
    case 'kick': {
      if (ph.kind !== 'lobby') {
        // im laufenden Spiel nur als getrennt markieren, damit die Punkte erhalten bleiben
        return { ...s, players: s.players.map((p) => (p.id === a.id ? { ...p, connected: false } : p)) }
      }
      return { ...s, players: s.players.filter((p) => p.id !== a.id) }
    }

    case 'connected':
      return { ...s, players: s.players.map((p) => (p.id === a.id ? { ...p, connected: a.connected } : p)) }

    case 'settings':
      if (ph.kind !== 'lobby') return s
      return { ...s, settings: { ...s.settings, ...a.settings } }

    case 'start': {
      if (ph.kind !== 'lobby' || !s.players.length) return s
      if (s.settings.format === 'duel') {
        if (s.players.length !== 2) return s
        const picker = s.players[Math.floor(rng(a.seed ^ 0x9e3779b9)() * 2)].id
        return {
          ...s,
          board: [],
          boardCats: [],
          final: null,
          chooser: picker,
          duel: { rounds: [], seed: a.seed, recent: (a.recent ?? []).slice(0, 250) },
          phase: { kind: 'duelPick', picker, deadline: pickDeadline(s, now) },
        }
      }
      const { board, cats, final } = buildBoard([...ctx.bank.values()], s.settings, ctx.catIds, a.seed, new Set(a.recent ?? []))
      const chooser = s.players[Math.floor(rng(a.seed ^ 0x9e3779b9)() * s.players.length)].id
      return { ...s, board, boardCats: cats, final, chooser, phase: { kind: 'board' } }
    }

    case 'end':
      if (ph.kind === 'lobby') return s
      return { ...s, phase: { kind: 'gameOver' } }

    case 'restart':
      return {
        ...s,
        players: s.players.filter((p) => p.connected).map((p) => ({ ...p, score: 0 })),
        board: [],
        boardCats: [],
        final: null,
        duel: null,
        chooser: null,
        phase: { kind: 'lobby' },
      }

    case 'pick': {
      if (ph.kind !== 'board' || a.by !== s.chooser) return s
      const cell = s.board.find((c) => c.id === a.cellId)
      if (!cell || cell.used) return s
      if (cell.daily) return { ...s, phase: { kind: 'wager', cellId: cell.id, playerId: a.by } }
      const q = ctx.bank.get(cell.questionId)!
      if (isDirect(s)) {
        return {
          ...s,
          phase: {
            kind: 'question',
            cellId: cell.id,
            buzzOpenAt: now,
            deadline: now + TIMING.directAnswer,
            answering: a.by,
            lockedOut: [],
            log: [],
          },
        }
      }
      const open = now + readTime(q)
      return {
        ...s,
        phase: {
          kind: 'question',
          cellId: cell.id,
          buzzOpenAt: open,
          deadline: open + TIMING.buzzWindow,
          answering: null,
          lockedOut: [],
          log: [],
        },
      }
    }

    case 'wager': {
      if (ph.kind !== 'wager' || a.by !== ph.playerId) return s
      const p = s.players.find((x) => x.id === a.by)!
      const amount = clampInt(a.amount, 0, maxWager(p.score))
      return {
        ...s,
        phase: {
          kind: 'question',
          cellId: ph.cellId,
          buzzOpenAt: now,
          deadline: now + TIMING.directAnswer,
          answering: a.by,
          lockedOut: [],
          wager: amount,
          log: [],
        },
      }
    }

    case 'buzz': {
      if (ph.kind !== 'question' || ph.answering || ph.wager !== undefined) return s
      if (now < ph.buzzOpenAt || now > ph.deadline) return s
      if (ph.lockedOut.includes(a.by) || !s.players.some((p) => p.id === a.by && p.connected)) return s
      return { ...s, phase: { ...ph, answering: a.by, deadline: now + TIMING.answer } }
    }

    case 'answer': {
      if (ph.kind !== 'question' || ph.answering !== a.by) return s
      return resolveAnswer(s, ph, a.by, a.choice, now)
    }

    case 'continue': {
      if (ph.kind === 'reveal') {
        const s2 = s.mode === 'local' ? { ...s, chooser: nextPlayer(s, s.chooser) } : s
        return toNextRound(s2, now)
      }
      if (ph.kind === 'finalIntro') return startFinalWager(s, now)
      if (ph.kind === 'finalReveal') return { ...s, phase: { kind: 'gameOver' } }
      if (ph.kind === 'duelResult') {
        const next = ph.round + 1
        if (next >= s.duel!.rounds.length) return { ...s, phase: { kind: 'gameOver' } }
        return startDuelRound(s, next, now)
      }
      return s
    }

    case 'duelPick': {
      if (ph.kind !== 'duelPick' || a.by !== ph.picker || !s.duel) return s
      if (!duelCategories(s, ctx).includes(a.cat)) return s
      return duelPick(s, a.cat, a.by, now, ctx)
    }

    case 'duelAnswer': {
      if (ph.kind !== 'duelRound' || !s.duel) return s
      const mine = ph.answers[a.by]
      if (!mine || a.index !== mine.length || a.index >= DUEL_SLOTS.length) return s
      const q = s.duel.rounds[ph.round].questions[a.index]
      const choice = a.choice === null || a.choice < 0 || a.choice > 3 ? null : a.choice
      const answer = { choice, correct: choice === q.correct, ms: clampInt(a.ms, 0, TIMING.duelQuestion) }
      const answers = { ...ph.answers, [a.by]: [...mine, answer] }
      const s2: GameState = { ...s, phase: { ...ph, answers } }
      return duelRoundDone(s2, answers) ? finishDuelRound(s2, ph.round, answers, now) : s2
    }

    case 'finalWager': {
      if (ph.kind !== 'finalWager') return s
      const p = s.players.find((x) => x.id === a.by)
      if (!p || a.by in ph.wagers) return s
      const wagers = { ...ph.wagers, [a.by]: clampInt(a.amount, 0, Math.max(0, p.score)) }
      const s2 = { ...s, phase: { ...ph, wagers } }
      return allIn(s2, wagers) ? startFinalQuestion(s2, wagers, now) : s2
    }

    case 'finalAnswer': {
      if (ph.kind !== 'finalQuestion') return s
      if (!(a.by in ph.wagers) || a.by in ph.answers) return s
      const answers = { ...ph.answers, [a.by]: a.choice }
      const s2 = { ...s, phase: { ...ph, answers } }
      return allIn(s2, answers) ? resolveFinal(s2, ph.wagers, answers) : s2
    }

    case 'tick':
      return tick(s, now, ctx)
  }
}

function clampInt(n: number, lo: number, hi: number) {
  if (!Number.isFinite(n)) return lo
  return Math.min(hi, Math.max(lo, Math.round(n)))
}

type QuestionPhase = Extract<GameState['phase'], { kind: 'question' }>

function resolveAnswer(s: GameState, ph: QuestionPhase, by: string, choice: number | null, now: number): GameState {
  const cell = s.board.find((c) => c.id === ph.cellId)!
  const correct = choice === cell.correct
  const stake = ph.wager ?? cell.value
  const delta = correct ? stake : s.settings.negative || ph.wager !== undefined ? -stake : 0
  const log = [...ph.log, { playerId: by, choice, correct, delta }]
  let players = addScore(s.players, by, delta)
  let s2: GameState = { ...s, players }

  if (correct) {
    if (s.mode === 'online') s2 = { ...s2, chooser: by }
    return afterCell(s2, now, cell.id, log)
  }
  // Direktmodus oder Doppelt-oder-nichts: niemand sonst darf antworten
  if (isDirect(s) || ph.wager !== undefined) return afterCell(s2, now, cell.id, log)

  const lockedOut = [...ph.lockedOut, by]
  const remaining = connectedPlayers(s2).filter((p) => !lockedOut.includes(p.id))
  if (!remaining.length) return afterCell(s2, now, cell.id, log)
  players = s2.players
  return {
    ...s2,
    players,
    phase: { ...ph, answering: null, lockedOut, log, buzzOpenAt: now, deadline: now + TIMING.rebuzzWindow },
  }
}

/** Auf einem gemeinsamen Handy wird das Gerät herumgereicht – dort läuft im Finale keine Uhr. */
const NO_LIMIT = 24 * 3600_000

function startFinalWager(s: GameState, now: number): GameState {
  const deadline = now + (s.mode === 'online' ? TIMING.finalWager : NO_LIMIT)
  return { ...s, phase: { kind: 'finalWager', wagers: {}, deadline } }
}

function startFinalQuestion(s: GameState, wagers: Record<string, number>, now: number): GameState {
  const deadline = now + (s.mode === 'online' ? TIMING.finalQuestion : NO_LIMIT)
  return { ...s, phase: { kind: 'finalQuestion', wagers, answers: {}, deadline } }
}

/** Haben alle (verbundenen) Spieler etwas abgegeben? */
function allIn(s: GameState, rec: Record<string, number>) {
  return connectedPlayers(s).every((p) => p.id in rec)
}

function resolveFinal(s: GameState, wagers: Record<string, number>, answers: Record<string, number>): GameState {
  const correctIdx = s.final!.correct
  const log: AnswerLog[] = []
  let players = s.players
  for (const id of Object.keys(wagers)) {
    const choice = id in answers ? answers[id] : null
    const correct = choice === correctIdx
    const delta = correct ? wagers[id] : -wagers[id]
    players = addScore(players, id, delta)
    log.push({ playerId: id, choice, correct, delta })
  }
  return { ...s, players, phase: { kind: 'finalReveal', log } }
}

function tick(s: GameState, now: number, ctx: Ctx): GameState {
  const ph = s.phase
  switch (ph.kind) {
    case 'question':
      if (now <= ph.deadline) return s
      if (ph.answering) return resolveAnswer(s, ph, ph.answering, null, now)
      return afterCell(s, now, ph.cellId, ph.log)
    case 'reveal':
      if (ph.until && now >= ph.until) return step(s, { t: 'continue' }, now, ctx)
      return s
    case 'finalIntro':
      if (now >= ph.until) return startFinalWager(s, now)
      return s
    case 'finalWager':
      if (now <= ph.deadline) return s
      {
        const wagers = { ...ph.wagers }
        for (const p of connectedPlayers(s)) if (!(p.id in wagers)) wagers[p.id] = 0
        return startFinalQuestion(s, wagers, now)
      }
    case 'finalQuestion':
      if (now <= ph.deadline) return s
      return resolveFinal(s, ph.wagers, ph.answers)
    case 'duelPick': {
      if (now <= ph.deadline) return s
      const options = duelCategories(s, ctx)
      const cat = options[Math.floor(rng(s.duel!.seed + s.duel!.rounds.length * 31)() * options.length)]
      return duelPick(s, cat, ph.picker, now, ctx)
    }
    case 'duelRound': {
      if (now <= ph.deadline) return s
      const answers = { ...ph.answers }
      for (const id of Object.keys(answers)) {
        const list = [...answers[id]]
        while (list.length < DUEL_SLOTS.length) list.push({ choice: null, correct: false, ms: TIMING.duelQuestion })
        answers[id] = list
      }
      return finishDuelRound(s, ph.round, answers, now)
    }
    case 'duelResult':
      if (ph.until && now >= ph.until) return step(s, { t: 'continue' }, now, ctx)
      return s
    default:
      return s
  }
}

// ---------- Duell ----------

const isOnline = (s: GameState) => s.mode === 'online'

function pickDeadline(s: GameState, now: number) {
  return now + (isOnline(s) ? TIMING.duelPick : NO_LIMIT)
}

/** Kategorien, die im Duell noch gewählt werden können */
export function duelCategories(s: GameState, ctx: Ctx): CategoryId[] {
  const taken = new Set(s.duel?.rounds.map((r) => r.cat))
  const bank = [...ctx.bank.values()]
  return ctx.catIds.filter(
    (c) => !taken.has(c) && DUEL_SLOTS.every((slot) => bank.some((q) => q.cat === c && slot.levels.includes(q.level))),
  )
}

function duelPick(s: GameState, cat: CategoryId, by: string, now: number, ctx: Ctx): GameState {
  const duel = s.duel!
  const rand = rng(duel.seed + duel.rounds.length * 7919)
  const recent = new Set(duel.recent)
  const questions = DUEL_SLOTS.map((slot) => {
    const pool = [...ctx.bank.values()].filter((q) => q.cat === cat && slot.levels.includes(q.level))
    const fresh = pool.filter((q) => !recent.has(q.id))
    const list = fresh.length ? fresh : pool
    const q = list[Math.floor(rand() * list.length)]
    return { questionId: q.id, ...options(q, rand), value: slot.value }
  })
  const rounds = [...duel.rounds, { cat, by, questions }]
  const s2: GameState = { ...s, duel: { ...duel, rounds } }
  if (rounds.length >= DUEL_ROUNDS) return startDuelRound(s2, 0, now)
  const picker = nextPlayer(s, by)!
  return { ...s2, chooser: picker, phase: { kind: 'duelPick', picker, deadline: pickDeadline(s, now) } }
}

function startDuelRound(s: GameState, round: number, now: number): GameState {
  const answers: Record<string, DuelAnswer[]> = {}
  for (const p of s.players) answers[p.id] = []
  // online: Zeit für drei Fragen plus Puffer; auf einem Handy keine Gesamtzeit (es wird weitergereicht)
  const deadline = now + (isOnline(s) ? DUEL_SLOTS.length * TIMING.duelQuestion + 20000 : NO_LIMIT)
  return { ...s, phase: { kind: 'duelRound', round, answers, deadline } }
}

function duelRoundDone(s: GameState, answers: Record<string, DuelAnswer[]>) {
  // getrennte Spieler halten die Runde nicht auf (die Uhr füllt ihre Antworten später auf)
  return s.players.every((p) => answers[p.id]?.length === DUEL_SLOTS.length || !p.connected)
}

function finishDuelRound(s: GameState, round: number, answers: Record<string, DuelAnswer[]>, now: number): GameState {
  const duel = s.duel!
  const r = duel.rounds[round]
  const full: Record<string, DuelAnswer[]> = {}
  let players = s.players
  for (const p of s.players) {
    const list = [...(answers[p.id] ?? [])]
    while (list.length < DUEL_SLOTS.length) list.push({ choice: null, correct: false, ms: TIMING.duelQuestion })
    full[p.id] = list
    const gained = list.reduce((sum, x, i) => sum + (x.correct ? r.questions[i].value : 0), 0)
    players = addScore(players, p.id, gained)
  }
  const rounds = duel.rounds.map((x, i) => (i === round ? { ...x, answers: full } : x))
  const until = isOnline(s) ? now + TIMING.duelResult : 0
  return { ...s, players, duel: { ...duel, rounds }, phase: { kind: 'duelResult', round, answers: full, until } }
}

/** Gesamtzeit der richtigen Antworten – entscheidet bei Punktgleichstand */
export function duelTime(s: GameState, id: string) {
  return (s.duel?.rounds ?? []).reduce(
    (sum, r) => sum + (r.answers?.[id] ?? []).reduce((t, x) => t + (x.correct ? x.ms : 0), 0),
    0,
  )
}

/** Rangliste: Punkte, bei Gleichstand im Duell die schnellere Zeit */
export function ranking(s: GameState): Player[] {
  return [...s.players].sort((a, b) => b.score - a.score || (s.duel ? duelTime(s, a.id) - duelTime(s, b.id) : 0))
}

/** Gibt es in diesem Zustand einen Zeitpunkt, an dem tick() etwas ändert? */
export function nextDeadline(s: GameState): number | null {
  const ph = s.phase
  switch (ph.kind) {
    case 'question':
      return ph.deadline + 1
    case 'reveal':
      return ph.until || null
    case 'finalIntro':
      return ph.until
    case 'finalWager':
    case 'finalQuestion':
    case 'duelPick':
    case 'duelRound':
      return ph.deadline + 1
    case 'duelResult':
      return ph.until || null
    default:
      return null
  }
}
