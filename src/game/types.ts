export type CategoryId =
  | 'personen-at'
  | 'personen-nt'
  | 'orte'
  | 'zahlen'
  | 'wer-sagte'
  | 'buecher'
  | 'wunder'
  | 'gleichnisse'
  | 'koenige'
  | 'propheten'
  | 'apg'
  | 'tiere'
  | 'vers'
  | 'tradition'

export type Level = 1 | 2 | 3 | 4 | 5

/**
 * Wörtliches Zitat aus einer gemeinfreien Übersetzung. Der Text zwischen „ und “ in der Frage
 * (bei Lückentexten mit eingesetzter Antwort statt ___) wird per Skript gegen den Bibeltext geprüft.
 */
export interface Quote {
  /** LUT = Luther 1912, ELB = Elberfelder 1905 */
  tr: 'LUT' | 'ELB'
  /** Buchnummer 1–66 */
  b: number
  c: number
  v: number
  /** letzter Vers, falls das Zitat über mehrere Verse geht */
  v2?: number
}

export interface Question {
  id: string
  cat: CategoryId
  level: Level
  /** Fragetext. Bei Lückentexten steht ___ für die Lücke. */
  q: string
  /** richtige Antwort */
  a: string
  /** drei falsche Antworten */
  wrong: [string, string, string]
  /** Bibelstelle(n) als Beleg, z. B. "1. Mose 7,12" */
  ref: string
  /** kurze Erklärung, wird nach der Auflösung angezeigt */
  note?: string
  /** Suchwort(e) für die automatische Stellenprüfung, Alternativen mit | */
  kw?: string
  /** wörtliches Zitat zur automatischen Prüfung */
  quote?: Quote
}

export interface Category {
  id: CategoryId
  name: string
  icon: string
}

export type Mode = 'solo' | 'local' | 'online'

export interface Player {
  id: string
  name: string
  score: number
  color: string
  connected: boolean
}

export interface Cell {
  id: string
  cat: CategoryId
  value: number
  questionId: string
  /** Antwortoptionen in gemischter Reihenfolge */
  options: string[]
  correct: number
  used: boolean
  daily: boolean
}

export interface Settings {
  categories: CategoryId[] | 'random'
  /** Anzahl Kategorien bei Zufallsauswahl */
  catCount: number
  dailyDoubles: number
  finalRound: boolean
  negative: boolean
  /** Host-Gerät ist nur Spielbrett (TV/Laptop) und spielt nicht mit */
  hostIsBoard: boolean
}

export interface AnswerLog {
  playerId: string
  choice: number | null
  correct: boolean
  delta: number
}

export type Phase =
  | { kind: 'lobby' }
  | { kind: 'board' }
  | { kind: 'wager'; cellId: string; playerId: string }
  | {
      kind: 'question'
      cellId: string
      /** ab diesem Zeitpunkt darf gebuzzert werden */
      buzzOpenAt: number
      /** Ende der Buzzer-Phase bzw. der Antwortzeit */
      deadline: number
      answering: string | null
      lockedOut: string[]
      wager?: number
      log: AnswerLog[]
    }
  | { kind: 'reveal'; cellId: string; log: AnswerLog[]; until: number }
  | { kind: 'finalIntro'; until: number }
  | { kind: 'finalWager'; wagers: Record<string, number>; deadline: number }
  | {
      kind: 'finalQuestion'
      wagers: Record<string, number>
      answers: Record<string, number>
      deadline: number
    }
  | { kind: 'finalReveal'; log: AnswerLog[] }
  | { kind: 'gameOver' }

export interface FinalQuestion {
  questionId: string
  options: string[]
  correct: number
}

export interface GameState {
  mode: Mode
  settings: Settings
  players: Player[]
  /** wer das nächste Feld wählt */
  chooser: string | null
  board: Cell[]
  boardCats: CategoryId[]
  final: FinalQuestion | null
  phase: Phase
  /** Zähler, damit Clients veraltete Zustände erkennen */
  rev: number
}

export type Action =
  | { t: 'join'; id: string; name: string }
  | { t: 'leave'; id: string }
  | { t: 'connected'; id: string; connected: boolean }
  | { t: 'kick'; id: string }
  | { t: 'settings'; settings: Partial<Settings> }
  | { t: 'start'; seed: number; recent?: string[] }
  | { t: 'pick'; by: string; cellId: string }
  | { t: 'wager'; by: string; amount: number }
  | { t: 'buzz'; by: string }
  | { t: 'answer'; by: string; choice: number }
  | { t: 'continue' }
  | { t: 'finalWager'; by: string; amount: number }
  | { t: 'finalAnswer'; by: string; choice: number }
  | { t: 'tick' }
  | { t: 'restart' }
  | { t: 'end' }
