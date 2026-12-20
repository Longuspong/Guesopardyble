import type { Quote } from '../game/types'

export type ThemeId = 'glaube' | 'bibel' | 'ehe' | 'erinnerungen' | 'zukunft' | 'gemeinde' | 'lustig'
export type Depth = 'locker' | 'tief'

export interface Theme {
  id: ThemeId
  name: string
  icon: string
}

export interface HerzCard {
  id: string
  theme: ThemeId
  depth: Depth
  /** Frage in Du-Form an die Person, die über sich selbst antwortet */
  q: string
  /** Auswahlkarte: 4 Möglichkeiten; ohne options ist es eine Freitext-Karte */
  options?: string[]
  /** Gesprächsimpuls nach dem Aufdecken */
  impulse?: string
  /** Bibelvers zum Weiterdenken (Luther 1912), wird per Skript geprüft */
  verse?: { ref: string; text: string; qt: Quote }
}

export interface HerzPlayer {
  id: string
  name: string
  color: string
  connected: boolean
}

export interface HerzSettings {
  themes: ThemeId[]
  depth: Depth | 'mix'
  /** Anzahl Karten */
  length: number
}

/** Antwort: Text bei Freitext-Karten, Index bei Auswahlkarten */
export type HerzValue = string | number

export interface HerzEntry {
  /** eigene Antwort */
  own: HerzValue
  /** Tipp, was der Partner antwortet */
  guess: HerzValue
}

/** 2 = Volltreffer, 1 = fast, 0 = daneben */
export type Judgment = 0 | 1 | 2

export interface HerzRecord {
  cardId: string
  answers: Record<string, HerzEntry>
  /** Schlüssel: Spieler, dessen Antwort erraten wurde (er bewertet den Tipp) */
  judgments: Record<string, Judgment>
}

export type HerzPhase =
  | { kind: 'lobby' }
  | { kind: 'play'; answers: Record<string, HerzEntry> }
  | { kind: 'reveal'; answers: Record<string, HerzEntry>; judgments: Record<string, Judgment> }
  | { kind: 'over' }

export interface HerzState {
  game: 'herz'
  mode: 'local' | 'online'
  settings: HerzSettings
  players: HerzPlayer[]
  deck: string[]
  index: number
  history: HerzRecord[]
  phase: HerzPhase
  rev: number
}

export type HerzAction =
  | { t: 'join'; id: string; name: string }
  | { t: 'kick'; id: string }
  | { t: 'connected'; id: string; connected: boolean }
  | { t: 'settings'; settings: Partial<HerzSettings> }
  | { t: 'start'; seed: number; recent?: string[] }
  | { t: 'submit'; by: string; own: HerzValue; guess: HerzValue }
  | { t: 'judge'; by: string; value: Judgment }
  | { t: 'next' }
  | { t: 'end' }
  | { t: 'restart' }
