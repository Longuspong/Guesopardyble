import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useId, useState } from 'react'
import { joinUrl } from '../net/room'
import { Confetti, Handoff } from '../ui/common'
import { LETTERS } from '../ui/helpers'
import { QR } from '../ui/Lobby'
import { isMuted, play, setMuted, vibrate } from '../ui/sfx'
import { CLOSING_VERSE, HERZ_BY_ID, HERZ_CARDS, THEME_BY_ID, THEMES } from './cards'
import { currentCard, isChoice, LENGTHS, partnerOf, percentMessage, teamScore } from './engine'
import type { HerzAction, HerzCard, HerzPlayer, HerzSettings, HerzState, HerzValue, Judgment } from './types'

type Dispatch = (a: HerzAction) => void

/** färbt die ganze Seite in Rosé, solange Herzensfragen offen ist */
export function HerzShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.add('herz')
    return () => document.documentElement.classList.remove('herz')
  }, [])
  return <>{children}</>
}

export function HeartMeter({ percent, size = 120 }: { percent: number; size?: number }) {
  const path = 'M50 88 C20 66 4 50 4 30 A22 22 0 0 1 50 18 A22 22 0 0 1 96 30 C96 50 80 66 50 88 Z'
  const h = (Math.max(0, Math.min(100, percent)) / 100) * 84
  const id = useId().replace(/:/g, '')
  return (
    <svg className="heart-meter" width={size} height={size} viewBox="0 0 100 92" aria-label={`${percent} Prozent`}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={path} />
        </clipPath>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9fbf" />
          <stop offset="1" stopColor="#e2386f" />
        </linearGradient>
      </defs>
      <path d={path} fill="rgba(255,255,255,0.1)" />
      <g clipPath={`url(#${id}-clip)`}>
        <motion.rect
          x="0"
          width="100"
          fill={`url(#${id}-fill)`}
          initial={{ y: 90, height: 2 }}
          animate={{ y: 90 - h, height: h + 2 }}
          transition={{ type: 'spring', stiffness: 60, damping: 14 }}
        />
      </g>
      <path d={path} fill="none" stroke="#ffb3cb" strokeWidth="2.5" />
    </svg>
  )
}

function poolSize(s: HerzSettings) {
  return HERZ_CARDS.filter((c) => s.themes.includes(c.theme) && (s.depth === 'mix' || c.depth === s.depth)).length
}

export function HerzSettingsPanel({
  settings,
  onChange,
  readOnly,
}: {
  settings: HerzSettings
  onChange(s: Partial<HerzSettings>): void
  readOnly?: boolean
}) {
  const toggle = (id: HerzSettings['themes'][number]) => {
    const has = settings.themes.includes(id)
    if (has && settings.themes.length === 1) return
    onChange({ themes: has ? settings.themes.filter((t) => t !== id) : [...settings.themes, id] })
  }
  const n = poolSize(settings)
  return (
    <fieldset className="settings" disabled={readOnly}>
      <h2>Tiefe</h2>
      <div className="seg">
        {(
          [
            ['locker', '😊 Locker'],
            ['mix', '🎲 Gemischt'],
            ['tief', '💬 Tiefgang'],
          ] as const
        ).map(([v, label]) => (
          <button key={v} type="button" className={settings.depth === v ? 'on' : ''} onClick={() => onChange({ depth: v })}>
            {label}
          </button>
        ))}
      </div>
      <h2>Themen</h2>
      <div className="cat-chips">
        {THEMES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`cat-chip ${settings.themes.includes(t.id) ? 'on' : ''}`}
            onClick={() => toggle(t.id)}
          >
            {t.icon} {t.name}
          </button>
        ))}
      </div>
      <h2>Anzahl Karten</h2>
      <div className="seg">
        {LENGTHS.map((l) => (
          <button key={l} type="button" className={settings.length === l ? 'on' : ''} onClick={() => onChange({ length: l })}>
            {l} Karten
          </button>
        ))}
      </div>
      <p className="muted small">
        {n === 0
          ? 'Für diese Auswahl gibt es keine Karten – wähle mehr Themen oder eine andere Tiefe.'
          : `${n} passende Karten${n < settings.length ? ` – ihr spielt alle ${n}` : ''}`}
      </p>
    </fieldset>
  )
}

function Rules() {
  return (
    <ol className="rules">
      <li>Jede Karte stellt euch beiden dieselbe Frage.</li>
      <li>Jeder antwortet für sich – und tippt dann, was der andere geantwortet hat.</li>
      <li>Dann deckt ihr gemeinsam auf. Bei freien Antworten entscheidet der, um den es geht: Volltreffer, fast oder daneben.</li>
      <li>Ihr spielt als Team – je besser ihr euch kennt, desto voller wird das Herz.</li>
    </ol>
  )
}

export function HerzOfflineLobby({
  state,
  dispatch,
  onStart,
  onBack,
}: {
  state: HerzState
  dispatch: Dispatch
  onStart(names: [string, string]): void
  onBack(): void
}) {
  const [names, setNames] = useState<[string, string]>(() => {
    const [a, b] = state.players
    const clean = (p?: HerzPlayer) => (p && !/^Partner \d$/.test(p.name) ? p.name : '')
    return [clean(a), clean(b)]
  })
  const ok = names.every((n) => n.trim()) && poolSize(state.settings) > 0
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>💞 Herzensfragen</h1>
      <Rules />
      <p className="muted small">Ihr spielt auf einem Handy und gebt es zum Antworten kurz weiter.</p>
      <div className="players-edit">
        {state.players.map((p, i) => (
          <div key={p.id} className="player-edit" style={{ ['--pc' as string]: p.color }}>
            <span className="dot" />
            <input
              value={names[i]}
              maxLength={16}
              placeholder={i === 0 ? 'Dein Name' : 'Name deines Partners'}
              onChange={(e) => {
                const n: [string, string] = [...names]
                n[i] = e.target.value
                setNames(n)
              }}
            />
          </div>
        ))}
      </div>
      <HerzSettingsPanel settings={state.settings} onChange={(s) => dispatch({ t: 'settings', settings: s })} />
      <button className="btn primary big" disabled={!ok} onClick={() => onStart([names[0].trim(), names[1].trim()])}>
        Los geht’s 💞
      </button>
    </div>
  )
}

export function HerzHostLobby({
  state,
  code,
  status,
  error,
  dispatch,
  onStart,
  onBack,
}: {
  state: HerzState
  code: string
  status: string
  error: string | null
  dispatch: Dispatch
  onStart(): void
  onBack(): void
}) {
  const url = joinUrl(code)
  const partner = state.players[1]
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Herzensfragen', text: `Spiel Herzensfragen mit mir – Code ${code}`, url })
        return
      } catch {
        /* abgebrochen */
      }
    }
    await navigator.clipboard?.writeText(url)
  }
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Raum schließen
      </button>
      <h1>💞 Herzensfragen</h1>
      <div className="room-box">
        <div>
          <p className="muted small">Raum-Code</p>
          <motion.div className="big-code" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
            {code}
          </motion.div>
          <button className="btn small" onClick={share}>
            Einladung teilen
          </button>
        </div>
        <QR text={url} />
      </div>
      <p className={`status ${status}`}>
        {status === 'open' ? '🟢 Bereit' : status === 'error' ? `🔴 ${error}` : '🟡 Verbinde …'}
      </p>
      <div className="chips">
        {state.players.map((p) => (
          <motion.span
            key={p.id}
            className={`chip ${p.connected ? '' : 'pending'}`}
            style={{ ['--pc' as string]: p.color }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {p.name}
            {p.id !== state.players[0].id && (
              <button className="chip-x" aria-label={`${p.name} entfernen`} onClick={() => dispatch({ t: 'kick', id: p.id })}>
                ✕
              </button>
            )}
          </motion.span>
        ))}
      </div>
      <p className="muted center-text">
        {partner ? `${partner.name} ist da – schön!` : 'Dein Partner öffnet „Raum beitreten“ und gibt den Code ein …'}
      </p>
      <HerzSettingsPanel settings={state.settings} onChange={(s) => dispatch({ t: 'settings', settings: s })} />
      <button className="btn primary big" disabled={!partner || poolSize(state.settings) === 0} onClick={onStart}>
        Los geht’s 💞
      </button>
    </div>
  )
}

export function HerzClientLobby({ state, onBack }: { state: HerzState; onBack(): void }) {
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Verlassen
      </button>
      <h1>💞 Herzensfragen</h1>
      <div className="chips">
        {state.players.map((p) => (
          <motion.span key={p.id} className="chip" style={{ ['--pc' as string]: p.color }} initial={{ scale: 0 }} animate={{ scale: 1 }}>
            {p.name}
          </motion.span>
        ))}
      </div>
      <Rules />
      <motion.div className="pulse" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
        💞
      </motion.div>
      <p className="muted center-text">{state.players[0]?.name} wählt gerade die Themen und startet gleich.</p>
      <HerzSettingsPanel settings={state.settings} onChange={() => {}} readOnly />
    </div>
  )
}

// ---------- Spiel ----------

interface GameProps {
  state: HerzState
  /** online: eigene Spieler-ID; lokal: null */
  me: string | null
  dispatch: Dispatch
  isHost: boolean
  onExit(): void
}

export function HerzGame(props: GameProps) {
  const { state, isHost, onExit, dispatch } = props
  const [menu, setMenu] = useState(false)
  const [muted, setMute] = useState(isMuted)
  const ph = state.phase
  const { percent } = teamScore(state)
  return (
    <div className="game herz-game">
      <div className="topbar">
        <span className="logo-small">💞 Herzensfragen</span>
        {ph.kind !== 'over' && (
          <span className="herz-progress">
            Karte {Math.min(state.index + 1, state.deck.length)}/{state.deck.length}
          </span>
        )}
        <span className="spacer" />
        {ph.kind !== 'over' && state.history.length > 0 && (
          <span className="herz-mini">
            <HeartMeter percent={percent} size={30} /> {percent} %
          </span>
        )}
        <button className="icon-btn" aria-label="Menü" onClick={() => setMenu(!menu)}>
          ☰
        </button>
        {menu && (
          <div className="menu" onClick={() => setMenu(false)}>
            <button
              onClick={() => {
                setMuted(!muted)
                setMute(!muted)
              }}
            >
              {muted ? '🔇 Ton an' : '🔊 Ton aus'}
            </button>
            {isHost && ph.kind !== 'over' && <button onClick={() => dispatch({ t: 'end' })}>🏁 Jetzt auswerten</button>}
            <button onClick={onExit}>🚪 Zum Hauptmenü</button>
          </div>
        )}
      </div>
      <div className="stage">
        <AnimatePresence mode="wait">
          {ph.kind === 'play' && <PlayView key={`play-${state.index}`} {...props} />}
          {ph.kind === 'reveal' && <RevealView key={`reveal-${state.index}`} {...props} />}
          {ph.kind === 'over' && <OverView key="over" {...props} />}
        </AnimatePresence>
      </div>
    </div>
  )
}

function CardFace({ card, children }: { card: HerzCard; children?: React.ReactNode }) {
  const theme = THEME_BY_ID.get(card.theme)!
  return (
    <motion.div
      className={`herz-card ${card.depth}`}
      initial={{ rotateY: 90, opacity: 0 }}
      animate={{ rotateY: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16 }}
    >
      <div className="herz-card-meta">
        <span>
          {theme.icon} {theme.name}
        </span>
        {card.depth === 'tief' && <span className="depth-badge">💬 Tiefgang</span>}
      </div>
      <p className="herz-q">{card.q}</p>
      {children}
    </motion.div>
  )
}

function PlayView({ state, me, dispatch }: GameProps) {
  const ph = state.phase
  const card = currentCard(state, HERZ_BY_ID)!
  const answers = ph.kind === 'play' ? ph.answers : {}
  const local = state.mode === 'local'
  // wer ist an diesem Gerät dran?
  const actor = local ? state.players.find((p) => !answers[p.id]) : state.players.find((p) => p.id === me)
  const [ready, setReady] = useState<string | null>(null)

  if (!actor || answers[actor.id]) {
    const waitingFor = state.players.filter((p) => !answers[p.id])
    return (
      <motion.div className="center-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <CardFace card={card} />
        <motion.div className="pulse" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.4 }}>
          💌
        </motion.div>
        <p className="muted center-text">
          Deine Antwort ist versiegelt. Warte auf {waitingFor.map((p) => p.name).join(' und ') || 'die Auflösung'} …
        </p>
      </motion.div>
    )
  }

  const partner = partnerOf(state, actor.id)!
  if (local && ready !== actor.id)
    return (
      <Handoff
        key={actor.id}
        name={actor.name}
        color={actor.color}
        text={`${partner.name} schaut bitte kurz weg 🙈`}
        onReady={() => setReady(actor.id)}
      />
    )

  return (
    <motion.div className="center-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <AnswerForm
        key={actor.id}
        card={card}
        actor={actor}
        partner={partner}
        onSubmit={(own, guess) => {
          play('pick')
          vibrate(30)
          dispatch({ t: 'submit', by: actor.id, own, guess })
        }}
      />
    </motion.div>
  )
}

function AnswerForm({
  card,
  actor,
  partner,
  onSubmit,
}: {
  card: HerzCard
  actor: HerzPlayer
  partner: HerzPlayer
  onSubmit(own: HerzValue, guess: HerzValue): void
}) {
  const [step, setStep] = useState<0 | 1>(0)
  const [own, setOwn] = useState<HerzValue | null>(null)
  const [guess, setGuess] = useState<HerzValue | null>(null)
  const value = step === 0 ? own : guess
  const set = step === 0 ? setOwn : setGuess
  const filled = value !== null && (typeof value === 'number' || value.trim() !== '')
  const who = step === 0 ? actor : partner

  return (
    <CardFace card={card}>
      <motion.div key={step} className="herz-step" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <p className="herz-prompt" style={{ color: who.color }}>
          {step === 0 ? `${actor.name}, was antwortest du?` : `Und was antwortet ${partner.name}?`}
        </p>
        {isChoice(card) ? (
          <div className="options">
            {card.options!.map((o, i) => (
              <button key={i} className={`option ${value === i ? 'chosen' : ''}`} onClick={() => set(i)}>
                <span className="opt-letter">{LETTERS[i]}</span>
                {o}
              </button>
            ))}
          </div>
        ) : (
          <textarea
            className="herz-input"
            rows={2}
            maxLength={120}
            value={typeof value === 'string' ? value : ''}
            placeholder={step === 0 ? 'Deine Antwort …' : `Dein Tipp für ${partner.name} …`}
            onChange={(e) => set(e.target.value)}
            autoFocus
          />
        )}
        <div className="row">
          {step === 1 && (
            <button className="btn" onClick={() => setStep(0)}>
              ← Zurück
            </button>
          )}
          <button
            className="btn primary"
            disabled={!filled}
            onClick={() => (step === 0 ? setStep(1) : onSubmit(own!, guess!))}
          >
            {step === 0 ? 'Weiter' : 'Versiegeln 💌'}
          </button>
        </div>
      </motion.div>
    </CardFace>
  )
}

function shown(card: HerzCard, v: HerzValue | undefined) {
  if (v === undefined) return '–'
  return typeof v === 'number' ? (card.options?.[v] ?? '–') : v
}

const VERDICT: Record<Judgment, { icon: string; label: string; cls: string }> = {
  2: { icon: '💞', label: 'Volltreffer', cls: 'hit' },
  1: { icon: '🙂', label: 'Fast', cls: 'near' },
  0: { icon: '🙈', label: 'Daneben', cls: 'miss' },
}

function RevealView({ state, me, dispatch }: GameProps) {
  const ph = state.phase
  const card = currentCard(state, HERZ_BY_ID)!
  if (ph.kind !== 'reveal') return null
  const local = state.mode === 'local'
  const allJudged = state.players.every((p) => p.id in ph.judgments)
  const sumNow = Object.values(ph.judgments).reduce<number>((a, b) => a + b, 0)

  return (
    <motion.div className="center-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <CardFace card={card} />
      {state.players.map((p, i) => {
        const partner = partnerOf(state, p.id)!
        const j = ph.judgments[p.id] as Judgment | undefined
        const canJudge = local || me === p.id
        return (
          <motion.div
            key={p.id}
            className={`herz-pair ${j !== undefined ? VERDICT[j].cls : ''}`}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.5 }}
          >
            <div className="herz-pair-row">
              <span className="herz-who" style={{ color: p.color }}>
                {p.name}
              </span>
              <span className="herz-ans">{shown(card, ph.answers[p.id]?.own)}</span>
            </div>
            <div className="herz-pair-row">
              <span className="herz-who small" style={{ color: partner.color }}>
                Tipp von {partner.name}
              </span>
              <span className="herz-ans guess">{shown(card, ph.answers[partner.id]?.guess)}</span>
            </div>
            {j !== undefined ? (
              <motion.div className="herz-verdict" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                {VERDICT[j].icon} {VERDICT[j].label}
                {!isChoice(card) && canJudge && (
                  <button className="link" onClick={() => dispatch({ t: 'judge', by: p.id, value: j === 2 ? 1 : j === 1 ? 0 : 2 })}>
                    ändern
                  </button>
                )}
              </motion.div>
            ) : canJudge ? (
              <div className="herz-judge">
                <p className="small">
                  {local ? `${p.name}, ` : ''}hat {partner.name} dich richtig eingeschätzt?
                </p>
                <div className="row">
                  {([2, 1, 0] as Judgment[]).map((v) => (
                    <button
                      key={v}
                      className={`btn judge-${VERDICT[v].cls}`}
                      onClick={() => {
                        if (v === 2) play('correct')
                        vibrate(v === 2 ? [30, 40, 30] : 20)
                        dispatch({ t: 'judge', by: p.id, value: v })
                      }}
                    >
                      {VERDICT[v].icon} {VERDICT[v].label}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <p className="muted small">{p.name} bewertet gerade …</p>
            )}
          </motion.div>
        )
      })}
      {allJudged && sumNow === 4 && <MiniHearts />}
      {(card.impulse || card.verse) && (
        <motion.div className="herz-impulse" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
          {card.impulse && <p>💬 {card.impulse}</p>}
          {card.verse && (
            <blockquote>
              „{card.verse.text}“ <cite>{card.verse.ref} (Luther 1912)</cite>
            </blockquote>
          )}
        </motion.div>
      )}
      <button className="btn primary big" disabled={!allJudged} onClick={() => dispatch({ t: 'next' })}>
        {state.index + 1 >= state.deck.length ? 'Auswertung 💞' : 'Nächste Karte →'}
      </button>
    </motion.div>
  )
}

function MiniHearts() {
  return (
    <div className="mini-hearts" aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <motion.span
          key={i}
          initial={{ y: 0, opacity: 1, x: 0 }}
          animate={{ y: -160 - (i % 3) * 40, opacity: 0, x: (i - 4.5) * 22 }}
          transition={{ duration: 1.6, delay: i * 0.05 }}
        >
          💗
        </motion.span>
      ))}
    </div>
  )
}

function OverView({ state, isHost, dispatch, onExit }: GameProps) {
  const { score, max, percent } = teamScore(state)
  const hits = state.history.reduce((n, h) => n + Object.values(h.judgments).filter((j) => j === 2).length, 0)
  const both = state.history.filter((h) => Object.values(h.judgments).every((j) => j === 2))
  useEffect(() => {
    play('win')
  }, [])
  return (
    <motion.div className="center-col herz-over" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      {percent >= 70 && <Confetti count={60} />}
      <h1>{state.players.map((p) => p.name).join(' & ')}</h1>
      <HeartMeter percent={percent} size={180} />
      <div className="herz-percent">{percent} %</div>
      <p className="herz-message">{percentMessage(percent)}</p>
      <p className="muted">
        {state.history.length} Karten · {hits} Volltreffer · {score} von {max} Herzpunkten
      </p>
      {both.length > 0 && (
        <div className="herz-impulse">
          <p>💞 Hier wart ihr euch beide einig:</p>
          <ul>
            {both.slice(0, 5).map((h) => (
              <li key={h.cardId}>{HERZ_BY_ID.get(h.cardId)?.q}</li>
            ))}
          </ul>
        </div>
      )}
      <blockquote className="herz-verse">
        „{CLOSING_VERSE.text}“ <cite>{CLOSING_VERSE.ref} (Luther 1912)</cite>
      </blockquote>
      <div className="row">
        {isHost && (
          <button className="btn primary" onClick={() => dispatch({ t: 'restart' })}>
            Nochmal spielen
          </button>
        )}
        <button className="btn" onClick={onExit}>
          Hauptmenü
        </button>
      </div>
      {!isHost && <p className="muted small">{state.players[0]?.name} kann eine neue Runde starten.</p>}
    </motion.div>
  )
}
