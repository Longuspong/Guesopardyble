import Peer, { type DataConnection } from 'peerjs'

/**
 * Handy-zu-Handy-Verbindung per WebRTC (PeerJS).
 * Das Host-Gerät hält den Spielstand und entscheidet alles (auch wer zuerst gebuzzert hat).
 * Der öffentliche PeerJS-Server wird nur zum Verbindungsaufbau gebraucht, danach laufen die Daten direkt.
 */

const PREFIX = 'guesopardyble-v1-'
const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function newRoomCode() {
  let s = ''
  for (let i = 0; i < 4; i++) s += ALPHABET[Math.floor(Math.random() * ALPHABET.length)]
  return s
}

export function joinUrl(code: string) {
  return `${location.origin}${location.pathname}?join=${code}`
}

export function normalizeCode(code: string) {
  return code.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4)
}

export type ToHost<A> = { type: 'hello'; playerId: string; name: string } | { type: 'action'; action: A }

export type ToClient<S> =
  | { type: 'state'; state: S; now: number }
  | { type: 'reject'; reason: string }

export interface HostHandlers<A> {
  onHello(playerId: string, name: string): string | null
  onAction(playerId: string, action: A): void
  onDisconnect(playerId: string): void
  onStatus?(status: 'connecting' | 'open' | 'error', detail?: string): void
}

/** Host-Seite eines Raums. S = Spielstand, A = Aktionen der Spieler */
export class HostRoom<S, A> {
  peer: Peer | null = null
  private conns = new Map<DataConnection, string | null>()
  private closed = false
  private h: HostHandlers<A>
  code: string

  constructor(code: string, h: HostHandlers<A>) {
    this.code = code
    this.h = h
    this.open(0)
  }

  private open(attempt: number) {
    if (this.closed) return
    this.h.onStatus?.('connecting')
    const peer = new Peer(PREFIX + this.code)
    this.peer = peer
    peer.on('open', () => this.h.onStatus?.('open'))
    peer.on('connection', (conn) => this.accept(conn))
    peer.on('disconnected', () => {
      if (!this.closed) setTimeout(() => !peer.destroyed && peer.reconnect(), 1000)
    })
    peer.on('error', (err) => {
      const type = (err as { type?: string }).type
      if (type === 'unavailable-id' && attempt < 8) {
        // ID ist nach einem Neuladen noch kurz belegt
        peer.destroy()
        setTimeout(() => this.open(attempt + 1), 2000)
        return
      }
      if (type === 'peer-unavailable') return
      this.h.onStatus?.('error', type ?? String(err))
    })
  }

  private accept(conn: DataConnection) {
    this.conns.set(conn, null)
    conn.on('data', (raw) => {
      const msg = raw as ToHost<A>
      if (msg.type === 'hello') {
        const reject = this.h.onHello(msg.playerId, msg.name)
        if (reject) {
          conn.send({ type: 'reject', reason: reject } satisfies ToClient<S>)
          setTimeout(() => conn.close(), 500)
          return
        }
        this.conns.set(conn, msg.playerId)
      } else if (msg.type === 'action') {
        const id = this.conns.get(conn)
        if (id) this.h.onAction(id, msg.action)
      }
    })
    const drop = () => {
      const id = this.conns.get(conn)
      this.conns.delete(conn)
      if (id && ![...this.conns.values()].includes(id)) this.h.onDisconnect(id)
    }
    conn.on('close', drop)
    conn.on('error', drop)
  }

  broadcast(state: S) {
    const msg: ToClient<S> = { type: 'state', state, now: Date.now() }
    for (const [conn, id] of this.conns) if (id && conn.open) conn.send(msg)
  }

  close() {
    this.closed = true
    this.peer?.destroy()
  }
}

export interface ClientHandlers<S> {
  onState(state: S, hostNow: number): void
  onReject(reason: string): void
  onStatus(status: 'connecting' | 'open' | 'lost' | 'error', detail?: string): void
}

export class ClientRoom<S, A> {
  private peer: Peer
  private conn: DataConnection | null = null
  private closed = false
  private retry = 0
  private h: ClientHandlers<S>
  private code: string
  private playerId: string
  private name: string

  constructor(code: string, playerId: string, name: string, h: ClientHandlers<S>) {
    this.code = code
    this.playerId = playerId
    this.name = name
    this.h = h
    this.peer = new Peer()
    this.h.onStatus('connecting')
    this.peer.on('open', () => this.connect())
    this.peer.on('error', (err) => {
      const type = (err as { type?: string }).type
      if (type === 'peer-unavailable') {
        if (this.retry < 3) return this.scheduleRetry()
        this.h.onStatus('error', 'Raum nicht gefunden. Stimmt der Code?')
        return
      }
      this.h.onStatus('error', type ?? String(err))
    })
    this.peer.on('disconnected', () => {
      if (!this.closed) setTimeout(() => !this.peer.destroyed && this.peer.reconnect(), 1000)
    })
  }

  private connect() {
    if (this.closed) return
    const conn = this.peer.connect(PREFIX + this.code, { reliable: true })
    this.conn = conn
    conn.on('open', () => {
      this.retry = 0
      this.h.onStatus('open')
      conn.send({ type: 'hello', playerId: this.playerId, name: this.name } satisfies ToHost<A>)
    })
    conn.on('data', (raw) => {
      const msg = raw as ToClient<S>
      if (msg.type === 'state') this.h.onState(msg.state, msg.now)
      else if (msg.type === 'reject') {
        this.closed = true
        this.h.onReject(msg.reason)
      }
    })
    conn.on('close', () => {
      if (this.closed) return
      this.h.onStatus('lost')
      this.scheduleRetry()
    })
  }

  private scheduleRetry() {
    if (this.closed) return
    this.retry++
    setTimeout(() => this.connect(), Math.min(5000, 800 * this.retry))
  }

  send(action: A) {
    if (this.conn?.open) this.conn.send({ type: 'action', action } satisfies ToHost<A>)
  }

  close() {
    this.closed = true
    this.peer.destroy()
  }
}
