import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { HostRoom } from '../net/room'
import type { NetStatus } from '../game/hooks'
import { HERZ_BY_ID } from './cards'
import { createHerz, reduceHerz } from './engine'
import type { HerzAction, HerzState } from './types'

const RECENT_KEY = 'gp-herz-recent'
const SAVE_KEY = 'gp-herz'
const NAMES_KEY = 'gp-herz-names'

function recentCards(): string[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]')
  } catch {
    return []
  }
}
function rememberCards(s: HerzState) {
  const all = [...s.deck, ...recentCards().filter((id) => !s.deck.includes(id))].slice(0, 100)
  localStorage.setItem(RECENT_KEY, JSON.stringify(all))
}

export function herzStart(): HerzAction {
  return { t: 'start', seed: (Math.random() * 2 ** 31) | 0, recent: recentCards() }
}

export function savedNames(): [string, string] {
  try {
    const n = JSON.parse(localStorage.getItem(NAMES_KEY) ?? '[]')
    return [n[0] ?? '', n[1] ?? '']
  } catch {
    return ['', '']
  }
}
export function saveNames(n: [string, string]) {
  localStorage.setItem(NAMES_KEY, JSON.stringify(n))
}

export interface HerzSaved {
  state: HerzState
  code?: string
  me?: string
  savedAt: number
}
export function loadHerz(): HerzSaved | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(SAVE_KEY) ?? 'null') as HerzSaved | null
    if (s?.state?.game === 'herz' && Date.now() - s.savedAt < 6 * 3600_000) return s
  } catch {
    /* kaputt → ignorieren */
  }
  return null
}
export function clearHerz() {
  sessionStorage.removeItem(SAVE_KEY)
}

function useHerzEngine(init: () => HerzState, onChange?: (s: HerzState) => void) {
  const [state, setState] = useState(init)
  const ref = useRef(state)
  const cb = useRef(onChange)
  useLayoutEffect(() => {
    cb.current = onChange
  })
  const dispatch = useCallback((a: HerzAction) => {
    const prev = ref.current
    const next = reduceHerz(prev, a, HERZ_BY_ID)
    if (next === prev) return
    if (a.t === 'start') rememberCards(next)
    ref.current = next
    setState(next)
    cb.current?.(next)
  }, [])
  return { state, dispatch, ref }
}

export const LOCAL_IDS = ['herz-a', 'herz-b']

export function useHerzOffline(resume: HerzState | null) {
  return useHerzEngine(
    () => {
      if (resume) return resume
      const names = savedNames()
      let s = createHerz('local')
      LOCAL_IDS.forEach((id, i) => (s = reduceHerz(s, { t: 'join', id, name: names[i] }, HERZ_BY_ID)))
      return s
    },
    (s) => sessionStorage.setItem(SAVE_KEY, JSON.stringify({ state: s, savedAt: Date.now() } satisfies HerzSaved)),
  )
}

export function useHerzHost(code: string, me: string, myName: string, resume: HerzState | null) {
  const roomRef = useRef<HostRoom<HerzState, HerzAction> | null>(null)
  const [status, setStatus] = useState<NetStatus>('connecting')
  const [error, setError] = useState<string | null>(null)

  const engine = useHerzEngine(
    () => resume ?? reduceHerz(createHerz('online'), { t: 'join', id: me, name: myName }, HERZ_BY_ID),
    (s) => {
      roomRef.current?.broadcast(s)
      sessionStorage.setItem(SAVE_KEY, JSON.stringify({ state: s, code, me, savedAt: Date.now() } satisfies HerzSaved))
    },
  )
  const { dispatch, ref } = engine

  useEffect(() => {
    const room = new HostRoom<HerzState, HerzAction>(code, {
      onHello: (id, name) => {
        const s = ref.current
        const known = s.players.some((p) => p.id === id)
        if (!known && s.phase.kind !== 'lobby') return 'Das Spiel läuft bereits.'
        if (!known && s.players.length >= 2) return 'Hier spielen schon zwei – Herzensfragen ist für Paare.'
        dispatch({ t: 'join', id, name })
        setTimeout(() => room.broadcast(ref.current), 50)
        return null
      },
      onAction: (id, a) => {
        if ('by' in a && a.by !== id) return
        if (['join', 'kick', 'connected', 'settings', 'start', 'restart', 'end'].includes(a.t)) return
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
