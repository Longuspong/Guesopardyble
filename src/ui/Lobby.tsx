import { motion } from 'framer-motion'
import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { CATEGORIES } from '../data'
import { MAX_PLAYERS } from '../game/engine'
import { joinUrl } from '../net/room'
import type { Action, CategoryId, GameState, Settings } from '../game/types'

export function SettingsPanel({
  settings,
  onChange,
  readOnly,
}: {
  settings: Settings
  onChange(s: Partial<Settings>): void
  readOnly?: boolean
}) {
  const random = settings.categories === 'random'
  const chosen = random ? [] : (settings.categories as CategoryId[])
  const toggle = (id: CategoryId) => {
    const next = chosen.includes(id) ? chosen.filter((c) => c !== id) : chosen.length < 6 ? [...chosen, id] : chosen
    onChange({ categories: next.length ? next : 'random' })
  }
  return (
    <fieldset className="settings" disabled={readOnly}>
      <legend>Einstellungen</legend>
      <div className="seg">
        <button className={random ? 'on' : ''} onClick={() => onChange({ categories: 'random' })}>
          Zufällige Kategorien
        </button>
        <button
          className={!random ? 'on' : ''}
          onClick={() => onChange({ categories: CATEGORIES.slice(0, settings.catCount).map((c) => c.id) })}
        >
          Selbst wählen
        </button>
      </div>
      {random ? (
        <label className="row-label">
          Anzahl Kategorien
          <span className="stepper">
            <button onClick={() => onChange({ catCount: Math.max(3, settings.catCount - 1) })}>−</button>
            <b>{settings.catCount}</b>
            <button onClick={() => onChange({ catCount: Math.min(6, settings.catCount + 1) })}>+</button>
          </span>
        </label>
      ) : (
        <div className="cat-chips">
          {CATEGORIES.map((c) => (
            <button key={c.id} className={`cat-chip ${chosen.includes(c.id) ? 'on' : ''}`} onClick={() => toggle(c.id)}>
              {c.icon} {c.name}
            </button>
          ))}
          <p className="muted small">{chosen.length}/6 gewählt</p>
        </div>
      )}
      <label className="row-label">
        „Doppelt oder nichts“-Felder
        <span className="stepper">
          <button onClick={() => onChange({ dailyDoubles: Math.max(0, settings.dailyDoubles - 1) })}>−</button>
          <b>{settings.dailyDoubles}</b>
          <button onClick={() => onChange({ dailyDoubles: Math.min(3, settings.dailyDoubles + 1) })}>+</button>
        </span>
      </label>
      <label className="row-label">
        Finalrunde
        <input type="checkbox" checked={settings.finalRound} onChange={(e) => onChange({ finalRound: e.target.checked })} />
      </label>
      <label className="row-label">
        Minuspunkte bei falscher Antwort
        <input type="checkbox" checked={settings.negative} onChange={(e) => onChange({ negative: e.target.checked })} />
      </label>
    </fieldset>
  )
}

/** Lobby für Solo und „ein Handy für alle“ */
export function OfflineLobby({
  state,
  dispatch,
  onStart,
  onBack,
}: {
  state: GameState
  dispatch(a: Action): void
  onStart(): void
  onBack(): void
}) {
  const solo = state.mode === 'solo'
  const duel = state.settings.format === 'duel'
  const addPlayer = () =>
    dispatch({ t: 'join', id: Math.random().toString(36).slice(2), name: `Spieler ${state.players.length + 1}` })

  useEffect(() => {
    if (state.players.length === 0) {
      dispatch({ t: 'join', id: 'p1', name: solo ? 'Du' : 'Spieler 1' })
      if (!solo) dispatch({ t: 'join', id: 'p2', name: 'Spieler 2' })
    }
  }, [state.players.length, solo, dispatch])

  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Zurück
      </button>
      <h1>{solo ? 'Allein spielen' : duel ? '⚔️ Duell auf einem Handy' : 'Ein Handy für alle'}</h1>
      {!solo && (
        <p className="muted">
          {duel
            ? 'Ihr wählt abwechselnd 6 Kategorien. In jeder Runde beantwortet erst der eine, dann der andere dieselben 3 Fragen.'
            : 'Ihr reicht das Handy weiter. Wer dran ist, wählt ein Feld und antwortet.'}
        </p>
      )}
      <div className="players-edit">
        {state.players.map((p) => (
          <div key={p.id} className="player-edit" style={{ ['--pc' as string]: p.color }}>
            <span className="dot" />
            <input
              value={p.name}
              maxLength={16}
              aria-label="Name"
              onChange={(e) => dispatch({ t: 'join', id: p.id, name: e.target.value })}
              onFocus={(e) => e.target.select()}
            />
            {!solo && state.players.length > 2 && (
              <button className="icon-btn" aria-label="Entfernen" onClick={() => dispatch({ t: 'kick', id: p.id })}>
                ✕
              </button>
            )}
          </div>
        ))}
        {!solo && !duel && state.players.length < MAX_PLAYERS && (
          <button className="btn" onClick={addPlayer}>
            + Spieler hinzufügen
          </button>
        )}
      </div>
      {!duel && <SettingsPanel settings={state.settings} onChange={(s) => dispatch({ t: 'settings', settings: s })} />}
      <button className="btn primary big" onClick={onStart}>
        {duel ? 'Duell starten' : 'Spiel starten'}
      </button>
    </div>
  )
}

export function QR({ text }: { text: string }) {
  const [src, setSrc] = useState('')
  useEffect(() => {
    QRCode.toDataURL(text, { margin: 1, width: 220, color: { dark: '#0b1d4d', light: '#ffffff' } }).then(setSrc)
  }, [text])
  return src ? <img className="qr" src={src} alt="QR-Code zum Beitreten" width={180} height={180} /> : <div className="qr" />
}

export function HostLobby({
  state,
  code,
  status,
  error,
  dispatch,
  onStart,
  onBack,
}: {
  state: GameState
  code: string
  status: string
  error: string | null
  dispatch(a: Action): void
  onStart(): void
  onBack(): void
}) {
  const url = joinUrl(code)
  const duel = state.settings.format === 'duel'
  const max = duel ? 2 : MAX_PLAYERS
  const [copied, setCopied] = useState(false)
  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Guesopardyble – Bibelquiz', text: `Komm in meinen Quiz-Raum: ${code}`, url })
        return
      } catch {
        /* abgebrochen */
      }
    }
    await navigator.clipboard?.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Raum schließen
      </button>
      <h1>{duel ? '⚔️ Duell-Raum' : 'Raum erstellt'}</h1>
      <div className="room-box">
        <div>
          <p className="muted small">Raum-Code</p>
          <motion.div className="big-code" initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
            {code}
          </motion.div>
          <button className="btn small" onClick={share}>
            {copied ? 'Link kopiert ✓' : 'Einladung teilen'}
          </button>
        </div>
        <QR text={url} />
      </div>
      <p className={`status ${status}`}>
        {status === 'open' ? '🟢 Bereit – Mitspieler können beitreten' : status === 'error' ? `🔴 ${error}` : '🟡 Verbinde …'}
      </p>
      <h2>
        Spieler ({state.players.length}/{max})
      </h2>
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
            {state.players[0].id !== p.id || state.settings.hostIsBoard ? (
              <button className="chip-x" aria-label={`${p.name} entfernen`} onClick={() => dispatch({ t: 'kick', id: p.id })}>
                ✕
              </button>
            ) : null}
          </motion.span>
        ))}
        {!state.players.length && <p className="muted">Noch niemand da …</p>}
      </div>
      {duel ? (
        <p className="muted center-text">
          {state.players.length < 2 ? 'Warte auf deinen Gegner …' : 'Ihr seid komplett – los geht’s!'}
        </p>
      ) : (
        <SettingsPanel settings={state.settings} onChange={(s) => dispatch({ t: 'settings', settings: s })} />
      )}
      <button
        className="btn primary big"
        disabled={duel ? state.players.length !== 2 : !state.players.length}
        onClick={onStart}
      >
        {duel ? 'Duell starten' : state.players.length < 2 ? 'Trotzdem starten' : 'Spiel starten'}
      </button>
    </div>
  )
}

export function ClientLobby({ state, me, onBack }: { state: GameState; me: string; onBack(): void }) {
  const s = state.settings
  return (
    <div className="screen">
      <button className="back" onClick={onBack}>
        ← Verlassen
      </button>
      <h1>Du bist drin! 🎉</h1>
      <p className="muted">Warte, bis der Host das Spiel startet …</p>
      <div className="chips">
        {state.players.map((p) => (
          <motion.span key={p.id} className="chip" style={{ ['--pc' as string]: p.color }} initial={{ scale: 0 }} animate={{ scale: 1 }}>
            {p.name}
            {p.id === me && ' (du)'}
          </motion.span>
        ))}
      </div>
      <motion.div className="pulse" animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: Infinity, duration: 1.6 }}>
        📖
      </motion.div>
      <p className="muted small">
        {s.format === 'duel'
          ? 'Duell: 6 Kategorien abwechselnd wählen, je 3 Fragen'
          : s.categories === 'random' ? `${s.catCount} zufällige Kategorien` : `${s.categories.length} gewählte Kategorien`}
        {s.format !== 'duel' && s.finalRound ? ' · mit Finale' : ''}
        {s.format !== 'duel' && s.negative ? ' · Minuspunkte' : ''}
      </p>
    </div>
  )
}
