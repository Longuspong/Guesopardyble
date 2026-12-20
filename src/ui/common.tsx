import { animate, motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { rng } from '../game/engine'
import type { GameState, Player } from '../game/types'

export function AnimatedNumber({ value }: { value: number }) {
  const [shown, setShown] = useState(value)
  const prev = useRef(value)
  useEffect(() => {
    const c = animate(prev.current, value, {
      duration: 0.8,
      ease: 'easeOut',
      onUpdate: (v) => setShown(Math.round(v)),
    })
    prev.current = value
    return () => c.stop()
  }, [value])
  return <>{shown.toLocaleString('de-DE')}</>
}

export function TimerBar({ start, end, now }: { start: number; end: number; now: number }) {
  const total = Math.max(1, end - start)
  const left = Math.max(0, Math.min(1, (end - now) / total))
  const secs = Math.max(0, Math.ceil((end - now) / 1000))
  return (
    <div className="timer" aria-label={`${secs} Sekunden`}>
      <div className="timer-fill" style={{ transform: `scaleX(${left})`, background: left < 0.25 ? '#ef6f6c' : undefined }} />
      <span className="timer-secs">{secs}</span>
    </div>
  )
}

export function Scoreboard({
  state,
  highlight,
  me,
}: {
  state: GameState
  highlight?: string | null
  me?: string | null
}) {
  return (
    <div className="scores">
      {state.players.map((p) => (
        <motion.div
          key={p.id}
          layout
          className={`score ${highlight === p.id ? 'active' : ''} ${p.connected ? '' : 'offline'} ${me === p.id ? 'me' : ''}`}
          style={{ ['--pc' as string]: p.color }}
        >
          <span className="score-name">
            {p.name}
            {me === p.id && ' (du)'}
          </span>
          <span className={`score-val ${p.score < 0 ? 'neg' : ''}`}>
            <AnimatedNumber value={p.score} />
          </span>
        </motion.div>
      ))}
    </div>
  )
}

export function PlayerChip({ p }: { p: Player }) {
  return (
    <span className="chip" style={{ ['--pc' as string]: p.color }}>
      {p.name}
    </span>
  )
}

const CONFETTI_COLORS = ['#f6c344', '#4fc3f7', '#ef6f6c', '#7ed957', '#c58cf2', '#ffffff']

export function Confetti({ count = 80 }: { count?: number }) {
  const pieces = useMemo(() => {
    const r = rng(count * 7919)
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      x: r() * 100,
      delay: r() * 0.8,
      dur: 2.5 + r() * 2,
      rot: r() * 720 - 360,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      w: 6 + r() * 6,
    }))
  }, [count])
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          style={{ left: `${p.x}%`, background: p.color, width: p.w, height: p.w * 1.6 }}
          initial={{ y: '-10vh', rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', rotate: p.rot, opacity: [1, 1, 0.6] }}
          transition={{ duration: p.dur, delay: p.delay, ease: 'easeIn', repeat: Infinity, repeatDelay: 0.5 }}
        />
      ))}
    </div>
  )
}

export function Handoff({ name, color, onReady, text }: { name: string; color: string; onReady(): void; text: string }) {
  return (
    <motion.div className="handoff" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      <div className="handoff-icon">📱</div>
      <p>Gib das Handy an</p>
      <h2 style={{ color }}>{name}</h2>
      <p className="muted">{text}</p>
      <button className="btn primary big" onClick={onReady}>
        Ich bin {name}
      </button>
    </motion.div>
  )
}
