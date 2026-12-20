import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BANK, CATEGORY_IDS } from '../data'
import { ClientRoom, HostRoom } from '../net/room'
import { createGame, MAX_PLAYERS, nextDeadline, reduce, type Ctx } from './engine'
import type { Action, Format, GameState, Mode } from './types'

export const CTX: Ctx = { bank: BANK, catIds: CATEGORY_IDS }

// ---------- kleine Speicherhilfen ----------

export function playerId(): string {
  let id = localStorage.getItem('gp-player-id')
  if (!id) {
    id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36)
    localStorage.setItem('gp-player-id', id)
  }
  return id
}

export function savedName() {
  return localStorage.getItem('gp-name') ?? ''
}
export function saveName(n: string) {
  localStorage.setItem('gp-name', n)
}

const RECENT_KEY = 'gp-recent'
function recentQuestions(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
  } catch {
    return []
  }
}
function rememberQuestions(s: GameState) {
  const ids = [...s.board.map((c) => c.questionId), ...(s.final ? [s.final.questionId] : [])]
  const all = [...ids, ...recentQuestions().filter((id) => !ids.includes(id))].slice(0, 250)
  localStorage.setItem(RECENT_KEY, JSON.stringify(all))
}

export function startAction(): Action {
  return { t: 'start', seed: (Math.random() * 2 ** 31) | 0, recent: recentQuestions() }
}

interface Saved {
  state: GameState
  code?: string
  me?: string
  savedAt: number
}
const SAVE_KEY = 'gp-game'
export function loadSaved(): Saved | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(SAVE_KEY) ?? 'null') as Saved | null
    if (s && Date.now() - s.savedAt < 3 * 3600_000) return s
  } catch {
    /* kaputt → ignorieren */
  }
  return null
}
export function clearSaved() {
  sessionStorage.removeItem(SAVE_KEY)
}

// ---------- Spiel-Engine auf diesem Gerät (Solo, ein Handy, oder Host) ----------

export function useEngine(init: () => GameState, onChange?: (s: GameState) => void) {
  const [state, setState] = useState(init)
  const ref = useRef(state)
  const cb = useRef(onChange)
  useLayoutEffect(() => {
    cb.current = onChange
  })

  const dispatch = useCallback((a: Action) => {
    const prev = ref.current
    const next = reduce(prev, a, Date.now(), CTX)
    if (next === prev) return
    if (a.t === 'start') rememberQuestions(next)
    ref.current = next
    setState(next)
    cb.current?.(next)
  }, [])

  useEffect(() => {
    const d = nextDeadline(state)
    if (d == null) return
    const t = setTimeout(() => dispatch({ t: 'tick' }), Math.max(0, d - Date.now()))
    return () => clearTimeout(t)
  }, [state, dispatch])

  return { state, dispatch, ref }
}

export function useOfflineGame(mode: Exclude<Mode, 'online'>, format: Format, resume: GameState | null) {
  return useEngine(
    () => resume ?? createGame(mode, { format }),
    (s) => sessionStorage.setItem(SAVE_KEY, JSON.stringify({ state: s, savedAt: Date.now() } satisfies Saved)),
  )
}

export type NetStatus = 'connecting' | 'open' | 'lost' | 'error'

export function useHostGame(code: string, me: string | null, myName: string, format: Format, resume: GameState | null) {
  const roomRef = useRef<HostRoom<GameState, Action> | null>(null)
  const [status, setStatus] = useState<NetStatus>('connecting')
  const [error, setError] = useState<string | null>(null)

  const engine = useEngine(
    () => {
      if (resume) return resume
      let s = createGame('online', { hostIsBoard: !me, format })
      if (me) s = reduce(s, { t: 'join', id: me, name: myName }, Date.now(), CTX)
      return s
    },
    (s) => {
      roomRef.current?.broadcast(s)
      sessionStorage.setItem(SAVE_KEY, JSON.stringify({ state: s, code, me: me ?? undefined, savedAt: Date.now() }))
    },
  )
  const { dispatch, ref } = engine

  useEffect(() => {
    const room = new HostRoom<GameState, Action>(code, {
      onHello: (id, name) => {
        const s = ref.current
        const known = s.players.some((p) => p.id === id)
        if (!known && s.phase.kind !== 'lobby') return 'Das Spiel läuft bereits.'
        if (!known && s.settings.format === 'duel' && s.players.length >= 2) return 'Das Duell ist schon voll (2 Spieler).'
        if (!known && s.players.length >= MAX_PLAYERS) return 'Der Raum ist voll (max. 6 Spieler).'
        dispatch({ t: 'join', id, name })
        // auch wenn sich nichts geändert hat: Neuankömmling braucht den Stand
        setTimeout(() => room.broadcast(ref.current), 50)
        return null
      },
      onAction: (id, a) => {
        // Spieler dürfen nur in eigenem Namen handeln
        if ('by' in a && a.by !== id) return
        if (['join', 'leave', 'kick', 'connected', 'settings', 'start', 'restart', 'end'].includes(a.t)) return
        dispatch(a)
      },
      onDisconnect: (id) => dispatch({ t: 'connected', id, connected: false }),
      onStatus: (st, detail) => {
        setStatus(st)
        setError(st === 'error' ? (detail ?? 'Verbindungsfehler') : null)
      },
    })
    roomRef.current = room
    return () => room.close()
  }, [code, dispatch, ref])

  return { ...engine, status, error }
}

/** Mitspieler-Seite eines Raums – für alle Spiele gleich, der Stand kommt vom Host */
export function useClientGame<S = GameState, A = Action>(code: string, me: string, name: string) {
  const [state, setState] = useState<S | null>(null)
  const [offset, setOffset] = useState(0)
  const [status, setStatus] = useState<NetStatus>('connecting')
  const [error, setError] = useState<string | null>(null)
  const roomRef = useRef<ClientRoom<S, A> | null>(null)

  useEffect(() => {
    const room = new ClientRoom<S, A>(code, me, name, {
      onState: (s, hostNow) => {
        setOffset(hostNow - Date.now())
        setState(s)
      },
      onReject: (r) => {
        setStatus('error')
        setError(r)
      },
      onStatus: (st, detail) => {
        setStatus(st)
        if (st === 'error') setError(detail ?? 'Verbindungsfehler')
      },
    })
    roomRef.current = room
    return () => room.close()
  }, [code, me, name])

  const send = useCallback((a: A) => roomRef.current?.send(a), [])
  return { state, offset, status, error, send }
}

/** aktuelle Zeit auf der Uhr des Hosts, regelmäßig aktualisiert (für Countdown-Anzeigen) */
export function useNow(offset = 0, active = true) {
  const [now, setNow] = useState(() => Date.now() + offset)
  useEffect(() => {
    if (!active) return
    let raf = 0
    const loop = () => {
      setNow(Date.now() + offset)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [offset, active])
  return now
}
