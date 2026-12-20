import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { BANK, CATEGORY_BY_ID } from '../data'
import { maxWager, readTime } from '../game/engine'
import { useNow } from '../game/hooks'
import type { Action, AnswerLog, Cell, GameState, Player, Question } from '../game/types'
import { AnimatedNumber, Confetti, Handoff, PlayerChip, Scoreboard, TimerBar } from './common'
import { isMuted, play, setMuted, vibrate } from './sfx'

export interface GameProps {
  state: GameState
  /** Spieler dieses Geräts. Online: eigene ID (null = nur Spielbrett). Offline: null (Handy wird geteilt). */
  me: string | null
  dispatch(a: Action): void
  offset?: number
  /** dieses Gerät hält das Spiel (darf beenden / neu starten) */
  isHost: boolean
  roomCode?: string
  onExit(): void
}

const LETTERS = ['A', 'B', 'C', 'D']

export function Game(props: GameProps) {
  const { state } = props
  const ph = state.phase
  useSounds(state, props.me)
  const highlight =
    ph.kind === 'question' ? ph.answering : ph.kind === 'board' || ph.kind === 'wager' ? state.chooser : null

  return (
    <div className="game">
      <TopBar {...props} />
      <Scoreboard state={state} highlight={state.players.length > 1 ? highlight : null} me={props.me} />
      <main className="stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={phaseKey(state)}
            className="phase"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <PhaseView {...props} />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

function phaseKey(s: GameState) {
  const ph = s.phase
  if (ph.kind === 'question' || ph.kind === 'reveal' || ph.kind === 'wager') return ph.kind + ph.cellId
  return ph.kind
}

function PhaseView(props: GameProps) {
  const ph = props.state.phase
  switch (ph.kind) {
    case 'board':
      return <BoardView {...props} />
    case 'wager':
      return <WagerView {...props} />
    case 'question':
      return <QuestionView {...props} />
    case 'reveal':
      return <RevealView {...props} />
    case 'finalIntro':
      return <FinalIntro {...props} />
    case 'finalWager':
      return <FinalWager {...props} />
    case 'finalQuestion':
      return <FinalQuestion {...props} />
    case 'finalReveal':
      return <FinalReveal {...props} />
    case 'gameOver':
      return <GameOver {...props} />
    default:
      return null
  }
}

// ---------- Hilfen ----------

function player(s: GameState, id: string | null | undefined): Player | undefined {
  return s.players.find((p) => p.id === id)
}

/** Darf dieses Gerät für Spieler `id` handeln? */
function canActFor(p: GameProps, id: string | null | undefined) {
  if (!id) return false
  return p.state.mode === 'online' ? p.me === id : true
}

function cellOf(s: GameState, id: string): Cell {
  return s.board.find((c) => c.id === id)!
}

function questionOf(c: { questionId: string }): Question {
  return BANK.get(c.questionId)!
}

function useSounds(state: GameState, me: string | null) {
  const last = useRef<string>('')
  useEffect(() => {
    const ph = state.phase
    let key = ph.kind
    if (ph.kind === 'question') key += (ph.answering ?? '') + ph.lockedOut.length
    if (ph.kind === 'reveal' || ph.kind === 'wager') key += ph.cellId
    if (key === last.current) return
    last.current = key
    if (ph.kind === 'wager') play('daily')
    else if (ph.kind === 'question' && ph.answering && ph.wager === undefined && state.mode === 'online') {
      play('buzz')
      if (ph.answering === me) vibrate(120)
    } else if (ph.kind === 'question' && !ph.answering && ph.lockedOut.length) play('wrong')
    else if (ph.kind === 'reveal') {
      const lastLog = ph.log[ph.log.length - 1]
      if (lastLog?.correct) play('correct')
      else if (lastLog) play('wrong')
    } else if (ph.kind === 'gameOver') play('win')
  }, [state, me])
}

// ---------- Kopfzeile ----------

function TopBar({ state, isHost, roomCode, onExit, dispatch }: GameProps) {
  const [muted, setM] = useState(isMuted())
  const [menu, setMenu] = useState(false)
  return (
    <header className="topbar">
      <span className="logo-small">📖 Guesopardyble</span>
      {roomCode && <span className="room-code">Raum {roomCode}</span>}
      <span className="spacer" />
      <button
        className="icon-btn"
        aria-label={muted ? 'Ton an' : 'Ton aus'}
        onClick={() => {
          setMuted(!muted)
          setM(!muted)
        }}
      >
        {muted ? '🔇' : '🔊'}
      </button>
      <button className="icon-btn" aria-label="Menü" onClick={() => setMenu(!menu)}>
        ☰
      </button>
      <AnimatePresence>
        {menu && (
          <motion.div className="menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {isHost && state.phase.kind !== 'gameOver' && (
              <button
                onClick={() => {
                  setMenu(false)
                  dispatch({ t: 'end' })
                }}
              >
                Spiel jetzt auswerten
              </button>
            )}
            <button onClick={onExit}>{isHost && state.mode === 'online' ? 'Raum schließen' : 'Zum Hauptmenü'}</button>
            <button onClick={() => setMenu(false)}>Abbrechen</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// ---------- Spielbrett ----------

function BoardView(props: GameProps) {
  const { state, dispatch } = props
  const chooser = player(state, state.chooser)
  const mine = canActFor(props, state.chooser)
  const cols = state.boardCats.length
  return (
    <div className="board-wrap">
      <p className="hint">
        {mine ? (
          state.players.length > 1 ? (
            <>
              <b style={{ color: chooser?.color }}>{chooser?.name}</b>, wähle ein Feld!
            </>
          ) : (
            'Wähle ein Feld!'
          )
        ) : (
          <>
            <b style={{ color: chooser?.color }}>{chooser?.name}</b> wählt ein Feld …
          </>
        )}
      </p>
      <div className="board" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {state.boardCats.map((cat, i) => {
          const c = CATEGORY_BY_ID.get(cat)!
          return (
            <motion.div
              key={cat}
              className="cat-head"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <span className="cat-icon">{c.icon}</span>
              <span className="cat-name">{c.name}</span>
            </motion.div>
          )
        })}
        {[0, 1, 2, 3, 4].flatMap((row) =>
          state.boardCats.map((cat, col) => {
            const cell = state.board.find((c) => c.cat === cat && c.value === (row + 1) * 100)!
            return (
              <motion.button
                key={cell.id}
                className={`cell ${cell.used ? 'used' : ''}`}
                disabled={cell.used || !mine}
                initial={{ opacity: 0, rotateX: -90 }}
                animate={{ opacity: 1, rotateX: 0 }}
                transition={{ delay: 0.15 + (row * cols + col) * 0.02 }}
                whileHover={!cell.used && mine ? { scale: 1.06 } : undefined}
                whileTap={!cell.used && mine ? { scale: 0.95 } : undefined}
                onClick={() => {
                  play('pick')
                  dispatch({ t: 'pick', by: state.chooser!, cellId: cell.id })
                }}
              >
                {cell.used ? '' : cell.value}
              </motion.button>
            )
          }),
        )}
      </div>
    </div>
  )
}

// ---------- Doppelt oder nichts ----------

function WagerView(props: GameProps) {
  const { state, dispatch } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'wager' }>
  const cell = cellOf(state, ph.cellId)
  const p = player(state, ph.playerId)!
  const max = maxWager(p.score)
  const [amount, setAmount] = useState(Math.min(max, Math.max(cell.value, 0)))
  const mine = canActFor(props, ph.playerId)
  return (
    <div className="center-col">
      <motion.div
        className="daily-banner"
        initial={{ scale: 0, rotate: -720 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 12 }}
      >
        <span>Doppelt</span>
        <span>oder nichts!</span>
      </motion.div>
      <p className="cat-label">
        {CATEGORY_BY_ID.get(cell.cat)!.icon} {CATEGORY_BY_ID.get(cell.cat)!.name}
      </p>
      {mine ? (
        <motion.div className="wager-box" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.8 } }}>
          <p>
            {state.players.length > 1 && <b style={{ color: p.color }}>{p.name}: </b>}
            Wie viele Punkte setzt du? (0 – {max})
          </p>
          <WagerInput value={amount} max={max} onChange={setAmount} />
          <button className="btn primary big" onClick={() => dispatch({ t: 'wager', by: p.id, amount })}>
            {amount} Punkte setzen
          </button>
        </motion.div>
      ) : (
        <p className="hint">
          <b style={{ color: p.color }}>{p.name}</b> überlegt, wie viel gesetzt wird …
        </p>
      )}
    </div>
  )
}

function WagerInput({ value, max, onChange }: { value: number; max: number; onChange(v: number): void }) {
  const step = max >= 1000 ? 50 : 10
  return (
    <div className="wager-input">
      <div className="wager-value">
        <AnimatedNumber value={value} />
      </div>
      <input type="range" min={0} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} />
      <div className="wager-quick">
        <button className="btn small" onClick={() => onChange(0)}>
          0
        </button>
        <button className="btn small" onClick={() => onChange(Math.round(max / 2 / step) * step)}>
          Hälfte
        </button>
        <button className="btn small" onClick={() => onChange(max)}>
          Alles
        </button>
      </div>
    </div>
  )
}

// ---------- Frage ----------

function QuestionCard({ cell, q, final }: { cell?: Cell; q: Question; final?: boolean }) {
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
        <span className="q-value">{final ? 'Finale' : cell?.value}</span>
      </div>
      <p className="q-text">{q.q}</p>
    </motion.div>
  )
}

function Options({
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

function QuestionView(props: GameProps) {
  const { state, dispatch, me } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'question' }>
  const cell = cellOf(state, ph.cellId)
  const q = questionOf(cell)
  const now = useNow(props.offset)
  const online = state.mode === 'online'
  const answering = player(state, ph.answering)
  const mineToAnswer = canActFor(props, ph.answering)
  const reading = online && !ph.answering && now < ph.buzzOpenAt
  const myPlayer = online ? player(state, me) : undefined
  const canBuzz =
    online && !!myPlayer && !ph.answering && !reading && !ph.lockedOut.includes(myPlayer.id) && ph.wager === undefined
  const lockedNames = ph.lockedOut.map((id) => player(state, id)?.name).filter(Boolean)

  return (
    <div className="question-view">
      <QuestionCard cell={cell} q={q} />
      {ph.wager !== undefined && <p className="wager-note">Einsatz: {ph.wager} Punkte</p>}

      {reading ? (
        <>
          <TimerBar start={ph.buzzOpenAt - readTime(q)} end={ph.buzzOpenAt} now={now} />
          <p className="hint">Lesen … gleich geht der Buzzer frei</p>
        </>
      ) : (
        <TimerBar start={ph.answering ? ph.deadline - answerWindow(state, ph) : ph.buzzOpenAt} end={ph.deadline} now={now} />
      )}

      <Options
        options={cell.options}
        enabled={mineToAnswer}
        onPick={(i) => dispatch({ t: 'answer', by: ph.answering!, choice: i })}
      />

      {online && !ph.answering && !reading && (
        <div className="buzz-area">
          {canBuzz ? (
            <motion.button
              className="buzzer"
              style={{ ['--pc' as string]: myPlayer!.color }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              whileTap={{ scale: 0.88 }}
              onPointerDown={() => {
                vibrate(40)
                dispatch({ t: 'buzz', by: myPlayer!.id })
              }}
            >
              BUZZ!
            </motion.button>
          ) : myPlayer && ph.lockedOut.includes(myPlayer.id) ? (
            <p className="hint">Du bist für diese Frage raus.</p>
          ) : (
            <p className="hint">Wer weiß es? Jetzt buzzern!</p>
          )}
        </div>
      )}

      {ph.answering && !mineToAnswer && (
        <motion.p className="hint" initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
          <b style={{ color: answering?.color }}>{answering?.name}</b> antwortet …
        </motion.p>
      )}
      {ph.answering && mineToAnswer && state.players.length > 1 && (
        <p className="hint">
          <b style={{ color: answering?.color }}>{answering?.name}</b>, deine Antwort?
        </p>
      )}
      {lockedNames.length > 0 && <p className="muted small">Falsch: {lockedNames.join(', ')}</p>}
    </div>
  )
}

function answerWindow(s: GameState, ph: Extract<GameState['phase'], { kind: 'question' }>) {
  return s.mode !== 'online' || ph.wager !== undefined ? 30000 : 12000
}

// ---------- Auflösung ----------

function ResultLines({ state, log, options }: { state: GameState; log: AnswerLog[]; options: string[] }) {
  if (!log.length) return <p className="hint">Niemand hat geantwortet.</p>
  return (
    <ul className="results">
      {log.map((l, i) => {
        const p = player(state, l.playerId)
        return (
          <motion.li key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.15 }}>
            {p && <PlayerChip p={p} />}
            <span className="res-choice">{l.choice === null ? 'keine Antwort' : `${LETTERS[l.choice]}: ${options[l.choice]}`}</span>
            <span className={`delta ${l.delta > 0 ? 'plus' : l.delta < 0 ? 'minus' : ''}`}>
              {l.delta > 0 ? '+' : ''}
              {l.delta}
            </span>
          </motion.li>
        )
      })}
    </ul>
  )
}

function Explanation({ q }: { q: Question }) {
  return (
    <motion.div className="explain" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
      <p className="ref">📖 {q.ref}</p>
      {q.note && <p className="note">{q.note}</p>}
    </motion.div>
  )
}

function RevealView(props: GameProps) {
  const { state, dispatch } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'reveal' }>
  const cell = cellOf(state, ph.cellId)
  const q = questionOf(cell)
  const now = useNow(props.offset, !!ph.until)
  const solo = state.players.length === 1
  const last = ph.log[ph.log.length - 1]
  const next = state.mode === 'local' ? nextName(state) : null
  return (
    <div className="question-view">
      <QuestionCard cell={cell} q={q} />
      <Options options={cell.options} enabled={false} correct={cell.correct} chosen={ph.log.map((l) => l.choice)} />
      {solo ? (
        last && (
          <motion.p className={`verdict ${last.correct ? 'ok' : 'bad'}`} initial={{ scale: 0 }} animate={{ scale: 1 }}>
            {last.correct ? `Richtig! +${last.delta}` : last.choice === null ? 'Zeit abgelaufen' : `Leider falsch ${last.delta ? last.delta : ''}`}
          </motion.p>
        )
      ) : (
        <ResultLines state={state} log={ph.log} options={cell.options} />
      )}
      {last?.correct && <MiniBurst />}
      <Explanation q={q} />
      {(props.isHost || state.mode !== 'online' || props.me === state.chooser) && (
        <button className="btn primary big" onClick={() => dispatch({ t: 'continue' })}>
          {next ? `Weiter – ${next} ist dran` : 'Weiter'}
          {ph.until ? ` (${Math.max(0, Math.ceil((ph.until - now) / 1000))})` : ''}
        </button>
      )}
    </div>
  )
}

function nextName(s: GameState) {
  const i = s.players.findIndex((p) => p.id === s.chooser)
  return s.players.length > 1 ? s.players[(i + 1) % s.players.length].name : null
}

function MiniBurst() {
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

// ---------- Finale ----------

function finalQuestion(s: GameState) {
  return BANK.get(s.final!.questionId)!
}

function FinalIntro(props: GameProps) {
  const q = finalQuestion(props.state)
  const cat = CATEGORY_BY_ID.get(q.cat)!
  return (
    <div className="center-col">
      <motion.h1 className="final-title" initial={{ scale: 3, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }}>
        Finale!
      </motion.h1>
      <motion.p className="cat-label big" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
        Kategorie: {cat.icon} {cat.name}
      </motion.p>
      <p className="hint">Gleich setzt jeder geheim Punkte – dann folgt eine letzte Frage für alle.</p>
      {props.state.mode !== 'online' && (
        <button className="btn primary big" onClick={() => props.dispatch({ t: 'continue' })}>
          Los geht's
        </button>
      )}
    </div>
  )
}

/** Bestimmt, wer auf diesem Gerät als Nächstes etwas eingeben muss. */
function pendingHere(p: GameProps, done: Record<string, number>, eligible?: Record<string, number>) {
  const todo = p.state.players.filter((x) => x.connected && !(x.id in done) && (!eligible || x.id in eligible))
  if (p.state.mode === 'online') return todo.find((x) => x.id === p.me) ?? null
  return todo[0] ?? null
}

function useHandoff(id: string | undefined, multi: boolean) {
  const [ready, setReady] = useState<string | null>(null)
  return { needsHandoff: multi && !!id && ready !== id, confirm: () => setReady(id ?? null) }
}

function Waiting({ state, done, label }: { state: GameState; done: Record<string, number>; label: string }) {
  return (
    <div className="waiting">
      <p className="hint">{label}</p>
      <div className="chips">
        {state.players
          .filter((p) => p.connected)
          .map((p) => (
            <span key={p.id} className={`chip ${p.id in done ? '' : 'pending'}`} style={{ ['--pc' as string]: p.color }}>
              {p.id in done ? '✓ ' : '… '}
              {p.name}
            </span>
          ))}
      </div>
    </div>
  )
}

function FinalWager(props: GameProps) {
  const { state, dispatch } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'finalWager' }>
  const who = pendingHere(props, ph.wagers)
  const { needsHandoff, confirm } = useHandoff(who?.id, state.mode === 'local')
  const now = useNow(props.offset, state.mode === 'online')
  const q = finalQuestion(state)
  const cat = CATEGORY_BY_ID.get(q.cat)!

  if (who && needsHandoff)
    return <Handoff name={who.name} color={who.color} onReady={confirm} text="Die anderen bitte nicht hinschauen 🙈" />

  return (
    <div className="center-col">
      <p className="cat-label big">
        Finale: {cat.icon} {cat.name}
      </p>
      {state.mode === 'online' && <TimerBar start={ph.deadline - 30000} end={ph.deadline} now={now} />}
      {who ? (
        <FinalWagerBox
          key={who.id}
          player={who}
          showName={state.players.length > 1}
          onSubmit={(amount) => dispatch({ t: 'finalWager', by: who.id, amount })}
        />
      ) : (
        <Waiting state={state} done={ph.wagers} label="Warten auf die Einsätze der anderen …" />
      )}
    </div>
  )
}

function FinalWagerBox({ player: p, showName, onSubmit }: { player: Player; showName: boolean; onSubmit(n: number): void }) {
  const max = Math.max(0, p.score)
  const [amount, setAmount] = useState(Math.floor(max / 2 / 10) * 10)
  return (
    <div className="wager-box">
      <p>
        {showName && <b style={{ color: p.color }}>{p.name}: </b>}
        Wie viel setzt du? (0 – {max})
      </p>
      {max > 0 ? (
        <WagerInput value={amount} max={max} onChange={setAmount} />
      ) : (
        <p className="muted">Mit 0 Punkten kannst du nur 0 setzen – spiel trotzdem mit!</p>
      )}
      <button className="btn primary big" onClick={() => onSubmit(amount)}>
        {amount} Punkte setzen
      </button>
    </div>
  )
}

function FinalQuestion(props: GameProps) {
  const { state, dispatch } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'finalQuestion' }>
  const who = pendingHere(props, ph.answers, ph.wagers)
  const { needsHandoff, confirm } = useHandoff(who?.id, state.mode === 'local')
  const now = useNow(props.offset, state.mode === 'online')
  const q = finalQuestion(state)

  if (who && needsHandoff)
    return <Handoff name={who.name} color={who.color} onReady={confirm} text="Lies die Finalfrage und antworte geheim." />

  return (
    <div className="question-view">
      <QuestionCard q={q} final />
      {state.mode === 'online' && <TimerBar start={ph.deadline - 40000} end={ph.deadline} now={now} />}
      {who ? (
        <>
          {state.players.length > 1 && (
            <p className="hint">
              <b style={{ color: who.color }}>{who.name}</b>, deine Antwort (Einsatz {ph.wagers[who.id]}):
            </p>
          )}
          <Options options={state.final!.options} enabled onPick={(i) => dispatch({ t: 'finalAnswer', by: who.id, choice: i })} />
        </>
      ) : (
        <>
          <Options options={state.final!.options} enabled={false} />
          <Waiting state={state} done={ph.answers} label="Warten auf die anderen …" />
        </>
      )}
    </div>
  )
}

function FinalReveal(props: GameProps) {
  const { state, dispatch } = props
  const ph = state.phase as Extract<GameState['phase'], { kind: 'finalReveal' }>
  const q = finalQuestion(state)
  return (
    <div className="question-view">
      <QuestionCard q={q} final />
      <Options options={state.final!.options} enabled={false} correct={state.final!.correct} chosen={ph.log.map((l) => l.choice)} />
      <ResultLines state={state} log={ph.log} options={state.final!.options} />
      <Explanation q={q} />
      {(props.isHost || state.mode !== 'online') && (
        <button className="btn primary big" onClick={() => dispatch({ t: 'continue' })}>
          Zur Siegerehrung
        </button>
      )}
    </div>
  )
}

// ---------- Ende ----------

function GameOver(props: GameProps) {
  const { state, dispatch, isHost, onExit } = props
  const ranked = [...state.players].sort((a, b) => b.score - a.score)
  const solo = state.players.length === 1
  const top = ranked[0]
  return (
    <div className="center-col">
      <Confetti />
      <motion.h1 className="final-title" initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        {solo ? 'Geschafft!' : ranked.length > 1 && ranked[1].score === top.score ? 'Unentschieden!' : `${top.name} gewinnt!`}
      </motion.h1>
      {solo ? (
        <motion.div className="solo-score" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.3 }}>
          <AnimatedNumber value={top.score} /> Punkte
          <SoloBest score={top.score} />
        </motion.div>
      ) : (
        <div className="podium">
          {ranked.map((p, i) => (
            <motion.div
              key={p.id}
              className={`podium-row rank-${i + 1}`}
              style={{ ['--pc' as string]: p.color }}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + (ranked.length - i) * 0.25 }}
            >
              <span className="rank">{['🥇', '🥈', '🥉'][i] ?? `${i + 1}.`}</span>
              <span className="podium-name">{p.name}</span>
              <span className="podium-score">
                <AnimatedNumber value={p.score} />
              </span>
            </motion.div>
          ))}
        </div>
      )}
      <div className="row">
        {(isHost || state.mode !== 'online') && (
          <button className="btn primary big" onClick={() => dispatch({ t: 'restart' })}>
            Nochmal spielen
          </button>
        )}
        <button className="btn big" onClick={onExit}>
          Hauptmenü
        </button>
      </div>
      {!isHost && state.mode === 'online' && <p className="muted">Der Host kann eine neue Runde starten.</p>}
    </div>
  )
}

function SoloBest({ score }: { score: number }) {
  const [best] = useState(() => {
    const prev = Number(localStorage.getItem('gp-solo-best') ?? '-Infinity')
    if (score > prev) localStorage.setItem('gp-solo-best', String(score))
    return Number.isFinite(prev) ? prev : null
  })
  if (best === null) return <p className="muted small">Dein erster Rekord!</p>
  if (score > best) return <p className="new-record">Neuer Rekord! (vorher {best})</p>
  return <p className="muted small">Rekord: {best}</p>
}
