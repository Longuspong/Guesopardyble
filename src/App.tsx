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
import type { GameState } from './game/types'
import { newRoomCode, normalizeCode } from './net/room'
import { Game } from './ui/Game'
import { ClientLobby, HostLobby, OfflineLobby } from './ui/Lobby'

type Screen =
  | { s: 'home' }
  | { s: 'offline'; mode: 'solo' | 'local'; resume: GameState | null }
  | { s: 'hostSetup' }
  | { s: 'host'; code: string; me: string | null; name: string; resume: GameState | null }
  | { s: 'join'; code: string }
  | { s: 'client'; code: string; name: string }

function initialScreen(): Screen {
  const join = new URLSearchParams(location.search).get('join')
  if (join) return { s: 'join', code: normalizeCode(join) }
  return { s: 'home' }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>(initialScreen)
  const home = () => {
    clearSaved()
    history.replaceState(null, '', location.pathname)
    setScreen({ s: 'home' })
  }

  switch (screen.s) {
    case 'home':
      return <Home go={setScreen} />
    case 'offline':
      return <OfflineGame key={screen.mode} mode={screen.mode} resume={screen.resume} onExit={home} />
    case 'hostSetup':
      return <HostSetup go={setScreen} onBack={home} />
    case 'host':
      return <HostGame {...screen} onExit={home} />
    case 'join':
      return <JoinScreen code={screen.code} go={setScreen} onBack={home} />
    case 'client':
      return <ClientGame code={screen.code} name={screen.name} onExit={home} />
  }
}

function Home({ go }: { go(s: Screen): void }) {
  const saved = loadSaved()
  const resumable = saved && !['lobby', 'gameOver'].includes(saved.state.phase.kind) ? saved : null
  const items: { icon: string; title: string; sub: string; onClick(): void }[] = [
    { icon: '🙋', title: 'Allein spielen', sub: 'Knack deinen Rekord', onClick: () => go({ s: 'offline', mode: 'solo', resume: null }) },
    {
      icon: '🛋️',
      title: 'Ein Handy für alle',
      sub: '2–6 Spieler, Handy wird weitergereicht',
      onClick: () => go({ s: 'offline', mode: 'local', resume: null }),
    },
    { icon: '📡', title: 'Raum erstellen', sub: 'Jeder mit eigenem Handy (bis 6)', onClick: () => go({ s: 'hostSetup' }) },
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
              ? go({ s: 'host', code: resumable.code, me: resumable.me ?? null, name: '', resume: resumable.state })
              : go({ s: 'offline', mode: resumable.state.mode as 'solo' | 'local', resume: resumable.state })
          }
        >
          ▶ Laufendes Spiel fortsetzen
        </button>
      )}
      <div className="menu-grid">
        {items.map((it, i) => (
          <motion.button
            key={it.title}
            className="menu-card"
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
        Elberfelder 1905
      </p>
    </div>
  )
}

function OfflineGame({ mode, resume, onExit }: { mode: 'solo' | 'local'; resume: GameState | null; onExit(): void }) {
  const { state, dispatch } = useOfflineGame(mode, resume)
  if (state.phase.kind === 'lobby')
    return <OfflineLobby state={state} dispatch={dispatch} onStart={() => dispatch(startAction())} onBack={onExit} />
  return <Game state={state} me={null} dispatch={dispatch} isHost onExit={onExit} />
}

function HostSetup({ go, onBack }: { go(s: Screen): void; onBack(): void }) {
  const [name, setName] = useState(savedName())
  const [plays, setPlays] = useState(true)
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>Raum erstellen</h1>
      <p className="muted">
        Dieses Gerät hält das Spiel. Die anderen treten mit ihrem Handy über Code oder QR bei – alle Geräte brauchen
        Internet.
      </p>
      <div className="seg">
        <button className={plays ? 'on' : ''} onClick={() => setPlays(true)}>
          📱 Ich spiele mit
        </button>
        <button className={!plays ? 'on' : ''} onClick={() => setPlays(false)}>
          📺 Nur Spielbrett (TV/Laptop)
        </button>
      </div>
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
          go({ s: 'host', code: newRoomCode(), me: plays ? playerId() : null, name: name.trim(), resume: null })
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
  resume,
  onExit,
}: {
  code: string
  me: string | null
  name: string
  resume: GameState | null
  onExit(): void
}) {
  const { state, dispatch, status, error } = useHostGame(code, me, name, resume)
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
  const { state, offset, status, error, send } = useClientGame(code, me, name)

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
  if (state.phase.kind === 'lobby') return <ClientLobby state={state} me={me} onBack={onExit} />
  return (
    <>
      {status !== 'open' && <div className="net-banner">Verbindung unterbrochen – verbinde neu …</div>}
      <Game state={state} me={me} dispatch={send} offset={offset} isHost={false} roomCode={code} onExit={onExit} />
    </>
  )
}
