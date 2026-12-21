// Spielserver Geht auf dich! 1.2.0 – gebündelt aus server.js + server/relay.mjs.

// server.js
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { networkInterfaces } from "node:os";
import { WebSocketServer } from "ws";

// server/relay.mjs
import { randomBytes, randomInt } from "node:crypto";
var LIMITS = {
  devicesPerRoom: 24,
  roomIdleMs: 6 * 60 * 60 * 1e3,
  // Räume ohne Aktivität werden nach 6 Stunden gelöscht
  roomEmptyMs: 30 * 60 * 1e3,
  // Räume ohne verbundenes Gerät werden nach 30 Minuten gelöscht
  nameMax: 24,
  messageMax: 512 * 1024
  // größere Nachrichten werden verworfen
};
var CODE_RE = /^[A-HJ-NP-Z]{4}$/;
var ID_RE = /^[a-f0-9]{10}$/;
var SECRET_RE = /^[a-f0-9]{24}$/;
var CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
function createRelay({ now = () => Date.now() } = {}) {
  const rooms = /* @__PURE__ */ new Map();
  function newCode() {
    for (; ; ) {
      let c = "";
      for (let i = 0; i < 4; i++) c += CODE_CHARS[randomInt(CODE_CHARS.length)];
      if (!rooms.has(c)) return c;
    }
  }
  const token = () => randomBytes(12).toString("hex");
  const out = (conn, msg) => conn?.open && conn.send(JSON.stringify(msg));
  const cleanName = (n) => String(n || "").replace(/[<>]/g, "").trim().slice(0, LIMITS.nameMax);
  function deviceList(room) {
    return [...room.devices.values()].map((d) => ({ id: d.id, role: d.role, name: d.name, online: !!d.conn?.open }));
  }
  function notifyHost(room) {
    out(room.host, { t: "devices", devices: deviceList(room) });
  }
  function connect(conn) {
    let room = null;
    let me = null;
    conn.onmessage = (text) => {
      if (String(text).length > LIMITS.messageMax) return;
      let m;
      try {
        m = JSON.parse(text);
      } catch {
        return out(conn, { t: "error", msg: "Ung\xFCltige Nachricht." });
      }
      if (!m || typeof m.t !== "string") return;
      if (room) room.active = now();
      switch (m.t) {
        case "ping":
          return out(conn, { t: "pong" });
        // hält die Verbindung (und Render) wach
        case "host:create": {
          const code = newCode();
          room = { code, hostToken: token(), host: conn, devices: /* @__PURE__ */ new Map(), active: now() };
          rooms.set(code, room);
          me = "host";
          return out(conn, { t: "room", code, token: room.hostToken, devices: [] });
        }
        case "host:resume": {
          const code = String(m.code || "").toUpperCase();
          let r = rooms.get(code);
          if (!r && CODE_RE.test(code) && typeof m.token === "string" && m.token.length >= 16) {
            r = { code, hostToken: m.token, host: null, devices: /* @__PURE__ */ new Map(), active: now(), restored: true };
            rooms.set(code, r);
          }
          if (!r || r.hostToken !== m.token) return out(conn, { t: "error", code: "noroom", msg: "Raum nicht mehr vorhanden." });
          if (r.host && r.host !== conn) r.host.close(4e3);
          room = r;
          me = "host";
          r.host = conn;
          r.active = now();
          out(conn, { t: "room", code: r.code, token: r.hostToken, devices: deviceList(r) });
          for (const d of r.devices.values()) out(d.conn, { t: "host", online: true });
          return;
        }
        case "join": {
          const r = rooms.get(String(m.code || "").toUpperCase().trim());
          const rejoin = ID_RE.test(String(m.deviceId || "")) && SECRET_RE.test(String(m.secret || ""));
          if (!r) {
            if (rejoin) return out(conn, { t: "error", code: "wait", msg: "Verbindung wird wiederhergestellt \u2026" });
            return out(conn, { t: "error", code: "noroom", msg: "Diesen Raumcode gibt es nicht. Bitte pr\xFCfen." });
          }
          const role = m.role === "tv" ? "tv" : "player";
          let d = m.deviceId && r.devices.get(m.deviceId);
          if (d && d.secret !== m.secret) d = null;
          if (!d) {
            if (r.devices.size >= LIMITS.devicesPerRoom) return out(conn, { t: "error", code: "full", msg: "Der Raum ist voll." });
            const name = cleanName(m.name) || (role === "tv" ? "Fernseher" : "");
            if (!name) return out(conn, { t: "error", code: "name", msg: "Bitte einen Namen eingeben." });
            const keep = r.restored && rejoin && !r.devices.has(m.deviceId);
            d = { id: keep ? m.deviceId : token().slice(0, 10), secret: keep ? m.secret : token(), role, name };
            r.devices.set(d.id, d);
          } else if (m.name) {
            d.name = cleanName(m.name) || d.name;
          }
          if (d.conn && d.conn !== conn) d.conn.close(4001);
          d.conn = conn;
          room = r;
          me = d;
          out(conn, { t: "joined", code: r.code, deviceId: d.id, secret: d.secret, role: d.role, name: d.name, hostOnline: !!r.host?.open });
          notifyHost(r);
          out(r.host, { t: "hello", deviceId: d.id });
          return;
        }
        case "to": {
          if (me !== "host") return;
          const targets = m.to === "all" ? [...room.devices.values()] : m.to === "tv" ? [...room.devices.values()].filter((d) => d.role === "tv") : m.to === "players" ? [...room.devices.values()].filter((d) => d.role === "player") : [room.devices.get(m.to)].filter(Boolean);
          for (const d of targets) out(d.conn, m.msg);
          return;
        }
        case "kick": {
          if (me !== "host") return;
          const d = room.devices.get(m.deviceId);
          if (!d) return;
          out(d.conn, { t: "kicked" });
          d.conn?.close(4002);
          room.devices.delete(d.id);
          return notifyHost(room);
        }
        case "up": {
          if (!me || me === "host") return;
          return out(room.host, { t: "from", deviceId: me.id, msg: m.msg });
        }
        case "leave": {
          if (!me || me === "host") return;
          room.devices.delete(me.id);
          notifyHost(room);
          me = null;
          return conn.close(1e3);
        }
        default:
      }
    };
    conn.onclose = () => {
      if (!room) return;
      if (me === "host" && room.host === conn) {
        room.host = null;
        for (const d of room.devices.values()) out(d.conn, { t: "host", online: false });
      } else if (me && me !== "host" && me.conn === conn) {
        me.conn = null;
        notifyHost(room);
      }
    };
  }
  const anyoneOnline = (r) => !!r.host?.open || [...r.devices.values()].some((d) => d.conn?.open);
  function sweep() {
    for (const [code, r] of rooms) {
      if (!anyoneOnline(r)) r.emptySince ??= now();
      else r.emptySince = null;
      const idle = now() - r.active > LIMITS.roomIdleMs;
      const empty = r.emptySince != null && now() - r.emptySince > LIMITS.roomEmptyMs;
      if (!idle && !empty) continue;
      r.host?.close(4003);
      for (const d of r.devices.values()) d.conn?.close(4003);
      rooms.delete(code);
    }
  }
  return { connect, sweep, rooms };
}

// server.js
var ROOT = dirname(fileURLToPath(import.meta.url));
var PING_MS = 25e3;
var TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8"
};
var PUBLIC = /^\/(index\.html|manifest\.webmanifest|sw\.js|app\.js|app\.css|cards\.json|[\w-]+\.(?:png|svg|woff2)|(assets|css|js|data)\/[\w\-./]+)$/;
var lanIps = () => Object.values(networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
function startServer({ port = Number(process.env.PORT) || 3e3, hostname = "0.0.0.0", log = console.log } = {}) {
  const relay = createRelay();
  const sweeper = setInterval(() => relay.sweep(), 60 * 1e3);
  sweeper.unref();
  const server = createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://x");
      let p = decodeURIComponent(url.pathname);
      if (p === "/healthz") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        return res.end("ok");
      }
      if (p === "/api/info") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        return res.end(JSON.stringify({ app: "geht-auf-dich", multiplayer: true, rooms: relay.rooms.size, port, ips: process.env.RENDER ? [] : lanIps() }));
      }
      if (req.method !== "GET" && req.method !== "HEAD") {
        res.writeHead(405);
        return res.end();
      }
      if (p === "/") p = "/index.html";
      if (!PUBLIC.test(p) || p.includes("..")) throw new Error("nicht \xF6ffentlich");
      const file = normalize(join(ROOT, p));
      if (!file.startsWith(ROOT + sep)) throw new Error("verboten");
      const st = await stat(file);
      if (!st.isFile()) throw new Error("kein File");
      const body = await readFile(file);
      const ext = extname(file);
      const cache = [".html", ".webmanifest"].includes(ext) || p === "/sw.js" ? "no-cache" : "public, max-age=300";
      res.writeHead(200, { "Content-Type": TYPES[ext] || "application/octet-stream", "Cache-Control": cache, "X-Content-Type-Options": "nosniff" });
      res.end(req.method === "HEAD" ? void 0 : body);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Nicht gefunden");
    }
  });
  const wss = new WebSocketServer({ noServer: true, maxPayload: LIMITS.messageMax });
  server.on("upgrade", (req, socket, head) => {
    if (new URL(req.url, "http://x").pathname !== "/ws") return socket.destroy();
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit("connection", ws));
  });
  wss.on("connection", (ws) => {
    const conn = {
      get open() {
        return ws.readyState === ws.OPEN;
      },
      send: (text) => ws.send(text),
      close: (code) => {
        try {
          ws.close(code);
        } catch {
          ws.terminate();
        }
      },
      onmessage: null,
      onclose: null
    };
    ws.isAlive = true;
    ws.on("pong", () => {
      ws.isAlive = true;
    });
    ws.on("message", (data, isBinary) => {
      ws.isAlive = true;
      if (!isBinary) conn.onmessage?.(data.toString());
    });
    ws.on("close", () => conn.onclose?.());
    ws.on("error", () => {
    });
    relay.connect(conn);
  });
  const pinger = setInterval(() => {
    for (const ws of wss.clients) {
      if (!ws.isAlive) {
        ws.terminate();
        continue;
      }
      ws.isAlive = false;
      try {
        ws.ping();
      } catch {
      }
    }
  }, PING_MS);
  pinger.unref();
  server.on("close", () => {
    clearInterval(pinger);
    clearInterval(sweeper);
    for (const ws of wss.clients) ws.terminate();
  });
  return new Promise((resolve) => {
    server.listen(port, hostname, () => {
      const real = server.address().port;
      log(`Geht auf dich! l\xE4uft auf http://localhost:${real}`);
      if (!process.env.RENDER) for (const ip of lanIps()) log(`Im WLAN (Handys, Fernseher): http://${ip}:${real}`);
      resolve({ server, relay, port: real, close: () => new Promise((r) => server.close(r)) });
    });
  });
}
if (process.argv[1] && fileURLToPath(import.meta.url) === normalize(process.argv[1])) {
  const argPort = Number(process.argv[2]);
  startServer(argPort ? { port: argPort } : {});
}
export {
  PING_MS,
  TYPES,
  startServer
};
