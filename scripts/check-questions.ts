/**
 * Prüft den Fragenkatalog:
 *  - Struktur (IDs, 4 verschiedene Antworten, alle Stufen je Kategorie vorhanden)  → Fehler
 *  - wörtliche Zitate gegen Luther 1912 / Elberfelder 1905                        → Fehler
 *  - Suchwort bzw. Antwort kommt in der angegebenen Bibelstelle vor               → Warnung
 *
 * Aufruf: npm run check   (lädt die gemeinfreien Bibeltexte beim ersten Mal nach .cache/)
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
import { CATEGORY_IDS, QUESTIONS } from '../src/data'
import { CLOSING_VERSE, HERZ_CARDS } from '../src/herz/cards'

const CACHE = join(import.meta.dirname, '..', '.cache', 'bible')
const SOURCES = {
  LUT: { url: 'https://bolls.life/static/translations/LUT.zip', file: 'LUT.json', zip: true },
  ELB: {
    url: 'https://raw.githubusercontent.com/scrollmapper/bible_databases/master/formats/json/GerElb1905.json',
    file: 'GerElb1905.json',
    zip: false,
  },
}

type Verses = Map<string, string>
const key = (b: number, c: number, v: number) => `${b}.${c}.${v}`

async function load(): Promise<Record<'LUT' | 'ELB', Verses>> {
  mkdirSync(CACHE, { recursive: true })
  for (const s of Object.values(SOURCES)) {
    const target = join(CACHE, s.file)
    if (existsSync(target)) continue
    console.log(`Lade ${s.url} …`)
    const res = await fetch(s.url)
    if (!res.ok) throw new Error(`Download fehlgeschlagen: ${s.url} (${res.status})`)
    const buf = Buffer.from(await res.arrayBuffer())
    if (s.zip) {
      const zipPath = join(CACHE, 'tmp.zip')
      writeFileSync(zipPath, buf)
      execFileSync('unzip', ['-o', '-q', zipPath, '-d', CACHE])
    } else writeFileSync(target, buf)
  }
  const lut: Verses = new Map()
  for (const x of JSON.parse(readFileSync(join(CACHE, SOURCES.LUT.file), 'utf8')) as {
    book: number
    chapter: number
    verse: number
    text: string
  }[])
    lut.set(key(x.book, x.chapter, x.verse), x.text)
  const elb: Verses = new Map()
  const books = JSON.parse(readFileSync(join(CACHE, SOURCES.ELB.file), 'utf8')).books as {
    chapters: { chapter: number; verses: { verse: number; text: string }[] }[]
  }[]
  books.forEach((bk, bi) =>
    bk.chapters.forEach((ch) => ch.verses.forEach((v) => elb.set(key(bi + 1, ch.chapter, v.verse), v.text))),
  )
  return { LUT: lut, ELB: elb }
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(h\d+:\d+\)/g, ' ')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

// ---------- deutsche Buchnamen ----------
const BOOKS: [string, number][] = [
  ['1. Mose', 1], ['2. Mose', 2], ['3. Mose', 3], ['4. Mose', 4], ['5. Mose', 5], ['Josua', 6], ['Richter', 7],
  ['Rut', 8], ['1. Samuel', 9], ['2. Samuel', 10], ['1. Könige', 11], ['2. Könige', 12], ['1. Chronik', 13],
  ['2. Chronik', 14], ['Esra', 15], ['Nehemia', 16], ['Ester', 17], ['Hiob', 18], ['Psalm', 19], ['Sprüche', 20],
  ['Prediger', 21], ['Hoheslied', 22], ['Jesaja', 23], ['Jeremia', 24], ['Klagelieder', 25], ['Hesekiel', 26],
  ['Daniel', 27], ['Hosea', 28], ['Joel', 29], ['Amos', 30], ['Obadja', 31], ['Jona', 32], ['Micha', 33],
  ['Nahum', 34], ['Habakuk', 35], ['Zefanja', 36], ['Haggai', 37], ['Sacharja', 38], ['Maleachi', 39],
  ['Matthäus', 40], ['Markus', 41], ['Lukas', 42], ['Johannes', 43], ['Apostelgeschichte', 44], ['Römer', 45],
  ['1. Korinther', 46], ['2. Korinther', 47], ['Galater', 48], ['Epheser', 49], ['Philipper', 50], ['Kolosser', 51],
  ['1. Thessalonicher', 52], ['2. Thessalonicher', 53], ['1. Timotheus', 54], ['2. Timotheus', 55], ['Titus', 56],
  ['Philemon', 57], ['Hebräer', 58], ['Jakobus', 59], ['1. Petrus', 60], ['2. Petrus', 61], ['1. Johannes', 62],
  ['2. Johannes', 63], ['3. Johannes', 64], ['Judas', 65], ['Offenbarung', 66],
]
const ONE_CHAPTER = new Set([31, 57, 63, 64, 65])

/** "1. Mose 7,12; 31,41" → Liste von {b, c, v1, v2} */
function parseRef(ref: string) {
  const out: { b: number; c: number; v1: number; v2: number }[] = []
  let book: number | null = null
  for (const part0 of ref.replace(/\(.*?\)/g, '').split(';')) {
    let part = part0.trim()
    const found = BOOKS.filter(([n]) => part.startsWith(n + ' ')).sort((a, b) => b[0].length - a[0].length)[0]
    if (found) {
      book = found[1]
      part = part.slice(found[0].length).trim()
    }
    if (!book) continue
    let m = part.match(/^(\d+),(\d+)(?:[–-](\d+))?((?:\.\d+)*)/)
    if (m) {
      const c = +m[1]
      const extra = (m[4] || '').split('.').filter(Boolean).map(Number)
      const all = [+m[2], ...(m[3] ? [+m[3]] : []), ...extra]
      out.push({ b: book, c, v1: Math.min(...all), v2: Math.max(...all) })
      continue
    }
    m = part.match(/^(\d+)$/)
    if (m && ONE_CHAPTER.has(book)) out.push({ b: book, c: 1, v1: +m[1], v2: +m[1] })
  }
  return out
}

/** Deutsche Verszählung → Zählung der Textdateien (wie englische Bibeln), nur die häufigen Fälle */
function toFileVerse(b: number, c: number, v: number): [number, number] {
  if (b === 32 && c === 2) return v === 1 ? [1, 17] : [2, v - 1] // Jona
  if (b === 39 && c === 3 && v >= 19) return [4, v - 18] // Maleachi
  if (b === 29 && c === 3) return [2, v + 27] // Joel
  if (b === 29 && c === 4) return [3, v] // Joel
  if (b === 4 && c === 17) return v <= 15 ? [16, v + 35] : [17, v - 15] // 4. Mose
  if (b === 27 && c === 6) return v === 1 ? [5, 31] : [6, v - 1] // Daniel
  if (b === 27 && c === 4) return [4, v + 3] // Daniel
  if (b === 33 && c === 5) return [5, v + 1] // Micha
  if (b === 33 && c === 4 && v === 14) return [5, 1]
  return [c, v]
}

function passage(bible: Record<'LUT' | 'ELB', Verses>, b: number, c: number, v1: number, v2: number, pad: number) {
  const parts: string[] = []
  for (const tr of ['LUT', 'ELB'] as const)
    for (let v = Math.max(1, v1 - pad); v <= v2 + pad; v++) {
      const [fc, fv] = toFileVerse(b, c, v)
      parts.push(bible[tr].get(key(b, fc, fv)) ?? '')
    }
  return norm(parts.join(' '))
}

async function main() {
  const bible = await load()
  const errors: string[] = []
  const warnings: string[] = []

  // Struktur
  const ids = new Set<string>()
  for (const q of QUESTIONS) {
    if (ids.has(q.id)) errors.push(`${q.id}: doppelte ID`)
    ids.add(q.id)
    const opts = [q.a, ...q.wrong].map((x) => x.trim().toLowerCase())
    if (new Set(opts).size !== 4) errors.push(`${q.id}: Antworten nicht verschieden`)
    if (!q.ref.trim()) errors.push(`${q.id}: keine Bibelstelle`)
    if (q.q.includes('___') && !q.quote) errors.push(`${q.id}: Lückentext ohne Zitatprüfung`)
  }
  for (const cat of CATEGORY_IDS)
    for (let l = 1; l <= 5; l++) {
      const n = QUESTIONS.filter((q) => q.cat === cat && q.level === l).length
      if (n < 1) errors.push(`${cat}: keine Frage für Stufe ${l}`)
    }

  // Zitate
  for (const q of QUESTIONS) {
    if (!q.quote) continue
    const { tr, b, c, v, v2 } = q.quote
    const verse = passage(bible, b, c, v, v2 ?? v, 0)
    const only = norm(
      Array.from({ length: (v2 ?? v) - v + 1 }, (_, i) => bible[tr].get(key(b, c, v + i)) ?? '').join(' '),
    )
    if (!verse) {
      errors.push(`${q.id}: Vers ${b}.${c}.${v} nicht gefunden`)
      continue
    }
    const inner = q.q.match(/„([^“]+)“/)?.[1]
    if (!inner) {
      errors.push(`${q.id}: kein „Zitat“ in der Frage`)
      continue
    }
    const filled = inner.replaceAll('___', q.a)
    for (const frag of filled.split('…').map(norm).filter(Boolean)) {
      if (!only.includes(frag)) errors.push(`${q.id}: Zitat passt nicht zu ${tr} ${b}.${c}.${v}\n   „${frag}“\n   ${only}`)
    }
  }

  // Herzensfragen: Struktur und Verse
  const cardIds = new Set<string>()
  for (const c of [...HERZ_CARDS, { id: 'abschluss', verse: CLOSING_VERSE } as (typeof HERZ_CARDS)[number]]) {
    if (cardIds.has(c.id)) errors.push(`${c.id}: doppelte ID`)
    cardIds.add(c.id)
    if (c.options && (c.options.length !== 4 || new Set(c.options.map((o) => o.toLowerCase())).size !== 4))
      errors.push(`${c.id}: Auswahl braucht 4 verschiedene Möglichkeiten`)
    if (!c.verse) continue
    const { tr, b, c: ch, v } = c.verse.qt
    const text = norm(bible[tr].get(key(b, ch, v)) ?? '')
    if (!text) errors.push(`${c.id}: Vers ${b}.${ch}.${v} nicht gefunden`)
    // Die Textdatei hat vereinzelt verlorene Umlaute am Versanfang („ber alles“) – dann ohne erstes Wort vergleichen
    else if (!text.includes(norm(c.verse.text)) && !text.includes(norm(c.verse.text).split(' ').slice(1).join(' ')))
      errors.push(`${c.id}: Vers passt nicht zu ${tr} ${b}.${ch}.${v}\n   „${c.verse.text}“\n   ${text}`)
    const book = BOOKS.find(([name]) => c.verse!.ref.startsWith(name + ' '))
    if (book?.[1] !== b) errors.push(`${c.id}: Buch in „${c.verse.ref}“ passt nicht zu ${b}`)
  }

  // Stellenprüfung
  let checked = 0
  for (const q of QUESTIONS) {
    if (q.quote) continue
    const refs = parseRef(q.ref)
    if (!refs.length) continue
    checked++
    // Suchwörter gelten als Wortanfang, mit $ am Ende als ganzes Wort
    const words = (q.kw ?? q.a).split('|').map((w) => ' ' + norm(w) + (w.endsWith('$') ? ' ' : ''))
    const has = (text: string) => words.some((w) => ` ${text} `.includes(w))
    const near = refs.map((r) => passage(bible, r.b, r.c, r.v1, r.v2, 2)).join(' ')
    if (has(near)) continue
    const wide = refs.map((r) => passage(bible, r.b, r.c, 1, 200, 0)).join(' ')
    const where = has(wide) ? 'nur im selben Kapitel' : 'nicht gefunden'
    warnings.push(`${q.id}: „${q.kw ?? q.a}“ ${where} (${q.ref})`)
  }

  console.log(`${HERZ_CARDS.length} Herzkarten, ${HERZ_CARDS.filter((c) => c.verse).length} Verse`)
  console.log(`${QUESTIONS.length} Fragen, ${QUESTIONS.filter((q) => q.quote).length} Zitate, ${checked} Stellen geprüft`)
  for (const w of warnings) console.log('⚠️  ' + w)
  for (const e of errors) console.log('❌ ' + e)
  if (errors.length) process.exit(1)
  console.log(warnings.length ? `OK mit ${warnings.length} Warnungen` : 'Alles OK')
}

main()
