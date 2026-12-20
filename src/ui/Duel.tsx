import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { BANK, CATEGORY_BY_ID } from '../data'
import { DUEL_ROUNDS, DUEL_SLOTS, duelCategories, duelTime, TIMING } from '../game/engine'
import { CTX, useNow } from '../game/hooks'
import type { Action, DuelAnswer, DuelRound, GameState, Player } from '../game/types'
import { Handoff, PlayerChip, TimerBar } from './common'
import { canActFor, LETTERS, player, useHandoff } from './helpers'
import { Options, QuestionCard } from './parts'
import { play, vibrate } from './sfx'

interface Props {
  state: GameState
  me: string | null
  dispatch(a: Action): void
  offset?: number
  isHost: boolean
}

type PickPhase = Extract<GameState['phase'], { kind: 'duelPick' }>
type RoundPhase = Extract<GameState['phase'], { kind: 'duelRound' }>
type ResultPhase = Extract<GameState['phase'], { kind: 'duelResult' }>

// ---------- Kategorien wählen ----------

export function DuelPickView(props: Props) {
  const { state, dispatch } = props
  const ph = state.phase as PickPhase
  const picker = player(state, ph.picker)!
  const mine = canActFor(props, ph.picker)
  const rounds = state.duel!.rounds
  const available = duelCategories(state, CTX)
  const now = useNow(props.offset, state.mode === 'online')

  return (
    <div className="duel-pick">
      <h2 className="duel-title">
        Kategorie {rounds.length + 1} von {DUEL_ROUNDS}
      </h2>
      <div className="duel-slots">
        {Array.from({ length: DUEL_ROUNDS }, (_, i) => {
          const r = rounds[i]
          const by = r && player(state, r.by)
          const cat = r && CATEGORY_BY_ID.get(r.cat)!
          return (
            <motion.div
              key={i}
              className={`duel-slot ${r ? 'filled' : ''} ${i === rounds.length ? 'next' : ''}`}
              style={{ ['--pc' as string]: by?.color ?? 'transparent' }}
              initial={false}
              animate={r ? { scale: [1.15, 1] } : { scale: 1 }}
            >
              <span className="slot-no">{i + 1}</span>
              {cat ? (
                <span>
                  {cat.icon} {cat.name}
                </span>
              ) : (
                <span className="muted">?</span>
              )}
            </motion.div>
          )
        })}
      </div>
      {state.mode === 'online' && <TimerBar start={ph.deadline - TIMING.duelPick} end={ph.deadline} now={now} />}
      <p className="hint">
        {mine ? (
          <>
            <b style={{ color: picker.color }}>{picker.name}</b>, wähle eine Kategorie:
          </>
        ) : (
          <>
            <b style={{ color: picker.color }}>{picker.name}</b> wählt eine Kategorie …
          </>
        )}
      </p>
      <div className="duel-cats">
        {available.map((id, i) => {
          const c = CATEGORY_BY_ID.get(id)!
          return (
            <motion.button
              key={id}
              className="duel-cat"
              disabled={!mine}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.03 }}
              whileTap={mine ? { scale: 0.94 } : undefined}
              onClick={() => {
                play('pick')
                dispatch({ t: 'duelPick', by: ph.picker, cat: id })
              }}
            >
              <span className="cat-icon">{c.icon}</span>
              <span>{c.name}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

// ---------- Runde spielen ----------

export function DuelRoundView(props: Props) {
  const { state, dispatch } = props
  const ph = state.phase as RoundPhase
  const round = state.duel!.rounds[ph.round]
  const cat = CATEGORY_BY_ID.get(round.cat)!
  const local = state.mode !== 'online'
  // Wer gerade sein letztes Feedback sieht, bleibt kurz „dran“, auch wenn seine drei Antworten schon gezählt sind
  const [lock, setLock] = useState<string | null>(null)
  const pending = state.players.filter(
    (p) => (ph.answers[p.id]?.length ?? 0) < DUEL_SLOTS.length && (local || p.id === props.me),
  )
  const who = player(state, lock) ?? pending[0]
  const { needsHandoff, confirm } = useHandoff(who?.id, local && state.players.length > 1)

  if (who && needsHandoff)
    return (
      <Handoff
        name={who.name}
        color={who.color}
        onReady={confirm}
        text={`Runde ${ph.round + 1}: ${cat.icon} ${cat.name} – 3 Fragen, je ${TIMING.duelQuestion / 1000} Sekunden`}
      />
    )

  if (who)
    return (
      <DuelPlayer
        key={`${ph.round}-${who.id}`}
        round={round}
        roundNo={ph.round}
        player={who}
        done={ph.answers[who.id] ?? []}
        showName={local}
        onAnswer={(index, choice, ms) => {
          setLock(who.id)
          dispatch({ t: 'duelAnswer', by: who.id, index, choice, ms })
        }}
        onFeedbackDone={() => setLock(null)}
      />
    )

  return (
    <div className="center-col">
      <p className="cat-label big">
        Runde {ph.round + 1}: {cat.icon} {cat.name}
      </p>
      <p className="hint">Du bist fertig – warte auf die anderen …</p>
      <div className="chips">
        {state.players.map((p) => {
          const n = ph.answers[p.id]?.length ?? 0
          return (
            <span key={p.id} className={`chip ${n < 3 ? 'pending' : ''}`} style={{ ['--pc' as string]: p.color }}>
              {n >= 3 ? '✓' : `${n}/3`} {p.name}
            </span>
          )
        })}
      </div>
    </div>
  )
}

function DuelPlayer({
  round,
  roundNo,
  player: p,
  done,
  showName,
  onAnswer,
  onFeedbackDone,
}: {
  round: DuelRound
  roundNo: number
  player: Player
  done: DuelAnswer[]
  showName: boolean
  onAnswer(index: number, choice: number | null, ms: number): void
  onFeedbackDone(): void
}) {
  // lokales Feedback, damit es sofort erscheint (online kommt der neue Stand erst vom Host)
  const [feedback, setFeedback] = useState<{ index: number; choice: number | null } | null>(null)
  const [answered, setAnswered] = useState(done.length)
  const index = feedback ? feedback.index : Math.max(answered, done.length)
  if (index >= DUEL_SLOTS.length) return null

  const submit = (choice: number | null, ms: number) => {
    if (feedback) return
    const q = round.questions[index]
    setFeedback({ index, choice })
    setAnswered(index + 1)
    if (choice === q.correct) {
      play('correct')
      vibrate(30)
    } else play('wrong')
    onAnswer(index, choice, ms)
    setTimeout(() => {
      setFeedback(null)
      onFeedbackDone()
    }, 1400)
  }

  const cat = CATEGORY_BY_ID.get(round.cat)!
  return (
    <div className="question-view">
      <div className="duel-progress">
        <span>
          {showName && <b style={{ color: p.color }}>{p.name} · </b>}
          Runde {roundNo + 1} · {cat.name}
        </span>
        <span className="dots">
          {DUEL_SLOTS.map((_, i) => (
            <span key={i} className={`dot-q ${i < index ? 'done' : i === index ? 'now' : ''}`} />
          ))}
        </span>
      </div>
      <DuelQuestionView key={index} q={round.questions[index]} feedback={feedback} onSubmit={submit} />
    </div>
  )
}

function DuelQuestionView({
  q,
  feedback,
  onSubmit,
}: {
  q: DuelRound['questions'][number]
  feedback: { choice: number | null } | null
  onSubmit(choice: number | null, ms: number): void
}) {
  const [start] = useState(() => Date.now())
  const now = useNow(0, !feedback)
  const submitRef = useRef(onSubmit)
  useEffect(() => {
    submitRef.current = onSubmit
  })
  // Zeit abgelaufen → als „keine Antwort“ werten
  useEffect(() => {
    if (feedback) return
    const t = setTimeout(() => submitRef.current(null, TIMING.duelQuestion), TIMING.duelQuestion - (Date.now() - start))
    return () => clearTimeout(t)
  }, [feedback, start])

  return (
    <>
      <motion.div initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.3 }}>
        <QuestionCard value={q.value} q={BANK.get(q.questionId)!} />
      </motion.div>
      {feedback ? <div className="timer" /> : <TimerBar start={start} end={start + TIMING.duelQuestion} now={now} />}
      <Options
        options={q.options}
        enabled={!feedback}
        onPick={(i) => onSubmit(i, Date.now() - start)}
        correct={feedback ? q.correct : undefined}
        chosen={feedback ? [feedback.choice] : undefined}
      />
      {feedback && (
        <motion.p className={`verdict ${feedback.choice === q.correct ? 'ok' : 'bad'}`} initial={{ scale: 0 }} animate={{ scale: 1 }}>
          {feedback.choice === q.correct ? `Richtig! +${q.value}` : feedback.choice === null ? 'Zeit abgelaufen' : 'Leider falsch'}
        </motion.p>
      )}
    </>
  )
}

// ---------- Rundenergebnis ----------

function Mark({ a }: { a?: DuelAnswer }) {
  if (!a) return <span className="mark">–</span>
  return (
    <span className={`mark ${a.correct ? 'ok' : 'bad'}`} title={a.choice === null ? 'keine Antwort' : LETTERS[a.choice]}>
      {a.correct ? '✓' : '✗'}
      <small>{a.choice === null ? '–' : `${(a.ms / 1000).toFixed(1)} s`}</small>
    </span>
  )
}

export function DuelResultView(props: Props) {
  const { state, dispatch } = props
  const ph = state.phase as ResultPhase
  const round = state.duel!.rounds[ph.round]
  const cat = CATEGORY_BY_ID.get(round.cat)!
  const now = useNow(props.offset, !!ph.until)
  const last = ph.round + 1 >= state.duel!.rounds.length
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    play('daily')
  }, [])

  return (
    <div className="question-view">
      <h2 className="duel-title">
        Runde {ph.round + 1}: {cat.icon} {cat.name}
      </h2>
      <div className="duel-table">
        <div className="duel-row head">
          <span />
          {state.players.map((p) => (
            <PlayerChip key={p.id} p={p} />
          ))}
        </div>
        {round.questions.map((q, i) => {
          const question = BANK.get(q.questionId)!
          return (
            <motion.div
              key={i}
              className="duel-q"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.2 }}
            >
              <button className="duel-row" onClick={() => setOpen(open === i ? null : i)}>
                <span className="duel-qtext">
                  <b>{q.value}</b> {question.q}
                  <span className="duel-answer">→ {q.options[q.correct]}</span>
                </span>
                {state.players.map((p) => (
                  <Mark key={p.id} a={ph.answers[p.id]?.[i]} />
                ))}
              </button>
              {open === i && (
                <div className="explain">
                  <p className="ref">📖 {question.ref}</p>
                  {question.note && <p className="note">{question.note}</p>}
                </div>
              )}
            </motion.div>
          )
        })}
        <div className="duel-row total">
          <span>Runde</span>
          {state.players.map((p) => (
            <b key={p.id}>
              +{(ph.answers[p.id] ?? []).reduce((s, a, i) => s + (a.correct ? round.questions[i].value : 0), 0)}
            </b>
          ))}
        </div>
      </div>
      <p className="muted small center-text">Tippe auf eine Frage für die Bibelstelle.</p>
      <button className="btn primary big" onClick={() => dispatch({ t: 'continue' })}>
        {last ? 'Zum Ergebnis' : `Weiter zu Runde ${ph.round + 2}`}
        {ph.until ? ` (${Math.max(0, Math.ceil((ph.until - now) / 1000))})` : ''}
      </button>
    </div>
  )
}

// ---------- Zusammenfassung am Ende ----------

export function DuelSummary({ state }: { state: GameState }) {
  const rounds = state.duel?.rounds.filter((r) => r.answers) ?? []
  if (!rounds.length) return null
  const [a, b] = state.players
  const tie = a && b && a.score === b.score
  return (
    <div className="duel-summary">
      {rounds.map((r, i) => {
        const c = CATEGORY_BY_ID.get(r.cat)!
        const pts = (id: string) => (r.answers![id] ?? []).reduce((s, x, k) => s + (x.correct ? r.questions[k].value : 0), 0)
        return (
          <motion.div
            key={i}
            className="duel-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 + i * 0.1 }}
          >
            <span>
              {c.icon} {c.name}
            </span>
            {state.players.map((p) => (
              <b key={p.id} style={{ color: p.color }}>
                {pts(p.id)}
              </b>
            ))}
          </motion.div>
        )
      })}
      {tie && (
        <p className="muted small">
          Punktgleich – entschieden hat die Zeit für die richtigen Antworten:{' '}
          {state.players.map((p) => `${p.name} ${(duelTime(state, p.id) / 1000).toFixed(1)} s`).join(' · ')}
        </p>
      )}
    </div>
  )
}
