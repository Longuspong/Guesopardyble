import { useState } from 'react'
import type { GameState, Player } from '../game/types'

export const LETTERS = ['A', 'B', 'C', 'D']

export function player(s: GameState, id: string | null | undefined): Player | undefined {
  return s.players.find((p) => p.id === id)
}

/** Darf dieses Gerät für Spieler `id` handeln? */
export function canActFor(p: { state: GameState; me: string | null }, id: string | null | undefined) {
  if (!id) return false
  return p.state.mode === 'online' ? p.me === id : true
}

export function useHandoff(id: string | undefined, multi: boolean) {
  const [ready, setReady] = useState<string | null>(null)
  return { needsHandoff: multi && !!id && ready !== id, confirm: () => setReady(id ?? null) }
}

