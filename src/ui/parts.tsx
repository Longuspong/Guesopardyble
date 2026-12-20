import { motion } from 'framer-motion'
import { CATEGORY_BY_ID } from '../data'
import type { Question } from '../game/types'

import { LETTERS } from './helpers'

export function QuestionCard({ value, q }: { value: number | string; q: Question }) {
  const cat = CATEGORY_BY_ID.get(q.cat)!
  return (
    <motion.div
      className="question-card"
      initial={{ scale: 0.3, opacity: 0, rotateY: 180 }}
      animate={{ scale: 1, opacity: 1, rotateY: 0 }}
      transition={{ type: 'spring', stiffness: 140, damping: 18 }}
    >
      <div className="q-meta">
        <span>
          {cat.icon} {cat.name}
        </span>
        <span className="q-value">{value}</span>
      </div>
      <p className="q-text">{q.q}</p>
    </motion.div>
  )
}

export function Options({
  options,
  enabled,
  onPick,
  correct,
  chosen,
}: {
  options: string[]
  enabled: boolean
  onPick?(i: number): void
  correct?: number
  chosen?: (number | null)[]
}) {
  return (
    <div className="options">
      {options.map((o, i) => {
        const isCorrect = correct === i
        const isWrong = correct !== undefined && !isCorrect && chosen?.includes(i)
        return (
          <motion.button
            key={i}
            className={`option ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
            disabled={!enabled}
            initial={{ opacity: 0, x: i % 2 ? 30 : -30 }}
            animate={isWrong ? { opacity: 1, x: [0, -8, 8, -6, 6, 0] } : { opacity: 1, x: 0, scale: isCorrect ? [1, 1.06, 1] : 1 }}
            transition={{ delay: correct === undefined ? 0.3 + i * 0.07 : 0, duration: isWrong ? 0.4 : 0.35 }}
            whileTap={enabled ? { scale: 0.96 } : undefined}
            onClick={() => onPick?.(i)}
          >
            <span className="opt-letter">{LETTERS[i]}</span>
            <span>{o}</span>
          </motion.button>
        )
      })}
    </div>
  )
}

export function Explanation({ q }: { q: Question }) {
  return (
    <motion.div className="explain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
      <p className="ref">📖 {q.ref}</p>
      {q.note && <p className="note">{q.note}</p>}
    </motion.div>
  )
}

export function MiniBurst() {
  return (
    <div className="burst" aria-hidden>
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2
        return (
          <motion.span
            key={i}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{ x: Math.cos(a) * 140, y: Math.sin(a) * 140, opacity: 0, scale: 0.4 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            ✦
          </motion.span>
        )
      })}
    </div>
  )
}

