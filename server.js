// Spielserver Geht auf dich! 1.27.1 – gebündelt aus server.js + server/relay.mjs.

// server.js
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { networkInterfaces } from "node:os";
import { gzipSync } from "node:zlib";
import { createHash as createHash2 } from "node:crypto";
import { WebSocketServer } from "ws";

// server/relay.mjs
import { randomBytes, randomInt } from "node:crypto";

// js/core/names.js
var JOINER = "\u200D";
var KEEP = "\uE000";
var EMOJI_JOIN = new RegExp("(\\p{Extended_Pictographic}|\\p{Emoji_Modifier}|\\ufe0f)\\u200d(?=\\p{Extended_Pictographic})", "gu");
var INVISIBLE = /[\p{Cf}\p{Co}\p{Cs}\u115f\u1160\u2800\u3164\uffa0]/gu;
var VISIBLE = /[\p{L}\p{N}\p{P}\p{S}]/u;
function cleanName(name, max) {
  const text = String(name ?? "").slice(0, 400).replaceAll(KEEP, "").replace(EMOJI_JOIN, `$1${KEEP}`).replace(/[\p{Cc}\p{Zl}\p{Zp}<>]/gu, " ").replace(INVISIBLE, (c) => c === KEEP ? KEEP : "").replaceAll(KEEP, JOINER).replace(new RegExp("(\\p{M}{3})\\p{M}+", "gu"), "$1").replace(/\s+/g, " ").trim();
  const short = [...text].slice(0, max).join("").replace(/\u200d$/, "").trim();
  return VISIBLE.test(short) ? short : "";
}

// server/relay.mjs
var LIMITS = {
  devicesPerRoom: 24,
  roomIdleMs: 6 * 60 * 60 * 1e3,
  // Räume ohne Aktivität werden nach 6 Stunden gelöscht
  roomEmptyMs: 30 * 60 * 1e3,
  // Räume ohne verbundenes Gerät werden nach 30 Minuten gelöscht
  roomUnusedMs: 5 * 60 * 1e3,
  // … schon nach 5 Minuten, wenn nie jemand beigetreten ist (der Gastgeber stellt ihn sonst wieder her)
  nameMax: 24,
  messageMax: 512 * 1024,
  // größere Nachrichten werden verworfen
  // Schutz vor Überlastung. Im normalen Spiel wird keine dieser Grenzen auch nur annähernd erreicht.
  rooms: 500,
  // gleichzeitig offene Räume
  roomsPerConnection: 20,
  // so viele Räume darf eine Verbindung nacheinander anlegen
  wrongCodes: 20,
  // verschiedene falsche Raumcodes je Verbindung, danach wird sie getrennt (kein Durchprobieren)
  burst: 600,
  perSecond: 200
  // Nachrichten je Verbindung: kurze Spitze und Dauerlast, der Rest wird verworfen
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
  function deviceList(room) {
    return [...room.devices.values()].map((d) => ({ id: d.id, role: d.role, name: d.name, online: !!d.conn?.open }));
  }
  function notifyHost(room) {
    out(room.host, { t: "devices", devices: deviceList(room) });
  }
  function connect(conn) {
    let room = null;
    let me = null;
    let made = 0;
    const wrong = /* @__PURE__ */ new Set();
    let budget = LIMITS.burst, budgetAt = now();
    function detach() {
      if (!room) return;
      if (me === "host" && room.host === conn) {
        room.host = null;
        for (const d of room.devices.values()) out(d.conn, { t: "host", online: false });
      } else if (me && me !== "host" && me.conn === conn) {
        me.conn = null;
        notifyHost(room);
      }
      room = null;
      me = null;
    }
    function changeRoom() {
      if (me === "host" && !room.devices.size) rooms.delete(room.code);
      detach();
    }
    function tooManyWrong(code) {
      wrong.add(code);
      if (wrong.size <= LIMITS.wrongCodes) return false;
      conn.close(4008);
      return true;
    }
    const mayOpen = () => rooms.size < LIMITS.rooms && made < LIMITS.roomsPerConnection;
    conn.onmessage = (text) => {
      if (String(text).length > LIMITS.messageMax) return;
      const t = now();
      budget = Math.min(LIMITS.burst, budget + (t - budgetAt) / 1e3 * LIMITS.perSecond);
      budgetAt = t;
      if (budget < 1) return;
      budget -= 1;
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
          if (!mayOpen()) return out(conn, { t: "error", code: "busy", msg: "Gerade sind zu viele R\xE4ume offen. Bitte sp\xE4ter noch einmal versuchen." });
          changeRoom();
          const code = newCode();
          room = { code, hostToken: token(), host: conn, devices: /* @__PURE__ */ new Map(), active: now() };
          rooms.set(code, room);
          made++;
          me = "host";
          return out(conn, { t: "room", code, token: room.hostToken, devices: [] });
        }
        case "host:resume": {
          const code = String(m.code || "").toUpperCase();
          let r = rooms.get(code);
          if (!r && CODE_RE.test(code) && SECRET_RE.test(String(m.token || "")) && mayOpen()) {
            r = { code, hostToken: m.token, host: null, devices: /* @__PURE__ */ new Map(), active: now(), restored: true };
            rooms.set(code, r);
            made++;
          }
          if (!r || r.hostToken !== m.token) return tooManyWrong(code) || out(conn, { t: "error", code: "noroom", msg: "Raum nicht mehr vorhanden." });
          if (r.host && r.host !== conn) r.host.close(4e3);
          if (room !== r) changeRoom();
          room = r;
          me = "host";
          r.host = conn;
          r.active = now();
          out(conn, { t: "room", code: r.code, token: r.hostToken, devices: deviceList(r) });
          for (const d of r.devices.values()) out(d.conn, { t: "host", online: true });
          return;
        }
        case "join": {
          const code = String(m.code || "").toUpperCase().trim().slice(0, 12);
          const r = rooms.get(code);
          const rejoin = ID_RE.test(String(m.deviceId || "")) && SECRET_RE.test(String(m.secret || ""));
          if (!r) {
            if (tooManyWrong(code)) return;
            if (rejoin) return out(conn, { t: "error", code: "wait", msg: "Verbindung wird wiederhergestellt \u2026" });
            return out(conn, { t: "error", code: "noroom", msg: "Diesen Raumcode gibt es nicht. Bitte pr\xFCfen." });
          }
          const role = m.role === "tv" ? "tv" : "player";
          let d = m.deviceId && r.devices.get(m.deviceId);
          if (d && d.secret !== m.secret) d = null;
          if (!d) {
            if (r.devices.size >= LIMITS.devicesPerRoom) return out(conn, { t: "error", code: "full", msg: "Der Raum ist voll." });
            const name = cleanName(m.name, LIMITS.nameMax) || (role === "tv" ? "Zuschauer" : "");
            if (!name) return out(conn, { t: "error", code: "name", msg: "Bitte einen Namen eingeben." });
            const keep = r.restored && rejoin && !r.devices.has(m.deviceId);
            d = { id: keep ? m.deviceId : token().slice(0, 10), secret: keep ? m.secret : token(), role, name };
            r.devices.set(d.id, d);
          } else if (m.name) {
            d.name = cleanName(m.name, LIMITS.nameMax) || d.name;
          }
          if (d.conn && d.conn !== conn) d.conn.close(4001);
          if (me !== d) detach();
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
    conn.onclose = detach;
  }
  const anyoneOnline = (r) => !!r.host?.open || [...r.devices.values()].some((d) => d.conn?.open);
  function sweep() {
    for (const [code, r] of rooms) {
      if (!anyoneOnline(r)) r.emptySince ??= now();
      else r.emptySince = null;
      const idle = now() - r.active > LIMITS.roomIdleMs;
      const empty = r.emptySince != null && now() - r.emptySince > (r.devices.size ? LIMITS.roomEmptyMs : LIMITS.roomUnusedMs);
      if (!idle && !empty) continue;
      r.host?.close(4003);
      for (const d of r.devices.values()) d.conn?.close(4003);
      rooms.delete(code);
    }
  }
  return { connect, sweep, rooms };
}

// server/admin.mjs
import { createHash, createHmac, timingSafeEqual, randomBytes as randomBytes2 } from "node:crypto";
var ADMIN = {
  maxFails: 5,
  // höchstens 5 Fehlversuche …
  windowMs: 10 * 60 * 1e3,
  // … in 10 Minuten pro Gerät und pro IP-Adresse, dann gesperrt
  maxFailsAll: 20,
  // und höchstens 20 Fehlversuche in 10 Minuten insgesamt: Geräte-ID und
  // IP-Kopfzeile kann ein Angreifer selbst wählen, diese Grenze nicht
  tokenDays: 30,
  // so lange bleibt ein Gerät Admin
  maxBody: 2048
};
var sha = (s) => createHash("sha256").update(String(s), "utf8").digest();
var b64 = (buf) => Buffer.from(buf).toString("base64url");
function sameCode(a, b) {
  return timingSafeEqual(sha(a), sha(b));
}
function createAdmin({ code = process.env.ADMIN_CODE, now = () => Date.now(), trustProxy = !!process.env.RENDER } = {}) {
  const enabled = typeof code === "string" && code.trim().length > 0;
  const secret = enabled ? code.trim() : null;
  const key = enabled ? createHmac("sha256", "geht-auf-dich-admin-token").update(secret).digest() : null;
  const fails = /* @__PURE__ */ new Map();
  const recent = (k) => {
    const t = now();
    const list = (fails.get(k) || []).filter((x) => t - x < ADMIN.windowMs);
    if (list.length) fails.set(k, list);
    else fails.delete(k);
    return list;
  };
  const ALL = "all";
  const limitOf = (k) => k === ALL ? ADMIN.maxFailsAll : ADMIN.maxFails;
  const lockedFor = (keys) => {
    let until = 0;
    for (const k of keys) {
      const l = recent(k);
      if (l.length >= limitOf(k)) until = Math.max(until, l[l.length - limitOf(k)] + ADMIN.windowMs);
    }
    return until > now() ? until : 0;
  };
  const sign = (exp, nonce) => b64(createHmac("sha256", key).update(`${exp}.${nonce}`).digest());
  function issue() {
    const exp = now() + ADMIN.tokenDays * 864e5;
    const nonce = b64(randomBytes2(9));
    return { token: `${exp}.${nonce}.${sign(exp, nonce)}`, exp };
  }
  function verify(token) {
    if (!enabled || typeof token !== "string" || token.length > 200) return false;
    const [exp, nonce, mac] = token.split(".");
    if (!exp || !nonce || !mac || !(Number(exp) > now())) return false;
    const want = Buffer.from(sign(exp, nonce));
    const got = Buffer.from(mac);
    return want.length === got.length && timingSafeEqual(want, got);
  }
  function login({ code: tried, device }, ip) {
    if (!enabled) return { status: 403, body: { ok: false, error: "Admin-Zugang ist auf diesem Server nicht eingerichtet." } };
    for (const k of [...fails.keys()]) recent(k);
    const keys = [ALL, `ip:${ip || "?"}`, ...typeof device === "string" && device ? [`dev:${device.slice(0, 64)}`] : []];
    const locked = lockedFor(keys);
    if (locked) return { status: 429, body: { ok: false, error: "Zu viele Fehlversuche. Bitte sp\xE4ter erneut versuchen.", retryAt: locked } };
    if (typeof tried !== "string" || !tried || tried.length > 200 || !sameCode(tried.trim(), secret)) {
      for (const k of keys) fails.set(k, [...recent(k), now()]);
      const left = Math.max(0, Math.min(...keys.map((k) => limitOf(k) - recent(k).length)));
      return { status: 401, body: { ok: false, error: left ? "Falscher Code." : "Zu viele Fehlversuche. Bitte sp\xE4ter erneut versuchen.", left } };
    }
    for (const k of keys) if (k !== ALL) fails.delete(k);
    return { status: 200, body: { ok: true, ...issue() } };
  }
  return { enabled, login, verify, trustProxy, _fails: fails };
}
async function handleAdmin(admin, req, res, path) {
  const send = (status, body) => {
    res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
    res.end(JSON.stringify(body));
  };
  if (req.method !== "POST") return send(405, { ok: false });
  let raw = "";
  for await (const chunk of req) {
    raw += chunk;
    if (raw.length > ADMIN.maxBody) return send(413, { ok: false });
  }
  let data = {};
  try {
    data = JSON.parse(raw || "{}");
  } catch {
    return send(400, { ok: false });
  }
  const forwarded = admin.trustProxy ? String(req.headers["x-forwarded-for"] || "").split(",").map((x) => x.trim()).filter(Boolean).pop() : "";
  const ip = forwarded || req.socket?.remoteAddress || "?";
  if (path === "/api/admin") {
    const r = admin.login(data || {}, ip);
    return send(r.status, r.body);
  }
  if (path === "/api/admin/check") return send(200, { ok: admin.verify(data?.token), enabled: admin.enabled });
  return send(404, { ok: false });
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
var PUBLIC = /^\/(index\.html|manifest\.webmanifest|sw\.js|app\.js|app\.css|cards\.json|three\.min\.js|[\w-]+\.(?:png|svg|ico|woff2)|(assets|css|js|data)\/[\w\-./]+)$/;
var PACK = /* @__PURE__ */ new Set([".html", ".js", ".mjs", ".css", ".json", ".webmanifest", ".svg", ".txt"]);
var packed = /* @__PURE__ */ new Map();
function gz(file, st, body) {
  const hit = packed.get(file);
  if (hit && hit.mtime === st.mtimeMs && hit.size === st.size) return hit.data;
  const data = gzipSync(body, { level: 9 });
  packed.set(file, { mtime: st.mtimeMs, size: st.size, data });
  return data;
}
function pathOf(req) {
  try {
    return decodeURIComponent(new URL(req.url, "http://x").pathname);
  } catch {
    return null;
  }
}
function securityHeaders(html) {
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${createHash2("sha256").update(m[1]).digest("base64")}'`);
  return {
    "Content-Security-Policy": [
      "default-src 'self'",
      `script-src ${["'self'", ...inline].join(" ")}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "media-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self' ws: wss:",
      "worker-src 'self'",
      "object-src 'none'",
      "base-uri 'none'",
      "form-action 'none'",
      "frame-ancestors 'self'"
    ].join("; "),
    "Referrer-Policy": "no-referrer",
    "X-Frame-Options": "SAMEORIGIN"
  };
}
var lanIps = () => Object.values(networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
function startServer({ port = Number(process.env.PORT) || 3e3, hostname = "0.0.0.0", log = console.log, adminCode = process.env.ADMIN_CODE, trustProxy = !!process.env.RENDER } = {}) {
  const relay = createRelay();
  const admin = createAdmin({ code: adminCode, trustProxy });
  if (admin.enabled && String(adminCode).trim().length < 12) log("Hinweis: ADMIN_CODE ist k\xFCrzer als 12 Zeichen. Ein l\xE4ngerer Code ist deutlich sicherer.");
  const sweeper = setInterval(() => relay.sweep(), 60 * 1e3);
  sweeper.unref();
  const server = createServer(async (req, res) => {
    try {
      let p = pathOf(req);
      if (p === null) {
        res.writeHead(400, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Ung\xFCltige Adresse");
      }
      if (p === "/healthz") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" });
        return res.end("ok");
      }
      if (p === "/api/info") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
        return res.end(JSON.stringify({ app: "geht-auf-dich", multiplayer: true, rooms: relay.rooms.size, port, ips: process.env.RENDER ? [] : lanIps() }));
      }
      if (p === "/api/admin" || p === "/api/admin/check") return await handleAdmin(admin, req, res, p);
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
      const headers = { "Content-Type": TYPES[ext] || "application/octet-stream", "Cache-Control": cache, "X-Content-Type-Options": "nosniff" };
      if (ext === ".html") Object.assign(headers, securityHeaders(body.toString("utf8")));
      let out = body;
      if (PACK.has(ext)) {
        headers.Vary = "Accept-Encoding";
        if (body.length > 1024 && /\bgzip\b/.test(req.headers["accept-encoding"] || "")) {
          out = gz(file, st, body);
          headers["Content-Encoding"] = "gzip";
        }
      }
      headers["Content-Length"] = out.length;
      res.writeHead(200, headers);
      res.end(req.method === "HEAD" ? void 0 : out);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Nicht gefunden");
    }
  });
  const wss = new WebSocketServer({ noServer: true, maxPayload: LIMITS.messageMax });
  server.on("upgrade", (req, socket, head) => {
    socket.on("error", () => {
    });
    if (pathOf(req) !== "/ws") return socket.destroy();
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
      if (!process.env.RENDER) for (const ip of lanIps()) log(`Im WLAN (Handys, Zuschauer): http://${ip}:${real}`);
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
