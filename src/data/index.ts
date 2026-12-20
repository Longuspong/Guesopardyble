import type { Category, CategoryId, Question } from '../game/types'
import { personenAT, personenNT, orte, zahlen } from './q-personen-orte-zahlen'
import { werSagte, vers, buecher, tradition } from './q-zitate-buecher-tradition'
import { wunder, gleichnisse, koenige } from './q-wunder-gleichnisse-koenige'
import { propheten, apg, tiere } from './q-propheten-apg-tiere'

export const CATEGORIES: Category[] = [
  { id: 'personen-at', name: 'Personen im AT', icon: '🧔' },
  { id: 'personen-nt', name: 'Personen im NT', icon: '👥' },
  { id: 'orte', name: 'Orte & Geografie', icon: '🗺️' },
  { id: 'zahlen', name: 'Zahlen', icon: '🔢' },
  { id: 'wer-sagte', name: 'Wer sagte das?', icon: '💬' },
  { id: 'buecher', name: 'Bücher der Bibel', icon: '📚' },
  { id: 'wunder', name: 'Wunder & Zeichen', icon: '✨' },
  { id: 'gleichnisse', name: 'Gleichnisse', icon: '🌾' },
  { id: 'koenige', name: 'Könige', icon: '👑' },
  { id: 'propheten', name: 'Propheten', icon: '📜' },
  { id: 'apg', name: 'Apostelgeschichte', icon: '⛵' },
  { id: 'tiere', name: 'Tiere', icon: '🦁' },
  { id: 'vers', name: 'Vers vervollständigen', icon: '✍️' },
  { id: 'tradition', name: 'Tradition oder Bibel?', icon: '🤔' },
]

export const CATEGORY_IDS: CategoryId[] = CATEGORIES.map((c) => c.id)
export const CATEGORY_BY_ID = new Map(CATEGORIES.map((c) => [c.id, c]))

export const QUESTIONS: Question[] = [
  ...personenAT,
  ...personenNT,
  ...orte,
  ...zahlen,
  ...werSagte,
  ...buecher,
  ...wunder,
  ...gleichnisse,
  ...koenige,
  ...propheten,
  ...apg,
  ...tiere,
  ...vers,
  ...tradition,
]

export const BANK = new Map(QUESTIONS.map((q) => [q.id, q]))
