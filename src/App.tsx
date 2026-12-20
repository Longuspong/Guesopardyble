import { motion } from 'framer-motion'
import { useState } from 'react'
import { QUESTIONS, CATEGORIES } from './data'
import {
  clearSaved,
  loadSaved,
  playerId,
  saveName,
  savedName,
  startAction,
  useClientGame,
  useHostGame,
  useOfflineGame,
} from './game/hooks'
import type { Action, Format, GameState } from './game/types'
import { HERZ_CARDS } from './herz/cards'
import { HerzClientLobby, HerzGame, HerzHostLobby, HerzOfflineLobby, HerzShell } from './herz/HerzGame'
import { clearHerz, herzStart, LOCAL_IDS, loadHerz, saveNames, useHerzHost, useHerzOffline } from './herz/hooks'
import type { HerzAction, HerzState } from './herz/types'
import { newRoomCode, normalizeCode } from './net/room'
import { Game } from './ui/Game'
import { ClientLobby, HostLobby, OfflineLobby } from './ui/Lobby'

type Screen =
  | { s: 'home' }
  | { s: 'offline'; mode: 'solo' | 'local'; format: Format; resume: GameState | null }
  | { s: 'duel' }
  | { s: 'hostSetup'; format: Format }
  | { s: 'host'; code: string; me: string | null; name: string; format: Format; resume: GameState | null }
  | { s: 'join'; code: string }
  | { s: 'client'; code: string; name: string }
  | { s: 'herzSetup' }
  | { s: 'herzOffline'; resume: HerzState | null }
  | { s: 'herzHostSetup' }
  | { s: 'herzHost'; code: string; me: string; name: string; resume: HerzState | null }

function initialScreen(): Screen {
  const join = new URLSearchParams(location.search).get('join')
  if (join) return { s: 'join', code: normalizeCode(join) }
  return { s: 'home' }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen)
  const home = () => {
    clearSaved()
    clearHerz()
    history.replaceState(null, '', location.pathname)
    setScreen({ s: 'home' })
  }

  switch (screen.s) {
    case 'home':
      return <Home go={setScreen} />
    case 'offline':
      return <OfflineGame key={screen.mode + screen.format} {...screen} onExit={home} />
    case 'duel':
      return <DuelSetup go={setScreen} onBack={home} />
    case 'hostSetup':
      return <HostSetup format={screen.format} go={setScreen} onBack={home} />
    case 'host':
      return <HostGame {...screen} onExit={home} />
    case 'join':
      return <JoinScreen code={screen.code} go={setScreen} onBack={home} />
    case 'client':
      return <ClientGame code={screen.code} name={screen.name} onExit={home} />
    case 'herzSetup':
      return (
        <HerzShell>
          <HerzSetup go={setScreen} onBack={home} />
        </HerzShell>
      )
    case 'herzOffline':
      return (
        <HerzShell>
          <HerzOffline resume={screen.resume} onExit={home} />
        </HerzShell>
      )
    case 'herzHostSetup':
      return (
        <HerzShell>
          <HerzHostSetup go={setScreen} onBack={() => setScreen({ s: 'herzSetup' })} />
        </HerzShell>
      )
    case 'herzHost':
      return (
        <HerzShell>
          <HerzHost {...screen} onExit={home} />
        </HerzShell>
      )
  }
}

function Home({ go }: { go(s: Screen): void }) {
  const saved = loadSaved()
  const resumable = saved && !['lobby', 'gameOver'].includes(saved.state.phase.kind) ? saved : null
  const herz = loadHerz()
  const herzResumable = herz && !['lobby', 'over'].includes(herz.state.phase.kind) ? herz : null
  const items: { icon: string; title: string; sub: string; onClick(): void }[] = [
    {
      icon: '⚔️',
      title: 'Duell',
      sub: '2 Spieler · 6 Kategorien abwechselnd wählen · ca. 10 Minuten',
      onClick: () => go({ s: 'duel' }),
    },
    {
      icon: '💞',
      title: 'Herzensfragen',
      sub: 'Für Ehepaare · Wie gut kennt ihr euch?',
      onClick: () => go({ s: 'herzSetup' }),
    },
    {
      icon: '🙋',
      title: 'Allein spielen',
      sub: 'Knack deinen Rekord',
      onClick: () => go({ s: 'offline', mode: 'solo', format: 'board', resume: null }),
    },
    {
      icon: '🛋️',
      title: 'Ein Handy für alle',
      sub: '2–6 Spieler, Handy wird weitergereicht',
      onClick: () => go({ s: 'offline', mode: 'local', format: 'board', resume: null }),
    },
    {
      icon: '📡',
      title: 'Raum erstellen',
      sub: 'Jeder mit eigenem Handy (bis 6)',
      onClick: () => go({ s: 'hostSetup', format: 'board' }),
    },
    { icon: '🔑', title: 'Raum beitreten', sub: 'Mit Code oder QR', onClick: () => go({ s: 'join', code: '' }) },
  ]
  return (
    <div className="screen home">
      <motion.div className="hero" initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <motion.div className="hero-icon" animate={{ rotate: [0, -6, 6, 0] }} transition={{ repeat: Infinity, duration: 4 }}>
          📖
        </motion.div>
        <h1 className="title">Guesopardyble</h1>
        <p className="subtitle">Das Bibel-Quiz im Show-Format</p>
      </motion.div>
      {resumable && (
        <button
          className="btn primary big"
          onClick={() =>
            resumable.code
              ? go({
                  s: 'host',
                  code: resumable.code,
                  me: resumable.me ?? null,
                  name: '',
                  format: resumable.state.settings.format,
                  resume: resumable.state,
                })
              : go({
                  s: 'offline',
                  mode: resumable.state.mode as 'solo' | 'local',
                  format: resumable.state.settings.format,
                  resume: resumable.state,
                })
          }
        >
          ▶ Laufendes Spiel fortsetzen
        </button>
      )}
      {herzResumable && (
        <button
          className="btn primary big herz-btn"
          onClick={() =>
            herzResumable.code && herzResumable.me
              ? go({ s: 'herzHost', code: herzResumable.code, me: herzResumable.me, name: '', resume: herzResumable.state })
              : go({ s: 'herzOffline', resume: herzResumable.state })
          }
        >
          💞 Herzensfragen fortsetzen
        </button>
      )}
      <div className="menu-grid">
        {items.map((it, i) => (
          <motion.button
            key={it.title}
            className={`menu-card ${i < 2 ? 'wide' : ''} ${it.icon === '💞' ? 'herz-card-btn' : ''}`}
            onClick={it.onClick}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="menu-icon">{it.icon}</span>
            <span className="menu-title">{it.title}</span>
            <span className="menu-sub">{it.sub}</span>
          </motion.button>
        ))}
      </div>
      <p className="muted small footer">
        {QUESTIONS.length} Fragen in {CATEGORIES.length} Kategorien · jede mit Bibelstelle · Zitate nach Luther 1912 und
        Elberfelder 1905 · {HERZ_CARDS.length} Herzensfragen
      </p>
    </div>
  )
}

function OfflineGame({
  mode,
  format,
  resume,
  onExit,
}: {
  mode: 'solo' | 'local'
  format: Format
  resume: GameState | null
  onExit(): void
}) {
  const { state, dispatch } = useOfflineGame(mode, format, resume)
  if (state.phase.kind === 'lobby')
    return <OfflineLobby state={state} dispatch={dispatch} onStart={() => dispatch(startAction())} onBack={onExit} />
  return <Game state={state} me={null} dispatch={dispatch} isHost onExit={onExit} />
}

function DuelSetup({ go, onBack }: { go(s: Screen): void; onBack(): void }) {
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>⚔️ Duell</h1>
      <ol className="rules">
        <li>Ihr wählt abwechselnd Kategorien, bis 6 feststehen.</li>
        <li>Pro Kategorie gibt es eine Runde mit 3 Fragen (100, 200, 300 Punkte) und je 20 Sekunden.</li>
        <li>Beide beantworten dieselben Fragen. Die Punkte siehst du erst nach der Runde.</li>
        <li>Bei Gleichstand gewinnt, wer für die richtigen Antworten weniger Zeit gebraucht hat.</li>
      </ol>
      <div className="menu-grid">
        <motion.button
          className="menu-card"
          whileTap={{ scale: 0.96 }}
          onClick={() => go({ s: 'offline', mode: 'local', format: 'duel', resume: null })}
        >
          <span className="menu-icon">📱</span>
          <span className="menu-title">Ein Handy</span>
          <span className="menu-sub">Ihr gebt das Handy pro Runde weiter</span>
        </motion.button>
        <motion.button className="menu-card" whileTap={{ scale: 0.96 }} onClick={() => go({ s: 'hostSetup', format: 'duel' })}>
          <span className="menu-icon">📱📱</span>
          <span className="menu-title">Zwei Handys</span>
          <span className="menu-sub">Raum erstellen, der andere tritt bei</span>
        </motion.button>
      </div>
      <p className="muted small center-text">Der andere öffnet auf seinem Handy „Raum beitreten“.</p>
    </div>
  )
}

function HostSetup({ format, go, onBack }: { format: Format; go(s: Screen): void; onBack(): void }) {
  const [name, setName] = useState(savedName())
  const [plays, setPlays] = useState(true)
  const duel = format === 'duel'
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>{duel ? 'Duell-Raum erstellen' : 'Raum erstellen'}</h1>
      <p className="muted">
        {duel
          ? 'Dein Gegner tritt mit seinem Handy über Code oder QR bei. Beide Handys brauchen Internet.'
          : 'Dieses Gerät hält das Spiel. Die anderen treten mit ihrem Handy über Code oder QR bei – alle Geräte brauchen Internet.'}
      </p>
      {!duel && <div className="seg">
        <button className={plays ? 'on' : ''} onClick={() => setPlays(true)}>
          📱 Ich spiele mit
        </button>
        <button className={!plays ? 'on' : ''} onClick={() => setPlays(false)}>
          📺 Nur Spielbrett (TV/Laptop)
        </button>
      </div>}
      {plays && (
        <label className="field">
          Dein Name
          <input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} placeholder="z. B. Anna" autoFocus />
        </label>
      )}
      <button
        className="btn primary big"
        disabled={plays && !name.trim()}
        onClick={() => {
          if (plays) saveName(name.trim())
          go({ s: 'host', code: newRoomCode(), me: plays ? playerId() : null, name: name.trim(), format, resume: null })
        }}
      >
        Raum öffnen
      </button>
    </div>
  )
}

function HostGame({
  code,
  me,
  name,
  format,
  resume,
  onExit,
}: {
  code: string
  me: string | null
  name: string
  format: Format
  resume: GameState | null
  onExit(): void
}) {
  const { state, dispatch, status, error } = useHostGame(code, me, name, format, resume)
  if (state.phase.kind === 'lobby')
    return (
      <HostLobby
        state={state}
        code={code}
        status={status}
        error={error}
        dispatch={dispatch}
        onStart={() => dispatch(startAction())}
        onBack={onExit}
      />
    )
  return (
    <>
      {status !== 'open' && <div className="net-banner">{status === 'error' ? `Verbindungsproblem: ${error}` : 'Verbinde …'}</div>}
      <Game state={state} me={me} dispatch={dispatch} isHost roomCode={code} onExit={onExit} />
    </>
  )
}

function JoinScreen({ code: initial, go, onBack }: { code: string; go(s: Screen): void; onBack(): void }) {
  const [code, setCode] = useState(initial)
  const [name, setName] = useState(savedName())
  const ok = code.length === 4 && name.trim().length > 0
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>Raum beitreten</h1>
      <form
        className="join-form"
        onSubmit={(e) => {
          e.preventDefault()
          if (!ok) return
          saveName(name.trim())
          go({ s: 'client', code, name: name.trim() })
        }}
      >
        <label className="field">
          Raum-Code
          <input
            className="code-input"
            value={code}
            inputMode="text"
            autoCapitalize="characters"
            autoComplete="off"
            placeholder="ABCD"
            onChange={(e) => setCode(normalizeCode(e.target.value))}
            autoFocus={!initial}
          />
        </label>
        <label className="field">
          Dein Name
          <input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} placeholder="z. B. Jonas" autoFocus={!!initial} />
        </label>
        <button className="btn primary big" disabled={!ok}>
          Beitreten
        </button>
      </form>
    </div>
  )
}

function ClientGame({ code, name, onExit }: { code: string; name: string; onExit(): void }) {
  const [me] = useState(playerId)
  const { state, offset, status, error, send } = useClientGame<GameState | HerzState, Action | HerzAction>(code, me, name)

  if (status === 'error' && (!state || state.phase.kind === 'lobby'))
    return (
      <div className="screen">
        <h1>Hat nicht geklappt 😕</h1>
        <p>{error}</p>
        <button className="btn primary big" onClick={onExit}>
          Zurück
        </button>
      </div>
    )
  if (!state)
    return (
      <div className="screen center">
        <motion.div className="pulse" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}>
          ⏳
        </motion.div>
        <p>Verbinde mit Raum {code} …</p>
        <button className="btn" onClick={onExit}>
          Abbrechen
        </button>
      </div>
    )
  if (!state.players.some((p) => p.id === me))
    return (
      <div className="screen">
        <h1>Nicht mehr im Raum</h1>
        <p className="muted">Der Host hat dich aus dem Raum entfernt.</p>
        <button className="btn primary big" onClick={onExit}>
          Zum Hauptmenü
        </button>
      </div>
    )
  const banner = status !== 'open' && <div className="net-banner">Verbindung unterbrochen – verbinde neu …</div>
  if ('game' in state && state.game === 'herz')
    return (
      <HerzShell>
        {banner}
        {state.phase.kind === 'lobby' ? (
          <HerzClientLobby state={state} onBack={onExit} />
        ) : (
          <HerzGame state={state} me={me} dispatch={send} isHost={false} onExit={onExit} />
        )}
      </HerzShell>
    )
  const quiz = state as GameState
  if (quiz.phase.kind === 'lobby') return <ClientLobby state={quiz} me={me} onBack={onExit} />
  return (
    <>
      {banner}
      <Game state={quiz} me={me} dispatch={send} offset={offset} isHost={false} roomCode={code} onExit={onExit} />
    </>
  )
}

// ---------- Herzensfragen ----------

function HerzSetup({ go, onBack }: { go(s: Screen): void; onBack(): void }) {
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <motion.div className="hero" initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <motion.div className="hero-icon" animate={{ scale: [1, 1.12, 1] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          💞
        </motion.div>
        <h1 className="title">Herzensfragen</h1>
        <p className="subtitle">Das Frage-Antwort-Spiel für Ehepaare</p>
      </motion.div>
      <p className="muted center-text">
        Ihr beantwortet dieselbe Frage – und tippt, was der andere sagt. Über Glauben, Bibel, Ehe, Erinnerungen und
        Träume, locker oder mit Tiefgang.
      </p>
      <div className="menu-grid">
        <motion.button className="menu-card" whileTap={{ scale: 0.96 }} onClick={() => go({ s: 'herzOffline', resume: null })}>
          <span className="menu-icon">📱</span>
          <span className="menu-title">Ein Handy</span>
          <span className="menu-sub">Zum Antworten kurz weitergeben</span>
        </motion.button>
        <motion.button className="menu-card" whileTap={{ scale: 0.96 }} onClick={() => go({ s: 'herzHostSetup' })}>
          <span className="menu-icon">📱📱</span>
          <span className="menu-title">Zwei Handys</span>
          <span className="menu-sub">Raum erstellen, Partner tritt bei</span>
        </motion.button>
      </div>
      <p className="muted small center-text">Der Partner öffnet auf seinem Handy „Raum beitreten“.</p>
    </div>
  )
}

function HerzOffline({ resume, onExit }: { resume: HerzState | null; onExit(): void }) {
  const { state, dispatch } = useHerzOffline(resume)
  if (state.phase.kind === 'lobby')
    return (
      <HerzOfflineLobby
        state={state}
        dispatch={dispatch}
        onBack={onExit}
        onStart={(names) => {
          saveNames(names)
          LOCAL_IDS.forEach((id, i) => dispatch({ t: 'join', id, name: names[i] }))
          dispatch(herzStart())
        }}
      />
    )
  return <HerzGame state={state} me={null} dispatch={dispatch} isHost onExit={onExit} />
}

function HerzHostSetup({ go, onBack }: { go(s: Screen): void; onBack(): void }) {
  const [name, setName] = useState(savedName())
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>💞 Raum für zwei</h1>
      <p className="muted">Dein Partner tritt mit seinem Handy über Code oder QR bei. Beide Handys brauchen Internet.</p>
      <label className="field">
        Dein Name
        <input value={name} maxLength={16} onChange={(e) => setName(e.target.value)} placeholder="z. B. Anna" autoFocus />
      </label>
      <button
        className="btn primary big"
        disabled={!name.trim()}
        onClick={() => {
          saveName(name.trim())
          go({ s: 'herzHost', code: newRoomCode(), me: playerId(), name: name.trim(), resume: null })
        }}
      >
        Raum öffnen
      </button>
    </div>
  )
}

function HerzHost({
  code,
  me,
  name,
  resume,
  onExit,
}: {
  code: string
  me: string
  name: string
  resume: HerzState | null
  onExit(): void
}) {
  const { state, dispatch, status, error } = useHerzHost(code, me, name, resume)
  if (state.phase.kind === 'lobby')
    return (
      <HerzHostLobby
        state={state}
        code={code}
        status={status}
        error={error}
        dispatch={dispatch}
        onStart={() => dispatch(herzStart())}
        onBack={onExit}
      />
    )
  return (
    <>
      {status !== 'open' && <div className="net-banner">{status === 'error' ? `Verbindungsproblem: ${error}` : 'Verbinde …'}</div>}
      <HerzGame state={state} me={me} dispatch={dispatch} isHost onExit={onExit} />
    </>
  )
}
