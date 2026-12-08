import Peer from 'peerjs';

const PEER_PREFIX = 'arcadehub-ace-tennis-';
const BC_PREFIX = 'arcadehub_tennis_room_';

const PEER_CONFIG = {
  debug: 0,
  config: {
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' },
      { urls: 'stun:stun2.l.google.com:19302' }
    ]
  }
};

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 4; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `ACE-${suffix}`;
}

export function normalizeRoomCode(raw) {
  if (!raw) return '';
  const str = String(raw).trim();
  // Try extracting ?room=... from a pasted URL or hash
  const match = str.match(/[?&#]room=([A-Za-z0-9_-]{3,24})/i);
  const candidate = match ? match[1] : str;
  const cleaned = candidate.toUpperCase().replace(/[^A-Z0-9-]/g, '');
  if (cleaned.length < 3 || cleaned.length > 20) return '';
  return cleaned;
}

export function getRoomCodeFromLocation() {
  const hash = window.location.hash || '';
  const search = window.location.search || '';
  return normalizeRoomCode(hash) || normalizeRoomCode(search) || '';
}

export function buildInviteUrl(roomCode) {
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}#game/tennis?room=${encodeURIComponent(roomCode)}`;
}

function toPeerId(roomCode) {
  return `${PEER_PREFIX}${roomCode.toLowerCase().replace(/[^a-z0-9-]/g, '')}`;
}

/**
 * Dual-transport real-time 1v1 room session:
 * - Cross-device / internet: PeerJS WebRTC DataChannel
 * - Same-browser multi-tab fallback/accelerator: BroadcastChannel
 */
export class TennisRoomSession {
  constructor({ role, roomCode, playerName, onStatus, onMessage }) {
    this.role = role; // 'host' | 'guest'
    this.roomCode = roomCode;
    this.playerName = playerName || (role === 'host' ? 'Host' : 'Challenger');
    this.onStatus = onStatus || (() => {});
    this.onMessage = onMessage || (() => {});

    this.destroyed = false;
    this.connected = false;
    this.transport = null; // 'rtc' | 'local'
    this.peer = null;
    this.conn = null;
    this.bc = null;
    this.connectTimer = null;
    this.opponentName = role === 'host' ? 'Friend' : 'Host';

    this.start();
  }

  start() {
    this.setupBroadcastChannel();
    this.setupPeerJS();

    if (this.role === 'guest') {
      this.onStatus('connecting', {
        roomCode: this.roomCode,
        message: `Joining ${this.roomCode}...`
      });
      this.connectTimer = setTimeout(() => {
        if (!this.connected && !this.destroyed) {
          this.onStatus('error', {
            roomCode: this.roomCode,
            message: 'Room not found or host offline. Check the invite link and try again.'
          });
          this.destroy(false);
        }
      }, 15000);
    } else {
      this.onStatus('waiting', {
        roomCode: this.roomCode,
        message: 'Waiting for your friend to open the invite link...'
      });
    }
  }

  setupBroadcastChannel() {
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      this.bc = new BroadcastChannel(`${BC_PREFIX}${this.roomCode}`);
      this.bc.onmessage = (ev) => {
        if (this.destroyed) return;
        const msg = ev.data;
        if (!msg || typeof msg !== 'object') return;
        if (msg._from === this.role) return;

        if (this.role === 'host' && msg.type === 'bc_join' && !this.connected) {
          this.transport = 'local';
          this.connected = true;
          this.opponentName = msg.name || 'Friend';
          this.bc.postMessage({ _from: 'host', type: 'bc_accept', name: this.playerName });
          this.onStatus('connected', {
            roomCode: this.roomCode,
            opponentName: this.opponentName,
            transport: 'local'
          });
          return;
        }

        if (this.role === 'guest' && msg.type === 'bc_accept' && !this.connected) {
          this.transport = 'local';
          this.connected = true;
          clearTimeout(this.connectTimer);
          this.opponentName = msg.name || 'Host';
          // Close unused PeerJS attempt cleanly
          this.cleanupPeerOnly();
          this.onStatus('connected', {
            roomCode: this.roomCode,
            opponentName: this.opponentName,
            transport: 'local'
          });
          return;
        }

        if (this.transport === 'local') {
          if (msg.type === 'leave') {
            this.handleDisconnect('Opponent left the match.');
          } else {
            this.onMessage(msg);
          }
        }
      };

      if (this.role === 'guest') {
        this.bc.postMessage({ _from: 'guest', type: 'bc_join', name: this.playerName });
      }
    } catch {
      this.bc = null;
    }
  }

  setupPeerJS() {
    const hostPeerId = toPeerId(this.roomCode);
    try {
      this.peer = this.role === 'host' ? new Peer(hostPeerId, PEER_CONFIG) : new Peer(PEER_CONFIG);
    } catch {
      if (this.role === 'host') {
        // Keep BroadcastChannel alive even if PeerJS fails to initialize
        return;
      }
      this.onStatus('error', {
        roomCode: this.roomCode,
        message: 'Could not initialize multiplayer connection.'
      });
      return;
    }

    this.peer.on('open', () => {
      if (this.destroyed || this.connected) return;
      if (this.role === 'guest') {
        const conn = this.peer.connect(hostPeerId, {
          reliable: true,
          serialization: 'json',
          metadata: { name: this.playerName }
        });
        this.attachRtcConnection(conn);
      }
    });

    this.peer.on('connection', (conn) => {
      if (this.destroyed || this.connected) {
        try {
          conn.close();
        } catch {
          // ignore
        }
        return;
      }
      this.opponentName = conn.metadata?.name || 'Friend';
      this.attachRtcConnection(conn);
    });

    this.peer.on('error', (err) => {
      if (this.destroyed || this.connected) return;
      if (this.role === 'guest' && err?.type === 'peer-unavailable') {
        // Allow brief grace in case BroadcastChannel or host is still opening
        setTimeout(() => {
          if (!this.connected && !this.destroyed) {
            this.onStatus('error', {
              roomCode: this.roomCode,
              message: `Room ${this.roomCode} not found. Make sure your friend has the link open.`
            });
            this.destroy(false);
          }
        }, 1200);
      } else if (this.role === 'host' && err?.type === 'unavailable-id') {
        this.onStatus('error', {
          roomCode: this.roomCode,
          message: 'Room code already in use. Creating a fresh link...'
        });
      }
    });
  }

  attachRtcConnection(conn) {
    this.conn = conn;

    conn.on('open', () => {
      if (this.destroyed || this.connected) return;
      this.transport = 'rtc';
      this.connected = true;
      clearTimeout(this.connectTimer);
      // Send hello with player name
      conn.send({ type: 'hello', name: this.playerName });
      this.onStatus('connected', {
        roomCode: this.roomCode,
        opponentName: this.opponentName,
        transport: 'rtc'
      });
    });

    conn.on('data', (msg) => {
      if (this.destroyed || !msg || typeof msg !== 'object') return;
      if (msg.type === 'hello') {
        if (msg.name) {
          this.opponentName = msg.name;
          this.onStatus('opponent_name', { opponentName: this.opponentName });
        }
        return;
      }
      if (msg.type === 'leave') {
        this.handleDisconnect('Opponent left the match.');
        return;
      }
      this.onMessage(msg);
    });

    conn.on('close', () => {
      if (!this.destroyed && this.connected) {
        this.handleDisconnect('Opponent disconnected.');
      }
    });

    conn.on('error', () => {
      if (!this.destroyed && this.connected) {
        this.handleDisconnect('Connection interrupted.');
      }
    });
  }

  handleDisconnect(reason) {
    this.connected = false;
    this.onStatus('disconnected', { roomCode: this.roomCode, message: reason });
    this.destroy(false);
  }

  send(payload) {
    if (this.destroyed || !this.connected) return;
    if (this.transport === 'rtc' && this.conn && this.conn.open) {
      try {
        this.conn.send(payload);
      } catch {
        // ignore transient send error
      }
    } else if (this.transport === 'local' && this.bc) {
      try {
        this.bc.postMessage({ ...payload, _from: this.role });
      } catch {
        // ignore
      }
    }
  }

  cleanupPeerOnly() {
    if (this.conn) {
      try {
        this.conn.close();
      } catch {
        // ignore
      }
      this.conn = null;
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
  }

  destroy(notifyPeer = true) {
    if (this.destroyed) return;
    if (notifyPeer && this.connected) {
      this.send({ type: 'leave' });
    }
    this.destroyed = true;
    this.connected = false;
    clearTimeout(this.connectTimer);
    this.cleanupPeerOnly();
    if (this.bc) {
      try {
        this.bc.close();
      } catch {
        // ignore
      }
      this.bc = null;
    }
  }
}
