// Geht auf dich! 1.2.0 – gebündelt aus js/ (scripts/build-flat.mjs). Nicht von Hand ändern.
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// js/config.js
var APP, PLAYERS, TEAMS, CATEGORIES, FREQUENCY_LEVELS, DURATIONS, DIFFICULTIES, TIME_LIMITS, DEFAULT_SETTINGS, SIPS, SIP_STRENGTHS, FATE, SHOTS, DECK, RULES, OPEN_TAB, WHEEL, ALLQUIZ, EXTREME_WHEEL, MINIGAMES, CASINO, SMALL_PRINT, SABOTEUR, MOLE, DRAWING, BIDDING, INJECT;
var init_config = __esm({
  "js/config.js"() {
    APP = {
      name: "Geht auf dich!",
      shortName: "Geht auf dich",
      version: "1.2.0",
      minAge: 18,
      storageKey: "gad.data",
      backupKey: "gad.backup",
      schemaVersion: 2
      // Version der gespeicherten Datenstruktur (siehe js/core/storage.js)
    };
    PLAYERS = {
      min: 2,
      max: 10,
      nameMaxLength: 24,
      colors: ["#B6FF45", "#9B6BFF", "#FF4F9A", "#FF8A3D", "#4DA3FF", "#FFD166", "#35E0C1", "#FF4757", "#F8F9FF", "#C08BFF"],
      avatars: ["glass", "beer", "wine", "cocktail", "shot", "bottle", "lemon", "crown", "star", "bolt", "skull", "heart"]
    };
    TEAMS = {
      defaultNames: ["Team Hopfen", "Team Malz"],
      maxTeams: 2
    };
    CATEGORIES = {
      general: { label: "Allgemeine Trinkspielkarten" },
      knowledge: { label: "Wissensfragen" },
      dumb: { label: "Dumme Fragen & Fangfragen" },
      personal: { label: "Pers\xF6nliche Fragen", setting: "personal" },
      vote: { label: "Abstimmungen" },
      duel: { label: "Duelle" },
      gamble: { label: "Gl\xFCcksspiel" },
      betrayal: { label: "Verrat und Bluffen" },
      team: { label: "Teamaufgaben" },
      draw: { label: "Zeichnen" },
      rule: { label: "Sonderregeln" },
      move: { label: "Leichte Bewegungsaufgaben", setting: "movement" },
      minigame: { label: "Minispiele" },
      allquiz: { label: "Alle gegen die Frage", multi: true },
      // nur mit mindestens 2 eigenen Handys
      adult: { label: "Inhalte f\xFCr Erwachsene", setting: "adult" },
      couple: { label: "Zu zweit" }
    };
    FREQUENCY_LEVELS = [
      { id: "off", label: "Aus", factor: 0 },
      { id: "rare", label: "Selten", factor: 0.4 },
      { id: "normal", label: "Normal", factor: 1 },
      { id: "often", label: "H\xE4ufig", factor: 2 },
      { id: "very", label: "Sehr h\xE4ufig", factor: 3.5 }
    ];
    DURATIONS = [
      { id: "10", label: "10 Min", minutes: 10 },
      { id: "20", label: "20 Min", minutes: 20 },
      { id: "30", label: "30 Min", minutes: 30 },
      { id: "45", label: "45 Min", minutes: 45 },
      { id: "60", label: "60 Min", minutes: 60 },
      { id: "cards", label: "Kartenanzahl", minutes: null },
      { id: "unlimited", label: "Unbegrenzt", minutes: null }
    ];
    DIFFICULTIES = [
      { id: 1, label: "Idiotensicher" },
      { id: 2, label: "Einfach" },
      { id: 3, label: "Normal" },
      { id: 4, label: "Schwer" },
      { id: 5, label: "Unn\xF6tig schwer" },
      { id: 0, label: "Gemischt" }
    ];
    TIME_LIMITS = [0, 3, 5, 10, 15, 20, 30, 45, 60];
    DEFAULT_SETTINGS = {
      duration: "30",
      cardLimit: 50,
      timePressure: true,
      quizTimeLimit: 10,
      difficulty: 0,
      sound: true,
      vibration: true,
      animations: true,
      showCounter: true,
      wheel: true,
      exHouseRule: false,
      extremeWheel: false,
      allquizNoDevice: "skip",
      // „Alle gegen die Frage“: Spieler ohne eigenes Handy setzen aus (skip) oder antworten nacheinander am Gastgeber-Handy (host)
      personal: true,
      adult: false,
      darkHumor: false,
      ownImages: true,
      movement: true,
      injectCards: true,
      injectApproval: false,
      sipStrength: "normal",
      drinkFate: false,
      // Getränke-Schicksal (siehe FATE)
      drinks: [],
      // Getränke, die da sind (für das Getränke-Schicksal)
      shots: false,
      // Shot-Karten erlaubt (siehe SHOTS) // Schluckstärke, siehe SIP_STRENGTHS (alt: sipMultiplier 1/2 wird weiter verstanden)
      quizQuestionsPerPlayer: 5,
      frequencies: {}
      // categoryId → FREQUENCY_LEVELS.id (leer = normal)
    };
    SIPS = {
      wrongAnswer: 1,
      wrongAnswerHard: 2,
      maxPerBooking: 10
      // Schutz vor Verdopplungsketten
    };
    SIP_STRENGTHS = [
      { id: "light", label: "Leicht", factor: 0.5 },
      { id: "normal", label: "Normal", factor: 1 },
      { id: "strong", label: "Stark", factor: 2 },
      { id: "mixed", label: "Gemischt", mix: [
        // Faktor und Gewicht
        { factor: 0.5, weight: 25, label: "Halbe Schl\xFCcke" },
        { factor: 1, weight: 40, label: null },
        { factor: 1.5, weight: 15, label: "Anderthalbfach" },
        { factor: 2, weight: 20, label: "Doppelte Schl\xFCcke" }
      ] }
    ];
    FATE = {
      chance: 0.05,
      // pro Niederlage
      maxPending: 2,
      // mehr offene Getränke pro Person werden nicht verteilt
      maxDrinks: 12
      // Länge der Getränkeliste
    };
    SHOTS = { chance: 0.07, minSips: 2, sipEquivalent: 3 };
    DECK = {
      recentCardMemory: 30,
      // diese Anzahl zuletzt gespielter Karten wird nach dem Neumischen gemieden
      sameTypePenalty: 0.25,
      // Gewicht, wenn derselbe Kartentyp direkt davor kam
      sameCategoryPenalty: 0.5,
      playerRecencyWindow: 2,
      // Spieler aus den letzten N Karten werden stark abgewertet
      pairRepeatPenalty: 0.3
    };
    RULES = {
      maxActive: 2,
      minDuration: 3,
      maxDuration: 7
    };
    OPEN_TAB = {
      minCards: 5,
      maxCards: 10,
      sips: 2
    };
    WHEEL = {
      stake: 2,
      // Strafe, bei der das Rad angeboten wird
      spinsPerSection: 1,
      sectionLength: 15,
      // Karten pro Spielabschnitt
      spinDurationMs: 2600,
      fields: [
        // Erwartungswert für die drehende Person bei Einsatz 2: 0,15·0 + 0,25·1 + 0,15·1 + 0,30·4 + 0,15·2 = 1,9 Schlücke
        // (≈ Einsatz: echtes Risiko, keine Falle). Geprüft in tests/casino.test.mjs (expectedSips).
        { id: "free", label: "Freigesprochen", short: "Frei", probability: 15, color: "#B6FF45" },
        { id: "half", label: "Halbe-halbe", short: "\xBD \xBD", probability: 25, color: "#4DA3FF" },
        { id: "round", label: "Lokalrunde", short: "Runde", probability: 15, color: "#FFD166" },
        { id: "double", label: "Verdoppelt", short: "\xD72", probability: 30, color: "#FF4757" },
        { id: "ex", label: "EX (Hausregel)", short: "EX", probability: 15, color: "#9B6BFF" }
      ]
    };
    ALLQUIZ = {
      seconds: { mc: 20, tf: 15, estimate: 30, default: 20 },
      minDevicePlayers: 2
    };
    EXTREME_WHEEL = {
      minStake: 2,
      // Einsatz = max(Strafe der Karte, minStake)
      exSips: 6,
      // so viele Schlücke zählt das EX-Feld (ohne EX-Hausregel: wird getrunken)
      fields: [
        { id: "half", label: "Halbe-halbe", short: "\xBD \xBD", probability: 15, color: "#4DA3FF" },
        { id: "round", label: "Lokalrunde", short: "Runde", probability: 10, color: "#FFD166" },
        { id: "double", label: "Verdoppelt", short: "\xD72", probability: 25, color: "#FF4757" },
        { id: "triple", label: "Verdreifacht", short: "\xD73", probability: 25, color: "#FF8A3D" },
        { id: "ex", label: "EX", short: "EX", probability: 25, color: "#9B6BFF", extreme: true }
      ]
    };
    MINIGAMES = {
      names: { reaction: "Reaktionsduell", bomb: "Tickende Bombe", explain: "Erkl\xE4ren", charade: "Pantomime", blitz: "Blitzrunde", lies: "Zwei Wahrheiten, eine L\xFCge" },
      reaction: { minDelayMs: 1500, maxDelayMs: 5500 },
      bomb: { minSeconds: 15, maxSeconds: 45 },
      explain: { seconds: 60, maxGive: 4, teamTarget: 3 },
      blitz: { seconds: 30, questions: 8, maxSips: 4, giveFrom: 7, give: 2 }
    };
    CASINO = {
      higherLower: { win: 0, lose: 2, maxStreak: 3 },
      redBlack: { win: 0, lose: 2 },
      // 6 verdeckte Felder, -1 = darf einen Schluck verteilen. Die Reihenfolge wird jedes Mal neu
      // gemischt und darf nicht der zuletzt gespielten Reihenfolge entsprechen.
      coasters: { outcomes: [1, 2, 3, 4, 0, -1] },
      envelopes: { outcomes: [1, 2, 3, 4, 0, -1] },
      dice: { loserSips: 2 },
      risk: { safe: 1, riskySips: 3, riskyChance: 0.5 }
    };
    SMALL_PRINT = [
      { id: "normal", weight: 35, label: "Alles wie entschieden." },
      { id: "boomerang", weight: 20, label: "Bumerang! Die entscheidende Person trinkt ihre eigene Strafe." },
      { id: "split", weight: 20, label: "Geteiltes Leid: Ihr teilt euch die Strafe (aufgerundet)." },
      { id: "reverse", weight: 15, label: "Umkehrkarte: Der Gew\xE4hlte darf die Strafe zur\xFCckgeben." },
      { id: "void", weight: 10, label: "Gnade: Die Strafe entf\xE4llt komplett." }
    ];
    SABOTEUR = {
      // Chance, dass es gar keinen Saboteur gibt. Bei 2er-Teams höher, damit „Ich bin Crew“ nicht verrät, wer der Saboteur ist.
      noSaboteurChance: { 2: 0.5, default: 0.25 },
      tasksBeforeVote: 3,
      caughtSips: 2,
      wrongAccusationSips: 1,
      undetectedSips: 2,
      jesterSips: 3,
      // Narr wird beschuldigt → verteilt so viele
      // Zusatzrollen je Teamgröße: [mindestens, höchstens]. Welche Rollen kommen, wird jedes Mal neu gemischt.
      specialRoles: { 2: [0, 0], 3: [0, 1], 4: [1, 2] },
      // ab 4 gilt der Eintrag für 4
      roles: {
        crew: { name: "Crewmitglied", minTeam: 2, text: "Ganz normales Teammitglied. Hilf deinem Team. Vielleicht gibt es einen Saboteur, vielleicht auch nicht." },
        saboteur: { name: "Saboteur", minTeam: 2, bad: true, text: "Lass dein Team bei den n\xE4chsten Aufgaben unauff\xE4llig scheitern. Werde nicht erwischt." },
        detective: { name: "Detektiv", minTeam: 3, text: "Du hast einen Beweis gefunden: Diese Person ist sicher unschuldig." },
        witness: { name: "Zeuge", minTeam: 4, text: "Du hast etwas gesehen: Falls es einen Saboteur gibt, ist es eine dieser beiden Personen." },
        jester: { name: "Narr", minTeam: 4, text: "Du bist kein Saboteur, willst aber verd\xE4chtigt werden. Beschuldigt dein Team am Ende dich, verteilst du Schl\xFCcke." }
      }
    };
    MOLE = { minPlayers: 4, caughtSips: 2, freeSips: 2 };
    DRAWING = {
      defaultTime: 60,
      colors: ["#F8F9FF", "#10111A", "#FF4757", "#FF8A3D", "#FFD166", "#B6FF45", "#35E0C1", "#4DA3FF", "#9B6BFF", "#FF4F9A"],
      sizes: [3, 7, 14, 26],
      maxImageSide: 1024,
      // Fotos werden auf diese Kantenlänge verkleinert
      maxImageBytes: 8 * 1024 * 1024
    };
    BIDDING = { secondsPerItem: 2, minSeconds: 10, successSips: 1, failSips: 2 };
    INJECT = { minDelay: 2, maxDelay: 6, maxLength: 220 };
  }
});

// js/core/storage.js
function defaultData() {
  return {
    schemaVersion: APP.schemaVersion,
    settings: structuredClone(DEFAULT_SETTINGS),
    customCards: [],
    customModes: [],
    presets: [],
    lastSetup: null,
    savedGame: null,
    history: []
  };
}
function migrate(data2) {
  let d = structuredClone(data2);
  let v = Number(d.schemaVersion) || 1;
  if (v > APP.schemaVersion) throw new Error(`Speicherstand stammt aus einer neueren Version (${v}).`);
  while (v < APP.schemaVersion) {
    const fn = MIGRATIONS[v];
    if (!fn) throw new Error(`Keine Migration von Version ${v} vorhanden.`);
    d = fn(d);
    v = d.schemaVersion;
  }
  delete d.cards;
  return sanitize(d);
}
function sanitize(d) {
  const base = defaultData();
  const out = { ...base, ...d };
  out.settings = { ...base.settings, ...d.settings && typeof d.settings === "object" ? d.settings : {} };
  out.settings.frequencies = { ...out.settings.frequencies || {} };
  for (const k of ["customCards", "customModes", "presets", "history"]) if (!Array.isArray(out[k])) out[k] = [];
  out.history = out.history.slice(-50);
  return out;
}
function createStorage(backend = safeLocalStorage()) {
  let lastError = null;
  return {
    get lastError() {
      return lastError;
    },
    load() {
      const raw = backend.getItem(APP.storageKey);
      if (!raw) return defaultData();
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        lastError = "Der Speicherstand war besch\xE4digt. Es wurden Standardwerte geladen; die Sicherung bleibt erhalten.";
        backend.setItem(APP.backupKey, raw);
        return defaultData();
      }
      if (Number(parsed.schemaVersion) !== APP.schemaVersion) {
        backend.setItem(APP.backupKey, raw);
        try {
          const migrated = migrate(parsed);
          backend.setItem(APP.storageKey, JSON.stringify(migrated));
          return migrated;
        } catch (e) {
          lastError = `Migration fehlgeschlagen: ${e.message} Die alten Daten bleiben unver\xE4ndert gespeichert.`;
          return defaultData();
        }
      }
      return sanitize(parsed);
    },
    save(data2) {
      try {
        backend.setItem(APP.storageKey, JSON.stringify({ ...data2, schemaVersion: APP.schemaVersion }));
        return true;
      } catch (e) {
        lastError = "Speichern nicht m\xF6glich (Speicher voll oder gesperrt).";
        return false;
      }
    },
    restoreBackup() {
      const raw = backend.getItem(APP.backupKey);
      if (!raw) return null;
      backend.setItem(APP.storageKey, raw);
      return this.load();
    },
    hasBackup() {
      return !!backend.getItem(APP.backupKey);
    }
  };
}
function memoryBackend() {
  const m = /* @__PURE__ */ new Map();
  return {
    getItem: (k) => m.has(k) ? m.get(k) : null,
    setItem: (k, v) => void m.set(k, String(v)),
    removeItem: (k) => void m.delete(k)
  };
}
function safeLocalStorage() {
  try {
    const ls = globalThis.localStorage;
    const t = "__gad_test";
    ls.setItem(t, "1");
    ls.removeItem(t);
    return ls;
  } catch {
    return memoryBackend();
  }
}
var MIGRATIONS;
var init_storage = __esm({
  "js/core/storage.js"() {
    init_config();
    MIGRATIONS = {
      // v1 (Vorabversion): eigene Karten hießen „cards“, es gab keine Presets und keinen Verlauf.
      1: (d) => ({
        ...d,
        schemaVersion: 2,
        customCards: Array.isArray(d.cards) ? d.cards : [],
        cards: void 0,
        presets: [],
        history: []
      })
    };
  }
});

// js/core/events.js
function on(name, fn) {
  if (!handlers.has(name)) handlers.set(name, /* @__PURE__ */ new Set());
  handlers.get(name).add(fn);
  return () => handlers.get(name)?.delete(fn);
}
function emit(name, payload) {
  for (const fn of handlers.get(name) || []) {
    try {
      fn(payload);
    } catch (e) {
      console.error(`[Ereignis ${name}]`, e);
    }
  }
}
var handlers;
var init_events = __esm({
  "js/core/events.js"() {
    handlers = /* @__PURE__ */ new Map();
  }
});

// js/app/store.js
var storage, data, store;
var init_store = __esm({
  "js/app/store.js"() {
    init_storage();
    init_events();
    storage = createStorage();
    data = storage.load();
    store = {
      get data() {
        return data;
      },
      get settings() {
        return data.settings;
      },
      get storageError() {
        return storage.lastError;
      },
      hasBackup: () => storage.hasBackup(),
      restoreBackup() {
        const d = storage.restoreBackup();
        if (d) data = d;
        return !!d;
      },
      update(fn) {
        fn(data);
        storage.save(data);
        emit("store:changed", data);
      },
      setSetting(key, value) {
        this.update((d) => d.settings[key] = value);
        emit("settings:changed", data);
      },
      save() {
        storage.save(data);
      }
    };
  }
});

// js/core/ledger.js
function commit(log, entry) {
  if (!entry?.key) throw new Error("Ergebnis ohne Schl\xFCssel.");
  if (log.some((e) => e.key === entry.key)) return false;
  const sips = (entry.sips || []).filter((s) => s && s.pid && Number.isFinite(s.n) && s.n > 0).map((s) => ({ ...s, n: Math.min(Math.round(s.n), SIPS.maxPerBooking) }));
  log.push({ key: entry.key, cat: entry.cat || null, sips, events: entry.events || [], label: entry.label || "", at: entry.at ?? Date.now() });
  return true;
}
function undoLast(log) {
  return log.pop() || null;
}
function totals(log, players) {
  const t = {};
  players.forEach((p) => t[p.id] = 0);
  for (const e of log) for (const s of e.sips) if (s.pid in t) t[s.pid] += s.n;
  return t;
}
function blank() {
  return {
    received: 0,
    given: 0,
    gambleSaved: 0,
    gambleExtra: 0,
    gambleCount: 0,
    quizRight: 0,
    quizWrong: 0,
    quizMs: [],
    easyRight: 0,
    easyWrong: 0,
    duelsWon: 0,
    duelsLost: 0,
    votesWon: 0,
    violations: 0,
    chosenByOthers: 0,
    drawSuccess: 0,
    drawFail: 0,
    betrayals: 0,
    peaceChoices: 0,
    sabotageSuccess: 0,
    opponents: {},
    catWins: {},
    catSips: {},
    confidentWrong: 0
  };
}
function computeStats(log, players) {
  const s = {};
  players.forEach((p) => s[p.id] = blank());
  const has = (pid) => pid in s;
  for (const e of log) {
    for (const x of e.sips) {
      if (has(x.pid)) {
        s[x.pid].received += x.n;
        if (e.cat) s[x.pid].catSips[e.cat] = (s[x.pid].catSips[e.cat] || 0) + x.n;
      }
      if (x.from && has(x.from)) s[x.from].given += x.n;
    }
    for (const ev of e.events) {
      const p = s[ev.pid];
      switch (ev.t) {
        case "quiz":
          if (!p) break;
          ev.correct ? p.quizRight++ : p.quizWrong++;
          if (Number.isFinite(ev.ms)) p.quizMs.push(ev.ms);
          if (ev.difficulty <= 2) ev.correct ? p.easyRight++ : p.easyWrong++;
          if (!ev.correct && Number.isFinite(ev.ms) && ev.ms < 3e3) p.confidentWrong++;
          if (ev.correct && e.cat) p.catWins[e.cat] = (p.catWins[e.cat] || 0) + 1;
          break;
        case "duel":
          if (has(ev.winner)) {
            s[ev.winner].duelsWon++;
            if (e.cat) s[ev.winner].catWins[e.cat] = (s[ev.winner].catWins[e.cat] || 0) + 1;
            if (has(ev.loser)) s[ev.winner].opponents[ev.loser] = (s[ev.winner].opponents[ev.loser] || 0) + 1;
          }
          if (has(ev.loser)) {
            s[ev.loser].duelsLost++;
            if (has(ev.winner)) s[ev.loser].opponents[ev.winner] = (s[ev.loser].opponents[ev.winner] || 0) + 1;
          }
          break;
        case "pair":
          if (has(ev.a) && has(ev.b)) {
            s[ev.a].opponents[ev.b] = (s[ev.a].opponents[ev.b] || 0) + 1;
            s[ev.b].opponents[ev.a] = (s[ev.b].opponents[ev.a] || 0) + 1;
          }
          break;
        case "vote":
          if (p) p.votesWon++;
          break;
        case "chosen":
          if (p) p.chosenByOthers++;
          if (has(ev.by) && p) s[ev.by].opponents[ev.pid] = (s[ev.by].opponents[ev.pid] || 0) + 1;
          break;
        case "violation":
          if (p) p.violations++;
          break;
        case "gamble":
          if (!p) break;
          p.gambleCount++;
          if (ev.delta < 0) p.gambleSaved += -ev.delta;
          if (ev.delta > 0) p.gambleExtra += ev.delta;
          break;
        case "draw":
          if (!p) break;
          ev.success ? p.drawSuccess++ : p.drawFail++;
          if (ev.success && e.cat) p.catWins[e.cat] = (p.catWins[e.cat] || 0) + 1;
          break;
        case "choice":
          if (!p) break;
          if (ev.choice === "betray") p.betrayals++;
          if (ev.choice === "peace") p.peaceChoices++;
          break;
        case "sabotage":
          if (p && ev.success) p.sabotageSuccess++;
          break;
        default:
          break;
      }
    }
  }
  for (const id of Object.keys(s)) {
    const p = s[id];
    const answered = p.quizRight + p.quizWrong;
    p.quizRate = answered ? p.quizRight / answered : null;
    p.avgMs = p.quizMs.length ? p.quizMs.reduce((a, b) => a + b, 0) / p.quizMs.length : null;
    const opp = Object.entries(p.opponents).sort((a, b) => b[1] - a[1])[0];
    p.nemesis = opp ? { pid: opp[0], count: opp[1] } : null;
    const best = Object.entries(p.catWins).sort((a, b) => b[1] - a[1])[0];
    p.bestCategory = best ? best[0] : null;
  }
  return s;
}
function ranking(players, stats, scoreOf = (st) => st.received) {
  const rows = players.map((p) => ({ player: p, score: scoreOf(stats[p.id]) })).sort((a, b) => a.score - b.score);
  let place = 0;
  let last = null;
  rows.forEach((r, i) => {
    if (r.score !== last) place = i + 1;
    r.place = place;
    last = r.score;
  });
  return rows;
}
function teamScores(players, teams, stats) {
  return teams.map((t) => {
    const members = players.filter((p) => p.teamId === t.id);
    const total = members.reduce((a, p) => a + (stats[p.id]?.received || 0), 0);
    return { team: t, members, total, average: members.length ? total / members.length : 0 };
  });
}
var init_ledger = __esm({
  "js/core/ledger.js"() {
    init_config();
  }
});

// js/ui/icons.js
function iconSvg(name, size = 22, extra = "") {
  const body = ICONS[name] || ICONS.info;
  return `<svg class="ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${body}</svg>`;
}
function logoSvg(size = 72) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true">
  <circle cx="32" cy="32" r="30" fill="var(--c-accent)"/>
  <circle cx="32" cy="32" r="25" fill="none" stroke="var(--c-bg)" stroke-width="2" stroke-dasharray="3 3" opacity=".45"/>
  <g transform="rotate(-62 30 36)"><path d="M21 22h18l-2.5 24h-13z" fill="var(--c-bg)"/><path d="M23.2 30h13.6" stroke="var(--c-accent)" stroke-width="2"/></g>
  <path d="M38 45c3 0 7 1 9 3" stroke="var(--c-bg)" stroke-width="3" stroke-linecap="round" fill="none"/>
  <rect x="44" y="11" width="6" height="17" rx="3" fill="var(--c-bg)"/><circle cx="47" cy="34" r="3.4" fill="var(--c-bg)"/>
</svg>`;
}
var ICONS;
var init_icons = __esm({
  "js/ui/icons.js"() {
    ICONS = {
      expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
      sound: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
      play: '<path d="M7 4.5v15l12-7.5z"/>',
      users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><path d="M16 4.8a3.3 3.3 0 0 1 0 6.4M18 14.8c2 .6 3.2 2.3 3.5 5.2"/>',
      plus: '<path d="M12 5v14M5 12h14"/>',
      minus: '<path d="M5 12h14"/>',
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
      trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
      chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
      cards: '<rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>',
      layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5"/>',
      pause: '<path d="M8 5v14M16 5v14"/>',
      undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
      skip: '<path d="M5 5l9 7-9 7zM19 5v14"/>',
      check: '<path d="m4 12.5 5 5L20 6.5"/>',
      crown: '<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
      dice: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.2" fill="currentColor"/><circle cx="16" cy="16" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
      wheel: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',
      brush: '<path d="M14 4l6 6-8 8-6-6z"/><path d="M6 12c-2 0-3 1.5-3 3.5S2 20 2 20s3 0 4.5-1 2-2.5 1.5-4"/>',
      bucket: '<path d="M4 11.5 11 4.5l7.5 7.5-6.5 6.5a1.5 1.5 0 0 1-2 0L4 12.5z"/><path d="M4 11.5h14M8.5 7 6 4.5"/><path d="M20.5 15.5c.8 1.3 1.3 2.2 1.3 3a1.3 1.3 0 0 1-2.6 0c0-.8.5-1.7 1.3-3z"/>',
      eraser: '<path d="m15 4 5 5-10 10H5l-2-2z"/><path d="M9 10l5 5M10 19h10"/>',
      beer: '<path d="M5 7h10v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2z"/><path d="M15 10h2.5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H15"/><path d="M5 7c0-2 1.5-3.5 3.5-3 1-1.3 3-1.3 4 0 1.5 0 2.5 1.5 2.5 3"/>',
      glass: '<path d="M6 3h12l-1.5 17a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1z"/><path d="M6.5 9h11"/>',
      wine: '<path d="M8 3h8c0 5-1.5 8-4 8s-4-3-4-8zM12 11v9M8 21h8"/>',
      cocktail: '<path d="M4 4h16l-8 9zM12 13v7M8 20h8"/><path d="M16 4l2-2"/>',
      shot: '<path d="M7 7h10l-1.5 13h-7z"/><path d="M8 11h8"/>',
      bottle: '<path d="M10 2h4v4l2 3v12a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 13h8"/>',
      lemon: '<ellipse cx="12" cy="12" rx="8" ry="6" transform="rotate(-30 12 12)"/><path d="M8 16 16 8"/>',
      star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
      bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
      skull: '<path d="M12 3a8 8 0 0 0-5 14.2V20h10v-2.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="11" r="1.6"/><circle cx="15" cy="11" r="1.6"/><path d="M10 20v-2M14 20v-2"/>',
      heart: '<path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z"/>',
      eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      eyeOff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/>',
      copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
      upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
      download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
      tv: '<rect x="2" y="5" width="20" height="13" rx="2"/><path d="M8 21h8M8 2l4 3 4-3"/>',
      phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>',
      flame: '<path d="M12 22c4 0 7-2.8 7-7 0-3.5-2.5-6-4-8-.5 2-1.5 3-3 3 0-3-1-6-4-8 .5 3-4 6-4 12 0 4.2 3.5 8 8 8z"/>',
      moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
      swords: '<path d="M14.5 17.5 3 6V3h3l11.5 11.5M13 19l6-6M16 16l4 4M19 21l2-2"/><path d="M9.5 6.5 14 2h3v3l-4.5 4.5M5 14l-2 2 3 3 2-2"/>',
      brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3h1V4z"/><path d="M15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3h-1V4z"/>',
      palette: '<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/>',
      scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
      mask: '<path d="M3 6c3-1.5 15-1.5 18 0 0 7-3 11-6 11-1.5 0-2-2-3-2s-1.5 2-3 2c-3 0-6-4-6-11z"/><path d="M7 10.5h3M14 10.5h3"/>',
      coaster: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" stroke-dasharray="2 2"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
      back: '<path d="M15 5l-7 7 7 7"/>',
      refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L4 8M4 4v4h4M4 13a8 8 0 0 0 14.5 4.5L20 16M20 20v-4h-4"/>',
      shuffle: '<path d="M3 7h3c4 0 6 10 10 10h5M3 17h3c1.7 0 3-1.7 4.2-3.8M14 10c.8-1.6 1.6-3 3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
      image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
      mole: '<circle cx="12" cy="13" r="7"/><circle cx="9.5" cy="12" r="1"/><circle cx="14.5" cy="12" r="1"/><path d="M11 15.5h2M6 8 4 5M18 8l2-3"/>',
      redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/>',
      lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
      hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6.5 7S5 18.5 4 16l-1.5-3.5a1.4 1.4 0 0 1 2.4-1.4L8 14"/>',
      timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>'
    };
  }
});

// js/ui/dom.js
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "style" && typeof v === "object") Object.assign(el.style, v);
    else if (k === "icon") el.insertAdjacentHTML("afterbegin", iconSvg(v, attrs.iconSize || 22));
    else if (k === "iconSize") continue;
    else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2), v);
    else if (k === "dataset") Object.assign(el.dataset, v);
    else if (k in el && typeof v !== "string") el[k] = v;
    else el.setAttribute(k, v === true ? "" : v);
  }
  append(el, kids);
  return el;
}
function append(el, kids) {
  for (const k of kids.flat(Infinity)) {
    if (k == null || k === false) continue;
    el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  }
}
function icon(name, size = 22) {
  const span = document.createElement("span");
  span.className = "icw";
  span.innerHTML = iconSvg(name, size);
  return span;
}
function clear(el) {
  while (el.firstChild) el.removeChild(el.firstChild);
  return el;
}
function btn(label, onClick, { kind = "secondary", iconName = null, lock: lock2 = 400, cls = "", disabled = false, title = null } = {}) {
  let busy = false;
  const b = h("button", { class: `btn btn-${kind} ${cls}`, type: "button", disabled, title: title || null, "aria-label": title || null });
  if (iconName) b.append(icon(iconName, 20));
  if (label) b.append(h("span", {}, label));
  b.addEventListener("click", (e) => {
    if (busy || b.disabled) return;
    busy = true;
    setTimeout(() => busy = false, lock2);
    onClick?.(e);
  });
  return b;
}
function toast(msg, kind = "info") {
  let el = document.getElementById("toast");
  if (!el) {
    el = h("div", { id: "toast", role: "status", "aria-live": "polite" });
    document.body.append(el);
  }
  el.textContent = msg;
  el.className = `show ${kind}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.className = "", 2600);
}
function confirmDialog(title, text, { ok = "OK", cancel = "Abbrechen", danger = false } = {}) {
  return new Promise((resolve) => {
    const close = (v) => {
      wrap.remove();
      resolve(v);
    };
    const wrap = h(
      "div",
      { class: "overlay", role: "dialog", "aria-modal": "true" },
      h(
        "div",
        { class: "sheet" },
        h("h2", {}, title),
        text ? h("p", { class: "muted" }, text) : null,
        h("div", { class: "row end" }, cancel ? btn(cancel, () => close(false)) : null, btn(ok, () => close(true), { kind: danger ? "danger" : "primary" }))
      )
    );
    document.body.append(wrap);
    wrap.querySelector(".btn-primary, .btn-danger")?.focus();
  });
}
function sheet(title, render10, { wide = false, pub = false, closable = true } = {}) {
  return new Promise((resolve) => {
    const close = (v) => {
      wrap.remove();
      resolve(v);
    };
    const body = h("div", { class: "sheet-body" });
    const wrap = h(
      "div",
      { class: "overlay", role: "dialog", "aria-modal": "true", "data-public": pub || null },
      h(
        "div",
        { class: `sheet ${wide ? "wide" : ""}` },
        h("div", { class: "sheet-head" }, h("h2", {}, title), closable ? btn("", () => close(null), { kind: "ghost", iconName: "x", title: "Schlie\xDFen" }) : null),
        body
      )
    );
    document.body.append(wrap);
    render10(body, close);
  });
}
function field(label, input, hint) {
  return h("label", { class: "field" }, h("span", { class: "field-label" }, label), input, hint ? h("span", { class: "hint" }, hint) : null);
}
function toggle(label, checked, onChange, hint) {
  const input = h("input", { type: "checkbox", checked, onchange: (e) => onChange(e.target.checked) });
  return h("label", { class: "toggle" }, h("span", { class: "toggle-text" }, h("span", {}, label), hint ? h("small", { class: "muted" }, hint) : null), input, h("span", { class: "switch", "aria-hidden": "true" }));
}
function segmented(options, value, onChange, { name = "seg" } = {}) {
  const wrap = h("div", { class: "seg", role: "radiogroup" });
  for (const o of options) {
    const b = h("button", { type: "button", class: `seg-btn ${String(o.value) === String(value) ? "on" : ""}`, role: "radio", "aria-checked": String(String(o.value) === String(value)) }, o.label);
    b.addEventListener("click", () => {
      wrap.querySelectorAll(".seg-btn").forEach((x) => {
        x.classList.remove("on");
        x.setAttribute("aria-checked", "false");
      });
      b.classList.add("on");
      b.setAttribute("aria-checked", "true");
      onChange(o.value);
    });
    wrap.append(b);
  }
  return wrap;
}
var toastTimer;
var init_dom = __esm({
  "js/ui/dom.js"() {
    init_icons();
    toastTimer = null;
  }
});

// js/net/socket.js
function wsUrl() {
  const proto = location.protocol === "https:" ? "wss:" : "ws:";
  return `${proto}//${location.host}/ws`;
}
function openSocket({ onOpen, onMessage: onMessage2, onState }) {
  let ws = null;
  let stopped = false;
  let retry = 0;
  let timer2 = null;
  let lastSeen = Date.now();
  const pinger = setInterval(() => {
    if (ws?.readyState !== WebSocket.OPEN) return;
    if (Date.now() - lastSeen > PING_MS * 2.5) {
      try {
        ws.close();
      } catch {
      }
      return;
    }
    try {
      ws.send('{"t":"ping"}');
    } catch {
    }
  }, PING_MS);
  const connect2 = () => {
    onState?.("connecting");
    try {
      ws = new WebSocket(wsUrl());
    } catch {
      return schedule2();
    }
    ws.onopen = () => {
      retry = 0;
      lastSeen = Date.now();
      onState?.("open");
      onOpen?.();
    };
    ws.onmessage = (e) => {
      lastSeen = Date.now();
      let m;
      try {
        m = JSON.parse(e.data);
      } catch {
        return;
      }
      if (m.t === "pong") return;
      onMessage2?.(m);
    };
    ws.onclose = () => {
      if (!stopped) {
        onState?.("connecting");
        schedule2();
      }
    };
    ws.onerror = () => {
    };
  };
  const schedule2 = () => {
    clearTimeout(timer2);
    timer2 = setTimeout(connect2, Math.min(5e3, 500 * 2 ** retry++));
  };
  const wake = () => {
    if (!stopped && document.visibilityState === "visible" && ws?.readyState === WebSocket.CLOSED) {
      clearTimeout(timer2);
      connect2();
    }
  };
  document.addEventListener("visibilitychange", wake);
  connect2();
  return {
    send(msg) {
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(msg));
        return true;
      }
      return false;
    },
    close() {
      stopped = true;
      clearTimeout(timer2);
      clearInterval(pinger);
      document.removeEventListener("visibilitychange", wake);
      try {
        ws?.close();
      } catch {
      }
      onState?.("closed");
    }
  };
}
function serverInfo() {
  if (!infoPromise) {
    infoPromise = (async () => {
      if (!/^https?:$/.test(location.protocol)) return null;
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 2e3);
      try {
        const res = await fetch("api/info", { cache: "no-store", signal: ctrl.signal });
        if (!res.ok) return null;
        const info = await res.json();
        return info?.app === "geht-auf-dich" && info.multiplayer ? info : null;
      } catch {
        return null;
      } finally {
        clearTimeout(t);
      }
    })();
  }
  return infoPromise;
}
var PING_MS, infoPromise;
var init_socket = __esm({
  "js/net/socket.js"() {
    PING_MS = 25e3;
    infoPromise = null;
  }
});

// js/net/serialize.js
function snapshot(el) {
  const clone = el.cloneNode(true);
  const src = el.querySelectorAll("input, textarea, select");
  const dst = clone.querySelectorAll("input, textarea, select");
  src.forEach((s, i) => {
    const d = dst[i];
    if (s.type === "checkbox" || s.type === "radio") d.toggleAttribute("checked", s.checked);
    else if (s.tagName === "TEXTAREA") d.textContent = s.value;
    else if (s.tagName !== "SELECT") d.setAttribute("value", s.value);
  });
  clone.querySelectorAll("[data-private], canvas, script").forEach((x) => x.remove());
  clone.querySelectorAll("img").forEach((img) => {
    const s = img.getAttribute("src") || "";
    if (s.length > MAX_IMG) img.removeAttribute("src");
  });
  return clone.innerHTML;
}
function setSafeHtml(target, html) {
  const tpl = document.createElement("template");
  tpl.innerHTML = String(html || "");
  tpl.content.querySelectorAll(BAD_TAGS).forEach((x) => x.remove());
  tpl.content.querySelectorAll("*").forEach((el) => {
    for (const a of [...el.attributes]) {
      const n = a.name.toLowerCase();
      const v = a.value.trim().toLowerCase();
      if (n.startsWith("on")) el.removeAttribute(a.name);
      else if ((n === "href" || n === "src" || n === "xlink:href") && !(v.startsWith("data:image/") || v.startsWith("#") || v === "")) el.removeAttribute(a.name);
    }
  });
  target.replaceChildren(tpl.content);
}
var MAX_IMG, BAD_TAGS;
var init_serialize = __esm({
  "js/net/serialize.js"() {
    MAX_IMG = 35e4;
    BAD_TAGS = "script, iframe, object, embed, link, meta, base, form, style";
  }
});

// js/net/public.js
function scrubbedSnapshot(el) {
  if (!el) return "";
  const tpl = document.createElement("template");
  tpl.innerHTML = snapshot(el);
  tpl.content.querySelectorAll(PRIVATE_SELECTOR).forEach((x) => x.remove());
  return tpl.innerHTML;
}
function topPublicOverlay() {
  const list = [...document.querySelectorAll(".overlay[data-public]")];
  const top = list[list.length - 1];
  return top ? scrubbedSnapshot(top) : "";
}
function secretPhase() {
  if (document.querySelector(".overlay.secret .secret-cover .remote-wait")) return "Geheime Runde l\xE4uft \u2026 schaut auf eure Handys.";
  if (document.querySelector(".overlay.secret")) return "Geheime Runde l\xE4uft \u2026 das Handy wird verdeckt weitergegeben.";
  if (document.querySelector(".draw-overlay")) return "Es wird gezeichnet \u2026 ratet mit!";
  return null;
}
function publicState(app2, net = {}) {
  const game = app2?.game || null;
  const inGame = !!game && (app2.screen === "game" || app2.screen === "end");
  const root2 = document.getElementById("app");
  let board = [];
  let rules = [];
  let tab = null;
  let turn = null;
  if (game) {
    const t = totals(game.s.log, game.players);
    board = game.players.map((p) => ({ id: p.id, name: p.name, color: p.color, sips: t[p.id] || 0 })).sort((a, b) => b.sips - a.sips);
    rules = (game.s.rules || []).map((r) => ({ name: String(r.name || ""), remaining: Number(r.remaining) || 0 }));
    if (game.s.openTab) tab = { holder: game.player(game.s.openTab.holder)?.name || "?", remaining: Number(game.s.openTab.remaining) || 0 };
    const cur = game.s.current;
    if (cur && !HIDE_TURN.has(cur.type) && cur.players?.length) {
      const p = game.player(cur.players[0]);
      if (p) turn = { name: p.name, color: p.color };
    }
  }
  const msg = {
    t: "view",
    screen: inGame ? app2.screen : "lobby",
    mode: inGame ? game.mode.name : null,
    modeColor: inGame ? game.mode.color || null : null,
    round: inGame ? game.s.round : 0,
    turn: inGame ? turn : null,
    board,
    rules: inGame ? rules : [],
    tab: inGame ? tab : null,
    hint: inGame ? secretPhase() : null,
    html: inGame ? scrubbedSnapshot(root2) : "",
    overlay: inGame ? topPublicOverlay() : "",
    style: document.body.getAttribute("style") || "",
    joined: (net.joined || []).map((d) => ({ name: String(d.name || ""), online: !!d.online })),
    code: net.code || null,
    joinUrl: net.joinUrl || null
  };
  return assertPublic(msg);
}
function assertPublic(msg) {
  if (!msg || !PUBLIC_TYPES.has(msg.t)) throw new Error(`Nicht \xF6ffentlicher Nachrichtentyp: ${msg?.t}`);
  const walk = (v, path) => {
    if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${path}[${i}]`));
    if (v && typeof v === "object") {
      for (const [k, x] of Object.entries(v)) {
        if (FORBIDDEN_KEYS.has(k)) throw new Error(`Geheimes Feld in \xF6ffentlicher Nachricht: ${path}.${k}`);
        walk(x, `${path}.${k}`);
      }
    } else if (typeof v === "string" && /class="[^"]*\b(secret-body|remote-stage|draw-overlay)\b|data-private/.test(v)) {
      throw new Error(`Geheimer Bereich in \xF6ffentlicher Nachricht: ${path}`);
    }
  };
  walk(msg, "msg");
  return msg;
}
var PUBLIC_TYPES, FORBIDDEN_KEYS, HIDE_TURN, PRIVATE_SELECTOR, isBroadcast;
var init_public = __esm({
  "js/net/public.js"() {
    init_serialize();
    init_ledger();
    PUBLIC_TYPES = /* @__PURE__ */ new Set(["view", "draw"]);
    FORBIDDEN_KEYS = /* @__PURE__ */ new Set(["role", "roles", "mole", "moleText", "saboteur", "saboteurs", "secret", "sid", "token", "votes", "choice", "choices", "term", "answers", "hidden", "deviceSecret"]);
    HIDE_TURN = /* @__PURE__ */ new Set(["mole", "saboteur", "vote", "custom", "allquiz"]);
    PRIVATE_SELECTOR = '[data-private], .secret-body, .secret-cover, .remote-stage, .draw-overlay, .peek, [data-photo], input[type="password"]';
    isBroadcast = (to) => to === "all" || to === "tv" || to === "players";
  }
});

// js/net/host.js
function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "null");
  } catch {
    return null;
  }
}
function persist(v) {
  try {
    v ? localStorage.setItem(KEY, JSON.stringify(v)) : localStorage.removeItem(KEY);
  } catch {
  }
}
var KEY, listeners, host;
var init_host = __esm({
  "js/net/host.js"() {
    init_socket();
    init_events();
    init_public();
    KEY = "gad.net";
    listeners = /* @__PURE__ */ new Set();
    host = {
      info: null,
      // Serverinfo oder null (z. B. im Artefakt / offline)
      state: "off",
      // off | connecting | open
      wasOpen: false,
      // war schon verbunden → „Verbindung wird wiederhergestellt …“
      code: null,
      token: null,
      devices: [],
      // { id, role, name, online }
      links: {},
      // deviceId → [playerIds]
      sock: null,
      onHello: null,
      // (device) => void, von der App gesetzt
      async init() {
        this.info = await serverInfo();
        const saved = load();
        if (this.info && saved?.code) {
          this.code = saved.code;
          this.token = saved.token;
          this.links = saved.links || {};
          this.open();
        }
        emit("net:changed");
        return this.info;
      },
      get available() {
        return !!this.info;
      },
      get active() {
        return this.state !== "off";
      },
      get reconnecting() {
        return this.state === "connecting" && this.wasOpen;
      },
      /** Spieler-IDs, die gerade ein eigenes, verbundenes Handy haben. */
      playersWithDevice() {
        if (this.state !== "open") return [];
        return Object.keys(this.links).filter((id) => this.devices.some((d) => d.id === id && d.online && d.role === "player")).flatMap((id) => this.links[id]);
      },
      open() {
        if (!this.info || this.sock) return;
        this.state = "connecting";
        this.sock = openSocket({
          onOpen: () => this.sock.send(this.code && this.token ? { t: "host:resume", code: this.code, token: this.token } : { t: "host:create" }),
          onMessage: (m) => this.handle(m),
          onState: (s) => {
            if (s === "closed") return;
            this.state = "connecting";
            if (s !== "open") for (const d of this.devices) d.online = false;
            emit("net:changed");
          }
        });
        emit("net:changed");
      },
      close() {
        this.sock?.close();
        this.sock = null;
        this.state = "off";
        this.wasOpen = false;
        this.code = null;
        this.token = null;
        this.devices = [];
        this.links = {};
        persist(null);
        emit("net:changed");
      },
      save() {
        persist({ code: this.code, token: this.token, links: this.links });
      },
      handle(m) {
        switch (m.t) {
          case "room":
            this.code = m.code;
            this.token = m.token;
            this.devices = m.devices || [];
            this.state = "open";
            this.wasOpen = true;
            this.save();
            emit("net:changed");
            for (const d of this.devices) if (d.online) this.sendMe(d.id);
            break;
          case "devices": {
            const before = new Set(this.devices.filter((d) => d.online).map((d) => d.id));
            this.devices = m.devices;
            for (const id of Object.keys(this.links)) if (!this.devices.some((d) => d.id === id)) delete this.links[id];
            this.save();
            emit("net:changed");
            for (const d of this.devices) if (d.online && !before.has(d.id)) emit("net:online", d);
            break;
          }
          case "hello": {
            const d = this.devices.find((x) => x.id === m.deviceId);
            if (d) this.onHello?.(d);
            this.sendMe(m.deviceId);
            for (const fn of listeners) fn(m.deviceId, { t: "_hello" });
            emit("net:hello", d);
            break;
          }
          case "from":
            for (const fn of listeners) fn(m.deviceId, m.msg || {});
            break;
          case "error":
            if (m.code === "noroom") {
              this.code = null;
              this.token = null;
              this.links = {};
              this.sock?.send({ t: "host:create" });
            }
            break;
          default:
        }
      },
      send(to, msg) {
        if (isBroadcast(to)) {
          try {
            assertPublic(msg);
          } catch (e) {
            console.warn("[Mehrger\xE4temodus] blockiert:", e.message);
            return false;
          }
        }
        return this.sock?.send({ t: "to", to, msg }) || false;
      },
      kick(deviceId) {
        this.sock?.send({ t: "kick", deviceId });
        delete this.links[deviceId];
        this.save();
      },
      listen(fn) {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      /** Online-Gerät, das diesem Spieler zugeordnet ist (für geheime Eingaben). */
      deviceForPlayer(pid) {
        if (this.state !== "open") return null;
        const id = Object.keys(this.links).find((d) => this.links[d].includes(pid));
        const dev = id && this.devices.find((d) => d.id === id && d.online && d.role === "player");
        return dev || null;
      },
      playersOf(deviceId) {
        return this.links[deviceId] || [];
      },
      link(deviceId, pid, on2 = true) {
        const cur = new Set(this.links[deviceId] || []);
        if (on2) {
          for (const k of Object.keys(this.links)) this.links[k] = this.links[k].filter((x) => x !== pid);
          cur.add(pid);
        } else cur.delete(pid);
        this.links[deviceId] = [...cur];
        this.save();
        this.sendMe(deviceId);
        emit("net:changed");
      },
      unlinkPlayer(pid) {
        for (const k of Object.keys(this.links)) this.links[k] = this.links[k].filter((x) => x !== pid);
        this.save();
      },
      /** Teilt einem Gerät mit, welche Spieler es vertritt. Die Namen ergänzt die App über playerLookup. */
      playerLookup: () => null,
      sendMe(deviceId) {
        const dev = this.devices.find((d) => d.id === deviceId);
        if (dev && dev.role !== "player") return;
        const players = this.playersOf(deviceId).map((id) => this.playerLookup(id)).filter(Boolean).map((p) => ({ id: p.id, name: p.name, color: p.color }));
        this.send(deviceId, { t: "me", players });
      },
      /** Adresse, unter der andere Geräte den Server erreichen. */
      baseUrl() {
        const local = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
        const ip = this.info?.ips?.[0];
        const origin = local && ip ? `http://${ip}:${this.info.port}` : location.origin;
        return origin + location.pathname.replace(/index\.html$/, "");
      },
      joinUrl() {
        return `${this.baseUrl()}#join-${this.code}`;
      },
      tvUrl() {
        return `${this.baseUrl()}#tv-${this.code}`;
      }
    };
  }
});

// js/net/secretBridge.js
function remoteSecret(device, player, title, render10, fallback, { quiet = false } = {}) {
  return new Promise((resolve) => {
    const sid = `s${Date.now().toString(36)}${++seq}`;
    let finished = false;
    let rid = 0;
    let timer2 = null;
    const box = h("div", { class: "secret-body" });
    const stage = h("div", { class: "overlay remote-stage", "aria-hidden": "true" }, box);
    const wait = h(
      "div",
      { class: "overlay secret", role: "dialog", "aria-modal": "true" },
      h(
        "div",
        { class: "secret-cover" },
        h("div", { class: "avatar xl", style: { background: player.color } }, String(player.name).slice(0, 2).toUpperCase()),
        h("p", { class: "muted" }, "Geheime Eingabe l\xE4uft auf dem Handy von"),
        h("h1", {}, player.name),
        h("p", { class: "muted small" }, title),
        h("div", { class: "remote-wait" }, h("span", { class: "dot-pulse" }), "Warte auf Eingabe \u2026"),
        btn("Stattdessen hier eingeben", () => {
          abort();
          fallback().then(resolve);
        }, { kind: "ghost" })
      )
    );
    const push = () => {
      clearTimeout(timer2);
      timer2 = setTimeout(() => {
        if (finished) return;
        box.querySelectorAll("*").forEach((el) => {
          if (!el.dataset.rid) el.dataset.rid = String(++rid);
        });
        obs2.takeRecords();
        host.send(device.id, { t: "secret", sid, title, name: player.name, color: player.color, html: snapshot(box) });
      }, 40);
    };
    const obs2 = new MutationObserver(push);
    const unlisten = host.listen((from, msg) => {
      if (from !== device.id || finished) return;
      if (msg.t === "_hello" || msg.t === "need") return push();
      if (msg.t !== "ev" || msg.sid !== sid) return;
      const el = box.querySelector(`[data-rid="${CSS.escape(String(msg.rid))}"]`);
      if (!el) return;
      if (msg.kind === "input") {
        el.value = String(msg.value ?? "").slice(0, 500);
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (msg.kind === "check") {
        el.checked = !!msg.value;
        el.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (msg.kind === "enter") {
        el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
      } else if (msg.kind === "click") {
        el.click();
      }
    });
    let dropTimer = null;
    const checkDevice = () => {
      if (finished) return;
      const serverDown = host.state !== "open";
      const online = !serverDown && host.devices.some((d) => d.id === device.id && d.online);
      if (online) {
        clearTimeout(dropTimer);
        dropTimer = null;
        return;
      }
      if (dropTimer) return;
      dropTimer = setTimeout(() => {
        if (finished) return;
        const stillOff = host.state !== "open" || !host.devices.some((d) => d.id === device.id && d.online);
        if (!stillOff) {
          dropTimer = null;
          return;
        }
        abort();
        fallback().then(resolve);
      }, serverDown ? SERVER_GRACE_MS : DROP_GRACE_MS);
    };
    const offNet = on("net:changed", checkDevice);
    const cleanup = () => {
      finished = true;
      clearTimeout(timer2);
      clearTimeout(dropTimer);
      offNet?.();
      obs2.disconnect();
      unlisten();
      stage.remove();
      wait.remove();
    };
    const close = (v) => {
      if (finished) return;
      cleanup();
      host.send(device.id, { t: "secret:end", sid });
      resolve(v);
    };
    function abort() {
      if (finished) return;
      cleanup();
      host.send(device.id, { t: "secret:end", sid, aborted: true });
    }
    document.body.append(...quiet ? [stage] : [stage, wait]);
    render10(box, close);
    obs2.observe(box, { subtree: true, childList: true, attributes: true, characterData: true });
    push();
  });
}
var DROP_GRACE_MS, SERVER_GRACE_MS, seq;
var init_secretBridge = __esm({
  "js/net/secretBridge.js"() {
    init_dom();
    init_host();
    init_serialize();
    init_events();
    DROP_GRACE_MS = 8e3;
    SERVER_GRACE_MS = 45e3;
    seq = 0;
  }
});

// js/ui/feedback.js
function sound(kind = "tap") {
  if (!store.settings.sound) return;
  try {
    ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
    let t = ctx.currentTime;
    for (const [f, d] of TONES[kind] || TONES.tap) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "triangle";
      o.frequency.value = f;
      g.gain.setValueAtTime(1e-4, t);
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.01);
      g.gain.exponentialRampToValueAtTime(1e-4, t + d);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + d + 0.02);
      t += d;
    }
  } catch {
  }
}
function vibrate(pattern = 20) {
  if (!store.settings.vibration) return;
  try {
    if (navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(pattern);
  } catch {
  }
}
function applyMotionSetting() {
  document.documentElement.classList.toggle("no-motion", !store.settings.animations);
}
function animate(el, cls) {
  if (!store.settings.animations || !el) return;
  el.classList.remove(cls);
  void el.offsetWidth;
  el.classList.add(cls);
}
var ctx, TONES;
var init_feedback = __esm({
  "js/ui/feedback.js"() {
    init_store();
    ctx = null;
    TONES = {
      tap: [[660, 0.04]],
      reveal: [[523, 0.07], [784, 0.1]],
      good: [[523, 0.07], [659, 0.07], [784, 0.12]],
      bad: [[311, 0.12], [233, 0.18]],
      tick: [[880, 0.03]],
      win: [[523, 0.08], [659, 0.08], [784, 0.08], [1047, 0.2]]
    };
  }
});

// js/core/wheel.js
function wheelFields(playerCount, exHouseRule, fields = WHEEL.fields) {
  let f = fields.map((x) => ({ ...x }));
  if (playerCount <= 2) {
    const round = f.find((x) => x.id === "round");
    const half = f.find((x) => x.id === "half");
    if (round && half) {
      half.probability += round.probability;
      f = f.filter((x) => x.id !== "round");
    }
  }
  if (!exHouseRule) {
    const ex = f.find((x) => x.id === "ex");
    if (ex && ex.extreme) Object.assign(ex, { label: `EX-Ersatz: ${EXTREME_WHEEL.exSips} Schl\xFCcke` });
    else if (ex) Object.assign(ex, { label: "Zwei Schl\xFCcke", short: "2" });
  }
  return f;
}
function spinWheel(fields, rng) {
  const r = rng.next() * 100;
  let acc = 0;
  for (let i = 0; i < fields.length; i++) {
    acc += fields[i].probability;
    if (r < acc) return { index: i, field: fields[i], offset: rng.next() };
  }
  return { index: fields.length - 1, field: fields[fields.length - 1], offset: rng.next() };
}
function segments(fields) {
  let a = 0;
  return fields.map((f) => {
    const start = a;
    a += f.probability / 100 * 360;
    return { ...f, start, end: a };
  });
}
function landingAngle(fields, index, offset, turns = 5) {
  const seg = segments(fields)[index];
  const inner = seg.start + (seg.end - seg.start) * (0.15 + 0.7 * offset);
  return turns * 360 + (360 - inner);
}
function wheelOutcome(field2, player, others, rng, stake = WHEEL.stake) {
  switch (field2.id) {
    case "free":
      return { sips: [], delta: -stake, text: `${player.name} ist freigesprochen. Keine Schl\xFCcke!` };
    case "half": {
      const mate = rng.pick(others);
      return { sips: [{ pid: player.id, n: 1 }, { pid: mate.id, n: 1 }], delta: -1, text: `${player.name} und ${mate.name} trinken je einen Schluck.` };
    }
    case "round":
      return { sips: [player, ...others].map((p) => ({ pid: p.id, n: 1 })), delta: 1 - stake, text: "Lokalrunde! Alle trinken einen Schluck." };
    case "double":
      return { sips: [{ pid: player.id, n: stake * 2 }], delta: stake, text: `Verdoppelt! ${player.name} trinkt ${stake * 2} Schl\xFCcke.` };
    case "triple":
      return { sips: [{ pid: player.id, n: stake * 3 }], delta: stake * 2, text: `Verdreifacht! ${player.name} trinkt ${stake * 3} Schl\xFCcke.` };
    case "ex":
      if (field2.extreme) {
        const n = EXTREME_WHEEL.exSips;
        return {
          sips: [{ pid: player.id, n }],
          delta: n - stake,
          text: field2.label === "EX" ? `EX! ${player.name} leert das Glas. Gez\xE4hlt werden ${n} Schl\xFCcke.` : `${player.name} trinkt ${n} Schl\xFCcke (EX-Ersatz).`
        };
      }
      return {
        sips: [{ pid: player.id, n: stake }],
        delta: 0,
        text: field2.label.startsWith("EX") ? `EX! ${player.name} leert den (alkoholfreien) Rest. Gez\xE4hlt werden ${stake} Schl\xFCcke.` : `${player.name} trinkt die urspr\xFCnglichen ${stake} Schl\xFCcke.`
      };
    default:
      return { sips: [{ pid: player.id, n: stake }], delta: 0, text: `${player.name} trinkt ${stake} Schl\xFCcke.` };
  }
}
function extremeStake(n) {
  return Math.max(n, EXTREME_WHEEL.minStake);
}
function isIdiotQuestion(card) {
  return card?.type === "quiz" && (card.difficulty === 1 || card.cat === "dumb");
}
var init_wheel = __esm({
  "js/core/wheel.js"() {
    init_config();
  }
});

// js/ui/wheelView.js
function arc(cx, cy, r, a0, a1) {
  const rad = (a) => (a - 90) * Math.PI / 180;
  const x0 = cx + r * Math.cos(rad(a0));
  const y0 = cy + r * Math.sin(rad(a0));
  const x1 = cx + r * Math.cos(rad(a1));
  const y1 = cy + r * Math.sin(rad(a1));
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${cx},${cy} L${x0},${y0} A${r},${r} 0 ${large} 1 ${x1},${y1} Z`;
}
function renderWheel(fields, result, onDone, { extreme = false } = {}) {
  const wrap = document.createElement("div");
  wrap.className = extreme ? "wheel extreme" : "wheel";
  const svg = svgEl("svg", { viewBox: "0 0 200 200", class: "wheel-svg", role: "img", "aria-label": extreme ? "Extrem-Rad" : "Gl\xFCcksrad" });
  const g = svgEl("g", { class: "wheel-rot" });
  for (const s of segments(fields)) {
    g.append(svgEl("path", { d: arc(100, 100, 96, s.start, s.end), fill: s.color, stroke: "#10111A", "stroke-width": 2 }));
    const mid = (s.start + s.end) / 2;
    const t = svgEl("text", { x: 100, y: 34, "text-anchor": "middle", transform: `rotate(${mid} 100 100)`, class: "wheel-label" });
    t.textContent = s.short;
    g.append(t);
  }
  g.append(svgEl("circle", { cx: 100, cy: 100, r: 14, fill: "#10111A" }));
  svg.append(g);
  const pointer = svgEl("path", { d: "M100,14 L91,0 L109,0 Z", fill: "#F8F9FF", class: "wheel-pointer" });
  svg.append(pointer);
  wrap.append(svg);
  const target = landingAngle(fields, result.index, result.offset);
  const animated = store.settings.animations;
  const dur = animated ? WHEEL.spinDurationMs : 0;
  g.style.transformOrigin = "100px 100px";
  g.style.transition = animated ? `transform ${dur}ms cubic-bezier(.17,.67,.21,1)` : "none";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    g.style.transform = `rotate(${target}deg)`;
  }));
  wrap.dataset.rotation = String(target);
  wrap.dataset.duration = String(dur || WHEEL.spinDurationMs);
  wrap.dataset.wheel = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  setTimeout(onDone, dur + 80);
  return wrap;
}
var NS, svgEl;
var init_wheelView = __esm({
  "js/ui/wheelView.js"() {
    init_wheel();
    init_config();
    init_store();
    NS = "http://www.w3.org/2000/svg";
    svgEl = (tag, attrs) => {
      const e = document.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      return e;
    };
  }
});

// js/ui/kit.js
var kit_exports = {};
__export(kit_exports, {
  avatar: () => avatar,
  consequence: () => consequence,
  countdown: () => countdown,
  extremeSpin: () => extremeSpin,
  initials: () => initials,
  penalty: () => penalty,
  pickPlayer: () => pickPlayer,
  playerGrid: () => playerGrid,
  playerTag: () => playerTag,
  secret: () => secret,
  sipsText: () => sipsText,
  stopTimers: () => stopTimers
});
function secret(player, title, render10, { local = false, quiet = false } = {}) {
  const device = !local && host.deviceForPlayer(player.id);
  if (device) return remoteSecret(device, player, title, render10, () => localSecret(player, title, render10), { quiet });
  return localSecret(player, title, render10);
}
function localSecret(player, title, render10) {
  return new Promise((resolve) => {
    const wrap = h("div", { class: "overlay secret", role: "dialog", "aria-modal": "true" });
    const close = (v) => {
      wrap.remove();
      resolve(v);
    };
    const cover = h(
      "div",
      { class: "secret-cover" },
      h("div", { class: "avatar xl", style: { background: player.color } }, initials(player.name)),
      h("p", { class: "muted" }, "Handy verdeckt weitergeben an"),
      h("h1", {}, player.name),
      h("p", { class: "muted small" }, title),
      btn(`Ich bin ${player.name}, aufdecken`, () => {
        sound("reveal");
        clear(wrap);
        const box = h("div", { class: "secret-body" });
        wrap.append(box);
        render10(box, close);
      }, { kind: "primary", iconName: "eye" })
    );
    wrap.append(cover);
    document.body.append(wrap);
  });
}
function initials(name) {
  return String(name || "?").trim().slice(0, 2).toUpperCase();
}
function avatar(player, size = "") {
  return h("span", { class: `avatar ${size}`, style: { background: player.color }, title: player.name }, initials(player.name));
}
function playerTag(player) {
  return h("span", { class: "ptag", style: { "--pc": player.color } }, avatar(player, "sm"), h("span", {}, player.name));
}
function playerGrid(players, onPick, { selected = [], multi = false } = {}) {
  const sel = new Set(selected);
  const grid = h("div", { class: "pgrid" });
  for (const p of players) {
    const b = h("button", { type: "button", class: `pchip ${sel.has(p.id) ? "on" : ""}`, style: { "--pc": p.color }, "aria-pressed": String(sel.has(p.id)) }, avatar(p, "sm"), h("span", {}, p.name));
    b.addEventListener("click", () => {
      sound("tap");
      if (multi) {
        sel.has(p.id) ? sel.delete(p.id) : sel.add(p.id);
        b.classList.toggle("on", sel.has(p.id));
        b.setAttribute("aria-pressed", String(sel.has(p.id)));
        onPick([...sel]);
      } else onPick(p.id);
    });
    grid.append(b);
  }
  return grid;
}
function pickPlayer(players, title) {
  return sheet(title, (body, close) => body.append(playerGrid(players, (id) => close(id))));
}
function stopTimers() {
  if (activeTimer) clearInterval(activeTimer);
  activeTimer = null;
}
function countdown(deadline, onEnd, { total } = {}) {
  stopTimers();
  const el = h("div", { class: "countdown", role: "timer" });
  const bar = h("div", { class: "countdown-bar" });
  const num = h("span", { class: "countdown-num" });
  el.append(bar, num);
  let lastSec = null;
  const tick = () => {
    const left = Math.max(0, deadline - Date.now());
    const sec = Math.ceil(left / 1e3);
    num.textContent = `${sec}`;
    if (total) bar.style.transform = `scaleX(${left / (total * 1e3)})`;
    el.classList.toggle("urgent", sec <= 3);
    if (sec !== lastSec && sec <= 3 && sec > 0) sound("tick");
    lastSec = sec;
    if (left <= 0) {
      stopTimers();
      vibrate([60, 40, 60]);
      onEnd?.();
    }
  };
  tick();
  if (deadline > Date.now()) activeTimer = setInterval(tick, 200);
  return el;
}
async function penalty(ctx2, pid, n, { step = "p", events = [], label = "", from = null } = {}) {
  const { game, inst } = ctx2;
  const player = game.player(pid);
  const wheelOk = game.mode.wheel && game.s.settings.wheel && n === WHEEL.stake && game.canSpin(pid) && !inst.data.wheelUsed?.[step];
  if (!wheelOk) {
    game.commit(inst, step, { sips: [{ pid, n, from }], events, label: label || `${player.name}: ${n}` });
    return { spun: false };
  }
  const choice = await sheet(`${player.name}: ${n} Schl\xFCcke`, (body, close) => {
    const fields2 = wheelFields(game.players.length, game.s.settings.exHouseRule);
    body.append(
      h("p", {}, "Strafe annehmen oder das Gl\xFCcksrad drehen? Das Ergebnis ersetzt die Strafe."),
      h("ul", { class: "odds" }, fields2.map((f) => h("li", {}, h("i", { style: { background: f.color } }), h("span", {}, f.label), h("b", {}, `${f.probability} %`)))),
      h("p", { class: "muted small" }, "Ein Dreh pro Spieler und Spielabschnitt."),
      h("div", { class: "row" }, btn(`${n} Schl\xFCcke annehmen`, () => close("accept"), { kind: "secondary" }), btn("Gl\xFCcksrad drehen", () => close("spin"), { kind: "primary", iconName: "wheel" }))
    );
  }, { pub: true });
  if (choice !== "spin") {
    game.commit(inst, step, { sips: [{ pid, n, from }], events, label: label || `${player.name}: ${n}` });
    return { spun: false };
  }
  inst.data.wheelUsed = { ...inst.data.wheelUsed || {}, [step]: true };
  game.useSpin(pid);
  const fields = wheelFields(game.players.length, game.s.settings.exHouseRule);
  const result = spinWheel(fields, game.rng);
  const others = game.players.filter((p) => p.id !== pid);
  const out = wheelOutcome(result.field, player, others, game.rng, n);
  game.saveRng();
  game.commit(inst, step, { sips: out.sips, events: [...events, { t: "gamble", pid, delta: out.delta, game: "wheel" }], label: `Gl\xFCcksrad: ${result.field.label}` });
  ctx2.save();
  await sheet("Gl\xFCcksrad", (body, close) => {
    const res = h("p", { class: "wheel-result" });
    body.append(renderWheel(fields, result, () => {
      res.textContent = out.text;
      res.classList.add("show");
      sound(out.delta < 0 ? "good" : "bad");
      vibrate(80);
      body.append(btn("Weiter", () => close(), { kind: "primary" }));
    }), res);
  }, { pub: true });
  return { spun: true, outcome: out };
}
async function extremeSpin(ctx2, pid, n, { step = "p", events = [] } = {}) {
  const { game, inst } = ctx2;
  const player = game.player(pid);
  const stake = extremeStake(n);
  const fields = wheelFields(game.players.length, game.s.settings.exHouseRule, EXTREME_WHEEL.fields);
  if (inst.data.extreme?.[step]) return { spun: false };
  {
    await sheet(`${player.name}: Extrem-Rad`, (body, close) => {
      body.append(
        h("p", {}, `Idioten-Frage verhauen! ${player.name} muss das Extrem-Rad drehen. Einsatz: ${sipsText(stake)}.`),
        h("ul", { class: "odds" }, fields.map((f) => h("li", {}, h("i", { style: { background: f.color } }), h("span", {}, f.label), h("b", {}, `${f.probability} %`)))),
        h("p", { class: "muted small" }, "Pflicht: kann nicht \xFCbersprungen werden."),
        btn("Extrem-Rad drehen", () => close("spin"), { kind: "danger", iconName: "wheel", cls: "extreme-spin" })
      );
    }, { pub: true, closable: false });
  }
  const result = spinWheel(fields, game.rng);
  const others = game.players.filter((p) => p.id !== pid);
  const out = wheelOutcome(result.field, player, others, game.rng, stake);
  game.saveRng();
  inst.data.extreme = { ...inst.data.extreme || {}, [step]: true };
  game.commit(inst, step, { sips: out.sips, events: [...events, { t: "gamble", pid, delta: out.delta, game: "extreme" }], label: `Extrem-Rad: ${result.field.label}` });
  ctx2.save();
  await sheet("Extrem-Rad", (body, close) => {
    const res = h("p", { class: "wheel-result" });
    body.append(renderWheel(fields, result, () => {
      res.textContent = out.text;
      res.classList.add("show");
      sound("bad");
      vibrate([80, 40, 80]);
      body.append(btn("Weiter", () => close(), { kind: "primary" }));
    }, { extreme: true }), res);
  }, { pub: true, closable: false });
  return { spun: true, outcome: out };
}
function consequence(text) {
  return h("div", { class: "consequence" }, h("span", { class: "drop" }), h("span", {}, text));
}
function sipsText(n) {
  return n === 1 ? "1 Schluck" : `${n} Schl\xFCcke`;
}
var activeTimer;
var init_kit = __esm({
  "js/ui/kit.js"() {
    init_dom();
    init_host();
    init_secretBridge();
    init_feedback();
    init_config();
    init_wheel();
    init_wheelView();
    activeTimer = null;
  }
});

// js/app/main.js
init_config();
init_store();

// js/core/cards.js
init_config();
var CARD_TYPES = [
  "drink",
  // „Wer schon einmal …“ – Trinkende werden angetippt
  "task",
  // Aufgabe für {spieler1} mit fester Schluckzahl
  "give",
  // {spieler1} verteilt Schlücke
  "vote",
  // Abstimmung (Zeigen auf drei oder geheim)
  "quiz",
  // Quiz: mc | tf | free | estimate
  "peace",
  // Frieden oder Verrat
  "overbook",
  // Überbucht
  "smallprint",
  // Das Kleingedruckte (mehrstufig)
  "bid",
  // Wer hat die größeren Eier?
  "duel",
  // Zwei Spieler, Gastgeber tippt Verlierer
  "rule",
  // Sonderregel
  "gamble",
  // Casino-Spiele
  "draw",
  // Zeichnen
  "mole",
  // Der Maulwurf
  "saboteur",
  // Der Doppelagent
  "couple",
  // Vorhersage zu zweit
  "team",
  // Teamduell
  "opentab",
  // Offene Rechnung
  "allquiz",
  // Alle gegen die Frage (nur mit mehreren Handys, devices: ['multi'])
  "minigame",
  // Minispiele (Feld game: reaction | bomb | explain | charade | blitz | lies)
  "custom"
  // eingeschleuste / eigene Karte
];
var MINIGAME_GAMES = ["reaction", "bomb", "explain", "charade", "blitz", "lies"];
var CARD_DEFAULTS = {
  sub: "",
  options: null,
  answer: null,
  explain: "",
  minPlayers: PLAYERS.min,
  maxPlayers: PLAYERS.max,
  difficulty: 3,
  humor: "normal",
  // normal | dark
  age: "18",
  // 18 | adult (nur bei aktivierten Inhalten für Erwachsene)
  modes: null,
  // null = alle Modi, die die Kategorie nutzen
  devices: ["single"],
  sips: 1,
  timer: 0,
  weight: 1,
  exclude: [],
  // IDs von Sonderregeln, mit denen die Karte nicht erscheinen darf
  phase2: null,
  enabled: true
};
var PLACEHOLDER_RE = /\{(spieler[1-9]|zufallsspieler|team1|team2|gegner)\}/g;
var ANY_PLACEHOLDER_RE = /\{([a-zA-Z0-9_]+)\}/g;
var ALLOWED_PLACEHOLDERS = /* @__PURE__ */ new Set(["spieler1", "spieler2", "spieler3", "spieler4", "zufallsspieler", "team1", "team2", "gegner"]);
function requiredPlayers(card) {
  let n = 0;
  const texts = [card.text, card.moleText, card.phase2?.text].filter(Boolean);
  for (const t of texts) {
    for (const m of t.matchAll(PLACEHOLDER_RE)) {
      const k = m[1];
      if (k.startsWith("spieler")) n = Math.max(n, Number(k.slice(7)));
    }
  }
  const typeNeeds = { peace: 2, duel: 2, bid: 2, smallprint: 1, couple: 2, task: 1, give: 1, quiz: 1, draw: 1 };
  return Math.max(n, typeNeeds[card.type] || 0);
}
function normalizeCard(raw, fileDefaults = {}) {
  const c = { ...CARD_DEFAULTS, ...fileDefaults, ...raw };
  c.id = String(c.id ?? "").trim();
  c.text = typeof c.text === "string" ? c.text.trim() : "";
  c.needs = requiredPlayers(c);
  if (c.type === "quiz" && !c.sub) c.sub = Array.isArray(c.options) ? c.options.length === 2 && c.options.join("|") === "Richtig|Falsch" ? "tf" : "mc" : "free";
  return c;
}
function normalizeFile(file) {
  const defaults = file?.defaults || {};
  return (file?.cards || []).map((c) => normalizeCard(c, defaults));
}
function validateCards(cards, { ruleIds = null } = {}) {
  const errors = [];
  const warnings = [];
  const seen = /* @__PURE__ */ new Map();
  const seenText = /* @__PURE__ */ new Map();
  for (const c of cards) {
    const where = `Karte ${c.id || "(ohne ID)"}`;
    const err = (m) => errors.push(`${where}: ${m}`);
    if (!c.id) err("ID fehlt.");
    if (seen.has(c.id)) err("doppelte ID.");
    seen.set(c.id, true);
    if (!CATEGORIES[c.cat]) err(`unbekannte Kategorie \u201E${c.cat}\u201C.`);
    if (!CARD_TYPES.includes(c.type)) err(`unbekannter Kartentyp \u201E${c.type}\u201C.`);
    if (!c.text) err("Text fehlt.");
    if (/<\s*\/?\s*(script|iframe|img|style|a)\b|javascript:/i.test(c.text)) err("Text enth\xE4lt unzul\xE4ssige Inhalte.");
    for (const m of (c.text || "").matchAll(ANY_PLACEHOLDER_RE)) {
      if (!ALLOWED_PLACEHOLDERS.has(m[1])) err(`unbekannter Platzhalter {${m[1]}}.`);
    }
    if (!(c.minPlayers >= PLAYERS.min && c.maxPlayers <= PLAYERS.max && c.minPlayers <= c.maxPlayers)) err("ung\xFCltige Spieleranzahl.");
    if (c.needs > c.maxPlayers) err(`ben\xF6tigt ${c.needs} Spieler, erlaubt aber nur ${c.maxPlayers}.`);
    if (c.needs > 0 && c.minPlayers < c.needs) c.minPlayers = c.needs;
    if (!(Number.isFinite(c.sips) && c.sips >= 0 && c.sips <= 10)) err("ung\xFCltige Schluckzahl.");
    if (!(c.weight >= 0)) err("ung\xFCltige Gewichtung.");
    if (!(c.difficulty >= 1 && c.difficulty <= 5)) err("Schwierigkeit muss zwischen 1 und 5 liegen.");
    if (c.type === "quiz") {
      if (c.sub === "mc" || c.sub === "tf") {
        if (!Array.isArray(c.options) || c.options.length < 2) err("Quiz braucht mindestens zwei Antwortm\xF6glichkeiten.");
        else if (!(Number.isInteger(c.answer) && c.answer >= 0 && c.answer < c.options.length)) err("richtige Antwort ung\xFCltig.");
        else if (new Set(c.options).size !== c.options.length) err("doppelte Antwortm\xF6glichkeit.");
      } else if (c.sub === "free") {
        if (!c.answer && c.answer !== 0) err("L\xF6sung fehlt.");
      } else if (c.sub === "estimate") {
        if (!Number.isFinite(c.answer)) err("Sch\xE4tzfrage braucht eine Zahl als L\xF6sung.");
      } else err(`unbekanntes Quizformat \u201E${c.sub}\u201C.`);
    }
    if (c.type === "couple" && (!Array.isArray(c.options) || c.options.length < 2)) err("braucht Antwortm\xF6glichkeiten.");
    if (c.type === "rule") {
      if (!c.name) err("Sonderregel braucht einen Namen.");
      if (c.conflicts && !Array.isArray(c.conflicts)) err("conflicts muss eine Liste sein.");
    }
    if (c.type === "minigame") {
      if (!MINIGAME_GAMES.includes(c.game)) err(`unbekanntes Minispiel \u201E${c.game}\u201C.`);
      if ((c.game === "explain" || c.game === "charade") && !(Array.isArray(c.terms) && c.terms.length >= 3)) err("Erkl\xE4ren/Pantomime braucht mindestens 3 Begriffe.");
      if (c.game === "explain" && c.terms?.some((t) => !t?.term || !Array.isArray(t.taboo) || !t.taboo.length)) err("Jeder Erkl\xE4r-Begriff braucht verbotene W\xF6rter.");
      if (c.game === "reaction" && c.needs !== 2) err("Reaktionsduell braucht {spieler1} und {spieler2}.");
    }
    if (c.type === "mole" && !c.moleText) err("Maulwurf-Frage fehlt.");
    if (c.type === "mole" && c.minPlayers < 4) err("Maulwurf braucht mindestens 4 Spieler.");
    if (c.type === "vote" && c.minPlayers < 3) warnings.push(`${where}: Abstimmung mit weniger als 3 Spielern.`);
    if (ruleIds && c.exclude?.some((r) => !ruleIds.has(r))) err("verweist auf unbekannte Sonderregel.");
    const norm = [c.text, c.term, c.moleText, c.sub, c.game, JSON.stringify(c.terms || ""), JSON.stringify(c.tasks || ""), JSON.stringify(c.options || "")].join("|").toLowerCase().replace(/[^a-zäöüß0-9|]/g, "");
    if (norm && seenText.has(norm)) warnings.push(`${where}: gleicher Text wie ${seenText.get(norm)}.`);
    else seenText.set(norm, c.id);
  }
  return { errors, warnings };
}
function fillPlaceholders(text, ctx2) {
  return String(text || "").replace(PLACEHOLDER_RE, (_, key) => {
    if (key.startsWith("spieler")) return ctx2.players?.[Number(key.slice(7)) - 1]?.name ?? "jemand";
    if (key === "zufallsspieler") return ctx2.random?.name ?? "jemand";
    if (key === "team1") return ctx2.teams?.[0]?.name ?? "Team 1";
    if (key === "team2") return ctx2.teams?.[1]?.name ?? "Team 2";
    if (key === "gegner") return ctx2.players?.[1]?.name ?? "dein Gegen\xFCber";
    return "";
  });
}

// js/core/rules.js
init_config();
function buildConflictMap(ruleCards) {
  const map = {};
  for (const r of ruleCards) map[r.id] = new Set(r.conflicts || []);
  for (const r of ruleCards) for (const c of r.conflicts || []) (map[c] || (map[c] = /* @__PURE__ */ new Set())).add(r.id);
  return (id) => [...map[id] || []];
}
function activateRule(active, card, { rng, text, targetPid = null }) {
  if (active.length >= RULES.maxActive) return null;
  if (active.some((r) => r.ruleId === card.id)) return null;
  const rule2 = {
    ruleId: card.id,
    name: card.name,
    text,
    targetPid,
    remaining: card.duration || rng.int(RULES.minDuration, RULES.maxDuration)
  };
  active.push(rule2);
  return rule2;
}
function tickRules(active) {
  const expired = [];
  for (const r of active) r.remaining--;
  for (let i = active.length - 1; i >= 0; i--) if (active[i].remaining <= 0) expired.unshift(...active.splice(i, 1));
  return expired;
}

// js/core/content.js
var CONTENT_FILES = [
  "general",
  "knowledge",
  "dumb",
  "personal",
  "votes",
  "betrayal",
  "duels",
  "adult",
  "rules",
  "gamble",
  "couple",
  "team",
  "draw",
  "mole",
  "move",
  "minigames",
  "allquiz"
];
async function loadContent(loader, customCards = []) {
  const files = await Promise.all(CONTENT_FILES.map(async (n) => ({ n, data: await loader(n) })));
  const builtin = files.flatMap(({ data: data2 }) => normalizeFile(data2));
  return buildContent(builtin, customCards);
}
function buildContent(builtin, customCards = []) {
  const custom2 = customCards.map((c) => normalizeCard({ ...c, custom: true }));
  const all = [...builtin, ...custom2];
  const ruleCards = all.filter((c) => c.type === "rule");
  const report = validateCards(all, { ruleIds: new Set(ruleCards.map((r) => r.id)) });
  const badIds = new Set(report.errors.map((e) => e.match(/^Karte ([^:\s]+)/)?.[1]));
  const cards = all.filter((c) => !badIds.has(c.id));
  return {
    cards,
    byId: new Map(cards.map((c) => [c.id, c])),
    conflicts: buildConflictMap(ruleCards),
    report
  };
}
function contentSummary(cards) {
  const byCat = {};
  const byType = {};
  for (const c of cards) {
    byCat[c.cat] = (byCat[c.cat] || 0) + 1;
    byType[c.type] = (byType[c.type] || 0) + 1;
  }
  return { total: cards.length, byCat, byType };
}

// js/modes/defineMode.js
init_config();
init_ledger();

// js/core/awards.js
var AWARDS = [
  { id: "einstein", title: "Einstein", text: "Die meisten richtigen Antworten", value: (s) => s.quizRight, min: 2 },
  { id: "confident", title: "Voll \xFCberzeugt", text: "Die meisten blitzschnellen Fehlantworten", value: (s) => s.confidentWrong, min: 2 },
  { id: "casino", title: "Casino-Legende", text: "Die meisten Schl\xFCcke im Gl\xFCcksspiel gespart", value: (s) => s.gambleSaved - s.gambleExtra, min: 1 },
  { id: "unlucky", title: "Pechvogel", text: "Die meisten Extra-Schl\xFCcke durch Zufall", value: (s) => s.gambleExtra, min: 2 },
  { id: "picasso", title: "Picasso", text: "Die meisten erratenen Zeichnungen", value: (s) => s.drawSuccess, min: 1 },
  { id: "agent", title: "Doppelagent", text: "Erfolgreichste Sabotage", value: (s) => s.sabotageSuccess, min: 1 },
  { id: "explorer", title: "Internet Explorer", text: "L\xE4ngste durchschnittliche Antwortzeit", value: (s) => s.quizMs.length >= 2 ? s.avgMs : null, min: 1, needsComparison: true, format: (v) => `${(v / 1e3).toFixed(1)} s` },
  { id: "wish", title: "Wikipedia auf Wish", text: "Die meisten Fehler bei einfachen Fragen", value: (s) => s.easyWrong, min: 2 },
  { id: "traitor", title: "Verr\xE4ter des Abends", text: "Am h\xE4ufigsten Verrat gew\xE4hlt", value: (s) => s.betrayals, min: 2 },
  { id: "victim", title: "Lieblingsopfer", text: "Am h\xE4ufigsten von anderen ausgew\xE4hlt", value: (s) => s.chosenByOthers + s.votesWon, min: 2 },
  { id: "duelist", title: "Duellk\xF6nig", text: "Die meisten gewonnenen Duelle", value: (s) => s.duelsWon, min: 2 },
  { id: "rulebreaker", title: "Regelbrecher", text: "Die meisten Regelverst\xF6\xDFe", value: (s) => s.violations, min: 2 },
  { id: "generous", title: "Spendierhosen", text: "Die meisten verteilten Schl\xFCcke", value: (s) => s.given, min: 3 }
];
function computeAwards(players, stats) {
  const out = [];
  for (const a of AWARDS) {
    const vals = players.map((p) => ({ pid: p.id, value: a.value(stats[p.id]) })).filter((v) => v.value !== null && Number.isFinite(v.value) && v.value >= a.min).sort((x, y) => y.value - x.value);
    if (!vals.length) continue;
    if (a.needsComparison && vals.length < 2) continue;
    if (vals.length > 1 && vals[0].value === vals[1].value) continue;
    out.push({ award: a, pid: vals[0].pid, value: vals[0].value });
  }
  let best = null;
  for (const p of players) {
    for (const [other, n] of Object.entries(stats[p.id].opponents)) {
      if (p.id < other && n >= 3) {
        const total = n + (stats[other]?.opponents[p.id] || 0);
        if (!best || total > best.total) best = { a: p.id, b: other, total };
      }
    }
  }
  if (best) out.push({ award: { id: "rivals", title: "Erzfeinde", text: `${best.total} gemeinsame Duelle und Auswahlen` }, pid: best.a, pid2: best.b, value: best.total });
  return out;
}

// js/modes/defineMode.js
function defineMode(def) {
  const errs = [];
  for (const k of ["id", "name", "description", "icon", "color"]) if (!def[k]) errs.push(`${k} fehlt`);
  if (!def.weights || !Object.keys(def.weights).length) errs.push("weights fehlt");
  for (const c of Object.keys(def.weights || {})) if (!CATEGORIES[c]) errs.push(`unbekannte Kategorie ${c}`);
  if (errs.length) throw new Error(`Spielmodus ${def.id || "?"}: ${errs.join(", ")}`);
  return Object.freeze({
    minPlayers: PLAYERS.min,
    maxPlayers: PLAYERS.max,
    devices: ["single"],
    teams: "none",
    settings: [],
    rules: [],
    wheel: false,
    enabled: true,
    evaluate: defaultEvaluate,
    ...def
  });
}
function defaultEvaluate(game, stats) {
  const rows = ranking(game.players, stats);
  const teams = game.hasTeams() ? teamScores(game.players, game.teams, stats).sort((a, b) => a.average - b.average) : null;
  const tied = rows.filter((r) => r.place === 1);
  return {
    ranking: rows,
    teams,
    awards: computeAwards(game.players, stats),
    winnerText: tied.length > 1 ? `Gleichstand: ${tied.map((r) => r.player.name).join(" & ")}` : `${rows[0]?.player.name} kommt am glimpflichsten davon`,
    tie: tied.length > 1 ? tied.map((r) => r.player.id) : null
  };
}

// js/modes/vorgluehen.js
var vorgluehen_default = defineMode({
  id: "vorgluehen",
  name: "Vorgl\xFChen",
  description: "Der Klassiker: schnelle Karten, Fragen, Abstimmungen und kleine Gemeinheiten.",
  icon: "beer",
  color: "var(--c-accent)",
  rules: ["Karte vorlesen, machen, weiter.", "Wer sich angesprochen f\xFChlt, trinkt.", "Jede Karte darf \xFCbersprungen werden."],
  // Standardgewichtung laut Konzept (Prozent)
  weights: { general: 25, betrayal: 12, personal: 4, adult: 4, knowledge: 7, dumb: 8, vote: 10, rule: 10, gamble: 10, duel: 5, draw: 3, move: 2, minigame: 8, allquiz: 5 },
  wheel: true
});

// js/modes/keineEhre.js
var keineEhre_default = defineMode({
  id: "keineEhre",
  name: "Keine Ehre",
  description: "Bluffen, verraten, ausspielen. Freundschaften auf Probe.",
  icon: "mask",
  color: "var(--c-orange)",
  minPlayers: 3,
  rules: ["Frieden oder Verrat, \xDCberbucht, Kleingedrucktes und Bietduelle.", "Geheime Entscheidungen: Handy verdeckt weitergeben."],
  weights: { betrayal: 52, duel: 18, vote: 14, gamble: 5, general: 5, minigame: 6 },
  wheel: true
});

// js/modes/resthirn.js
init_ledger();
var resthirn_default = defineMode({
  id: "resthirn",
  name: "Resthirn",
  description: "Quiz unter Zeitdruck. Selbst einfachste Fragen werden pl\xF6tzlich schwer.",
  icon: "brain",
  color: "var(--c-blue)",
  rules: ["Jeder bekommt gleich viele Fragen.", "Falsch = 1 Schluck, besonders schwere Fragen 2.", "Wenigste Schl\xFCcke gewinnt."],
  weights: { knowledge: 52, dumb: 40, minigame: 8, allquiz: 20 },
  bindPlayers(card, game) {
    if (card.type !== "quiz") return null;
    const asked = game.s.quizAsked;
    const min = Math.min(...game.players.map((p2) => asked[p2.id] || 0));
    const cands = game.players.filter((p2) => (asked[p2.id] || 0) === min);
    const p = game.rng.pick(cands);
    asked[p.id] = (asked[p.id] || 0) + 1;
    return [p];
  },
  forcedCategories() {
    return ["knowledge", "dumb", "minigame", "allquiz"];
  },
  isOver(game) {
    const per = game.s.settings.quizQuestionsPerPlayer || 5;
    const done = game.players.every((p) => (game.s.quizAsked[p.id] || 0) >= per);
    return done || game.s.settings.duration !== "cards" && game.s.settings.duration !== "unlimited" && game.defaultOver() && allEqual(game);
  },
  evaluate(game, stats) {
    const rows = ranking(game.players, stats);
    const tied = rows.filter((r) => r.place === 1);
    return {
      ranking: rows,
      teams: null,
      awards: computeAwards(game.players, stats),
      winnerText: tied.length > 1 ? `Gleichstand: ${tied.map((r) => r.player.name).join(" & ")}` : `${rows[0].player.name} hat das meiste Resthirn`,
      tie: tied.length > 1 ? tied.map((r) => r.player.id) : null,
      tiebreak: tied.length > 1 ? "estimate" : null
    };
  }
});
function allEqual(game) {
  const n = game.players.map((p) => game.s.quizAsked[p.id] || 0);
  return Math.max(...n) === Math.min(...n);
}

// js/modes/casino.js
var casino_default = defineMode({
  id: "casino",
  name: "Casino",
  description: "Gl\xFCcksrad, H\xF6her oder Tiefer, Deckel-Roulette. Nur mit Schl\xFCcken, nie mit Geld.",
  icon: "dice",
  color: "var(--c-gold)",
  rules: ["Es wird ausschlie\xDFlich um Schl\xFCcke gespielt.", "Bei 2-Schluck-Strafen darf einmal pro Abschnitt das Gl\xFCcksrad gedreht werden."],
  weights: { gamble: 80, general: 10, duel: 10 },
  wheel: true
});

// js/modes/kuenstler.js
var kuenstler_default = defineMode({
  id: "kuenstler",
  name: "Besoffene K\xFCnstler",
  description: "Zeichnen, raten, lachen. Talent wird \xFCberbewertet.",
  icon: "brush",
  color: "var(--c-teal)",
  minPlayers: 3,
  rules: ["Zeichner sieht den Begriff geheim.", "Erraten: Ratender verteilt 1 Schluck. Nicht erraten: Zeichner trinkt 1."],
  weights: { draw: 78, minigame: 22 }
});

// js/modes/mitternacht.js
var mitternacht_default = defineMode({
  id: "mitternacht",
  name: "Nach Mitternacht",
  description: "Frecher, pers\xF6nlicher, doppeldeutiger. Nur f\xFCr Erwachsene mit aktivierten Inhalten.",
  icon: "moon",
  color: "var(--c-pink)",
  settings: ["adult"],
  rules: ["Pers\xF6nliche Fragen d\xFCrfen ohne Konsequenz \xFCbersprungen werden.", "Kein erzwungener K\xF6rperkontakt, nichts Gef\xE4hrliches, niemanden kontaktieren."],
  weights: { adult: 62, personal: 19, vote: 9, betrayal: 5, minigame: 5 },
  wheel: true
});

// js/modes/lokalderby.js
init_ledger();
var lokalderby_default = defineMode({
  id: "lokalderby",
  name: "Lokalderby",
  description: "Team gegen Team. Quiz, Zeichnen, Bluffen, Sch\xE4tzen.",
  icon: "swords",
  color: "var(--c-red)",
  color2: "var(--c-blue)",
  minPlayers: 4,
  teams: "required",
  rules: ["Teams sind abwechselnd dran, Sprecher wechselt jede Runde.", "Teamstrafen trinkt jedes Mitglied.", "Gewertet wird der Durchschnitt pro Spieler."],
  weights: { team: 50, knowledge: 18, draw: 17, minigame: 15, allquiz: 6 },
  bindPlayers(card, game) {
    const team2 = game.teams[game.s.teamTurn % 2];
    game.s.teamTurn++;
    const members = game.players.filter((p) => p.teamId === team2.id);
    const t = game.s.teamTurns[team2.id] = (game.s.teamTurns[team2.id] || 0) + 1;
    const speaker = members[(t - 1) % members.length];
    const other = game.teams.find((x) => x.id !== team2.id);
    const opp = game.players.filter((p) => p.teamId === other.id);
    const oppSpeaker = opp[(t - 1) % opp.length];
    return [speaker, oppSpeaker].slice(0, Math.max(card.needs, 1));
  },
  isOver(game, now) {
    const base = game.defaultOver(now);
    if (!base) return false;
    return game.s.teamTurn % 2 === 0;
  },
  evaluate(game, stats) {
    const teams = teamScores(game.players, game.teams, stats).sort((a, b) => a.average - b.average);
    const tie = teams.length === 2 && teams[0].average === teams[1].average;
    return {
      ranking: ranking(game.players, stats),
      teams,
      awards: computeAwards(game.players, stats),
      winnerText: tie ? "Unentschieden im Derby!" : `${teams[0].team.name} gewinnt das Derby`,
      tie: tie ? teams.map((t) => t.team.id) : null
    };
  }
});

// js/modes/untervier.js
var untervier_default = defineMode({
  id: "untervier",
  name: "Unter vier Augen",
  description: "Nur f\xFCr zwei. Wie gut kennt ihr euch wirklich?",
  icon: "heart",
  color: "var(--c-violet)",
  minPlayers: 2,
  maxPlayers: 2,
  rules: ["Alle Karten funktionieren zu zweit.", "Einer entscheidet geheim, der andere tippt."],
  weights: { couple: 52, personal: 11, knowledge: 9, dumb: 8, gamble: 8, adult: 6, minigame: 6, allquiz: 5 },
  wheel: true
});

// js/modes/regelchaos.js
var regelchaos_default = defineMode({
  id: "regelchaos",
  name: "Regelchaos",
  description: "Sonderregeln stapeln sich, w\xE4hrend das Spiel weiterl\xE4uft.",
  icon: "bolt",
  color: "var(--c-orangered)",
  rules: ["Maximal zwei Sonderregeln gleichzeitig.", "Versto\xDF melden: Regel oben antippen und Spieler w\xE4hlen."],
  weights: { rule: 34, general: 32, vote: 11, dumb: 9, duel: 8, minigame: 6, allquiz: 4 },
  wheel: true
});

// js/modes/abriss.js
init_config();
var weights = Object.fromEntries(Object.keys(CATEGORIES).filter((c) => c !== "couple").map((c) => [c, 1]));
weights.general = 2;
weights.betrayal = 1.5;
var abriss_default = defineMode({
  id: "abriss",
  name: "Abriss",
  description: "Alle Mechaniken, hohe Abwechslung, st\xE4ndig \xDCberraschungen.",
  icon: "flame",
  color: "var(--c-multi)",
  minPlayers: 3,
  teams: "optional",
  rules: ["Jede Kartenart kann kommen.", "Kategorien in den Einstellungen abschaltbar."],
  weights,
  wheel: true
});

// js/modes/custom.js
init_config();
function makeCustomMode(def) {
  const weights2 = {};
  for (const [cat, lvl] of Object.entries(def.weights || {})) {
    if (!CATEGORIES[cat]) continue;
    const f = FREQUENCY_LEVELS.find((x) => x.id === lvl)?.factor ?? 0;
    if (f > 0) weights2[cat] = f;
  }
  if (!Object.keys(weights2).length) weights2.general = 1;
  return defineMode({
    id: `custom:${def.id}`,
    name: def.name || "Eigene Mischung",
    description: def.description || "Selbst zusammengestellte Mischung.",
    icon: def.icon || "shuffle",
    color: def.color || "var(--c-teal)",
    teams: def.teams ? "optional" : "none",
    weights: weights2,
    wheel: def.wheel !== false,
    custom: true,
    onlyCustomCards: !!def.onlyCustomCards
  });
}
var DEFAULT_CUSTOM = {
  id: "mix",
  name: "Eigene Mischung",
  icon: "shuffle",
  color: "#35E0C1",
  weights: { general: "normal", knowledge: "normal", dumb: "normal", vote: "normal", betrayal: "normal", gamble: "normal", rule: "rare" }
};

// js/modes/index.js
var BUILTIN = [vorgluehen_default, keineEhre_default, resthirn_default, casino_default, kuenstler_default, mitternacht_default, lokalderby_default, untervier_default, regelchaos_default, abriss_default];
var DISABLED = /* @__PURE__ */ new Set([]);
function createModeRegistry(customDefs = []) {
  const map = /* @__PURE__ */ new Map();
  const add = (m) => {
    if (map.has(m.id)) throw new Error(`Doppelt registrierter Spielmodus: ${m.id}`);
    map.set(m.id, m);
  };
  BUILTIN.filter((m) => !DISABLED.has(m.id)).forEach(add);
  const defs = customDefs.length ? customDefs : [DEFAULT_CUSTOM];
  for (const d of defs) {
    try {
      add(makeCustomMode(d));
    } catch (e) {
      console.warn("Eigener Modus \xFCbersprungen:", e.message);
    }
  }
  return map;
}
function modeAvailability(mode, { playerCount, settings, teamsValid }) {
  if (playerCount < mode.minPlayers) return { ok: false, reason: `Ab ${mode.minPlayers} Spielern` };
  if (playerCount > mode.maxPlayers) return { ok: false, reason: mode.maxPlayers === 2 ? "Nur f\xFCr genau 2 Spieler" : `H\xF6chstens ${mode.maxPlayers} Spieler` };
  if (mode.settings.includes("adult") && !settings.adult) return { ok: false, reason: "Inhalte f\xFCr Erwachsene aktivieren", fixable: "adult" };
  if (mode.teams === "required" && !teamsValid) return { ok: false, reason: "Zwei Teams mit je mind. 2 Spielern n\xF6tig", fixable: "teams" };
  return { ok: true };
}

// js/mechanics/basic.js
init_dom();
init_kit();
init_feedback();
var drink = {
  view(ctx2) {
    var _a;
    const { inst, game } = ctx2;
    const n = inst.card.sips || 1;
    (_a = inst.data).who || (_a.who = []);
    ctx2.body.append(consequence(inst.card.consequence || (inst.card.give ? `Wer sich angesprochen f\xFChlt, verteilt ${sipsText(n)}.` : `Wer sich angesprochen f\xFChlt, trinkt ${sipsText(n)}.`)));
    if (game.s.settings.showCounter) {
      ctx2.body.append(h("p", { class: "muted small center" }, inst.card.give ? "Wer darf verteilen? (zum Mitz\xE4hlen antippen)" : "Wer trinkt? Antippen zum Mitz\xE4hlen"), playerGrid(game.players, (ids) => inst.data.who = ids, { multi: true, selected: inst.data.who }));
    }
    ctx2.actions.append(btn("Weiter", () => {
      const who = inst.data.who;
      if (who.length) {
        game.commit(inst, "drink", inst.card.give ? { sips: [], events: [], label: `${who.length} verteilen` } : { sips: who.map((pid) => ({ pid, n })), label: `${who.length}\xD7 ${n}` });
      }
      ctx2.done();
    }, { kind: "primary", iconName: "check" }));
  }
};
var task = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const p = game.player(inst.players[0]);
    const n = inst.card.sips ?? 1;
    if (!n) {
      ctx2.actions.append(btn("Erledigt", () => ctx2.done(), { kind: "primary", iconName: "check" }));
      return;
    }
    if (inst.card.auto) {
      ctx2.body.append(consequence(`${p.name} trinkt ${sipsText(n)}.`));
      ctx2.actions.append(btn("Weiter", async () => {
        await penalty(ctx2, p.id, n, { step: "task", label: `${p.name}: ${n}` });
        ctx2.done();
      }, { kind: "primary", iconName: "check" }));
      return;
    }
    ctx2.body.append(consequence(inst.card.personal ? `Antworten oder ${sipsText(n)} trinken. \xDCberspringen geht immer, ohne Folgen.` : `Sonst trinkt ${p.name} ${sipsText(n)}.`));
    if (inst.card.personal) ctx2.actions.append(btn("\xDCberspringen", () => ctx2.done(), { kind: "ghost", iconName: "skip" }));
    ctx2.actions.append(
      btn("Verweigert", async () => {
        await penalty(ctx2, p.id, n, { step: "task", label: `${p.name}: ${n}` });
        ctx2.done();
      }, { kind: "secondary" }),
      btn("Erledigt", () => ctx2.done(), { kind: "primary", iconName: "check" })
    );
  }
};
var give = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const giver = game.player(inst.players[0]);
    const n = inst.card.sips || 1;
    ctx2.body.append(
      consequence(`${giver.name} verteilt ${sipsText(n)}. An wen?`),
      playerGrid(game.players.filter((p) => p.id !== giver.id), async (pid) => {
        game.commit(inst, "give", { sips: [{ pid, n, from: giver.id }], events: [{ t: "chosen", pid, by: giver.id }], label: `${giver.name} \u2192 ${game.player(pid).name}` });
        ctx2.done();
      })
    );
    ctx2.actions.append(btn("Ohne Z\xE4hlen weiter", () => ctx2.done(), { kind: "ghost" }));
  }
};
var duel = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const [a, b] = inst.players.map((id) => game.player(id));
    const n = inst.card.sips || 1;
    ctx2.body.append(h("div", { class: "versus" }, playerTag(a), h("b", {}, "vs"), playerTag(b)), consequence(`Wer verliert, trinkt ${sipsText(n)}. Wer hat verloren?`));
    const lose = (loser, winner) => async () => {
      await penalty(ctx2, loser.id, n, { step: "duel", events: [{ t: "duel", winner: winner.id, loser: loser.id }], label: `Duell: ${loser.name} verliert` });
      ctx2.done();
    };
    ctx2.actions.append(btn(a.name, lose(a, b), { kind: "secondary" }), btn(b.name, lose(b, a), { kind: "secondary" }));
  }
};
var custom = {
  view(ctx2) {
    const { inst } = ctx2;
    if (inst.injected) ctx2.body.prepend(h("p", { class: "badge" }, "Anonym eingeschleust"));
    if (inst.card?.sips && inst.players?.length) return task.view(ctx2);
    if (inst.card?.sips) return drink.view(ctx2);
    ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};
var rule = {
  view(ctx2) {
    const { inst, game } = ctx2;
    if (!inst.data.activated) {
      const r = game.activateRule(inst);
      inst.data.activated = true;
      inst.data.duration = r?.remaining || 0;
      ctx2.save();
    }
    ctx2.body.prepend(h("p", { class: "badge rule" }, "Neue Sonderregel"), h("h3", { class: "rule-name" }, inst.card.name));
    ctx2.body.append(consequence(`Gilt f\xFCr die n\xE4chsten ${inst.data.duration} Karten. Versto\xDF = 1 Schluck (oben bei der Regel melden).`));
    ctx2.actions.append(btn("Verstanden", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};
var ruleEnd = {
  view(ctx2) {
    ctx2.body.append(h("p", { class: "badge" }, "Regel aufgehoben"), h("h3", { class: "rule-name" }, ctx2.inst.rule.name), h("p", { class: "card-text" }, "Ab sofort gilt diese Regel nicht mehr."));
    sound("good");
    ctx2.actions.append(btn("Endlich", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};
var opentab = {
  view(ctx2) {
    const { inst, game } = ctx2;
    if (!inst.data.started) {
      game.openTab(inst, inst.card.condition || inst.text);
      inst.data.started = true;
      ctx2.save();
    }
    const holder = game.player(game.s.openTab?.holder);
    ctx2.body.prepend(h("p", { class: "badge" }, "Offene Rechnung"));
    ctx2.body.append(consequence(`Der Bierdeckel liegt bei ${holder?.name ?? "?"}. Bedingung f\xFCr den Wechsel: ${inst.card.condition}. Irgendwann kommt die Abrechnung: 2 Schl\xFCcke f\xFCr den Besitzer. Vorlesen von Karten z\xE4hlt nicht.`));
    ctx2.actions.append(btn("Los geht\u2019s", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};
var tabSettle = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const holder = game.player(inst.tab.holder);
    ctx2.body.append(h("p", { class: "badge" }, "Kassenabrechnung"), h("h2", { class: "card-text big" }, `${holder?.name ?? "Niemand"} hat den Bierdeckel!`), consequence("2 Schl\xFCcke auf die Rechnung."));
    ctx2.actions.append(btn("Bezahlt", async () => {
      if (holder) await penalty(ctx2, holder.id, 2, { step: "tab", label: `Rechnung: ${holder.name}` });
      ctx2.done();
    }, { kind: "primary", iconName: "check" }));
  }
};

// js/mechanics/vote.js
init_dom();
init_kit();
init_feedback();
init_host();
init_config();
var launched = /* @__PURE__ */ new Map();
function tallyVotes(votes) {
  const counts = {};
  for (const c of Object.values(votes)) counts[c] = (counts[c] || 0) + 1;
  const max = Math.max(0, ...Object.values(counts));
  const top = Object.keys(counts).filter((k) => counts[k] === max);
  return { counts, max, top };
}
function guessVoter(votes, chosenId, guessedVoterId) {
  return votes[guessedVoterId] === chosenId;
}
var vote = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const n = inst.card.sips || 1;
    const pointingBanned = game.s.rules.some((r) => r.ruleId === "r-fingerverbot");
    const multi = host.playersWithDevice().length >= ALLQUIZ.minDevicePlayers;
    if (!d.mode && multi) {
      d.mode = "secret";
      d.votes = {};
      d.multi = true;
      ctx2.save();
    }
    if (!d.mode) {
      ctx2.body.append(consequence(`Wer die meisten Stimmen bekommt, trinkt ${sipsText(n)}.`));
      if (!pointingBanned) ctx2.actions.append(btn("Auf drei zeigen", () => {
        d.mode = "open";
        ctx2.render();
      }, { kind: "secondary", iconName: "hand" }));
      else ctx2.body.append(h("p", { class: "muted small center" }, "Fingerverbot aktiv: Es wird geheim abgestimmt."));
      ctx2.actions.append(btn("Geheim abstimmen", () => {
        d.mode = "secret";
        d.votes = {};
        ctx2.render();
      }, { kind: "primary", iconName: "lock" }));
      return;
    }
    if (d.mode === "open") {
      ctx2.body.append(h("p", { class: "center" }, "3, 2, 1, zeigen! Wer hat die meisten Stimmen? (bei Gleichstand mehrere antippen)"));
      d.picked || (d.picked = []);
      ctx2.body.append(playerGrid(game.players, (ids) => d.picked = ids, { multi: true, selected: d.picked }));
      ctx2.actions.append(btn("Auswerten", () => {
        if (!d.picked.length) return;
        game.commit(inst, "vote", { sips: d.picked.map((pid) => ({ pid, n })), events: d.picked.map((pid) => ({ t: "vote", pid })), label: `Abstimmung: ${d.picked.map((id) => game.player(id).name).join(", ")}` });
        ctx2.done();
      }, { kind: "primary", iconName: "check" }));
      return;
    }
    const remaining = game.players.filter((p) => !(p.id in d.votes));
    if (remaining.length) {
      ctx2.body.append(h("p", { class: "center" }, `${Object.keys(d.votes).length} von ${game.players.length} Stimmen abgegeben.`));
      ctx2.body.append(h("div", { class: "aq-status" }, game.players.map((p) => h("span", { class: `chip aq-chip ${p.id in d.votes ? "on" : ""}` }, avatar(p, "sm"), p.name, h("b", {}, p.id in d.votes ? "\u2713" : "\u2026")))));
      const ballot = (voter) => (box, close) => {
        box.append(h("p", { class: "card-text" }, inst.text), playerGrid(game.players.filter((p) => p.id !== voter.id), (pid) => close(pid)));
      };
      const cast = (voter, pid) => {
        if (!pid || voter.id in d.votes) return;
        d.votes[voter.id] = pid;
        ctx2.save();
        ctx2.render();
      };
      let set = launched.get(inst.uid);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        launched.set(inst.uid, set);
      }
      for (const p of remaining) {
        if (set.has(p.id) || !host.deviceForPlayer(p.id)) continue;
        set.add(p.id);
        secret(p, inst.text, ballot(p), { quiet: true }).then((pid) => {
          set.delete(p.id);
          cast(p, pid);
        });
      }
      const local = remaining.filter((p) => !set.has(p.id));
      if (!local.length) return;
      const next = local[0];
      ctx2.actions.append(btn(`Stimme von ${next.name}`, () => {
        secret(next, inst.text, ballot(next), { local: true }).then((pid) => cast(next, pid));
      }, { kind: "primary", iconName: "lock" }));
      return;
    }
    launched.delete(inst.uid);
    const { counts, top } = tallyVotes(d.votes);
    if (!d.booked) {
      game.commit(inst, "vote", { sips: top.map((pid) => ({ pid, n })), events: top.map((pid) => ({ t: "vote", pid })), label: `Abstimmung: ${top.map((id) => game.player(id).name).join(", ")}` });
      d.booked = true;
      sound("reveal");
      ctx2.save();
    }
    const rows = game.players.filter((p) => counts[p.id]).sort((a, b) => counts[b.id] - counts[a.id]);
    ctx2.body.append(h("div", { class: "tally" }, rows.map((p) => h("div", { class: `tally-row ${top.includes(p.id) ? "top" : ""}` }, avatar(p, "sm"), h("span", {}, p.name), h("div", { class: "tally-bar" }, h("i", { style: { width: `${counts[p.id] / game.players.length * 100}%`, background: p.color } })), h("b", {}, String(counts[p.id]))))));
    ctx2.body.append(consequence(`${top.map((id) => game.player(id).name).join(" & ")} ${top.length > 1 ? "trinken" : "trinkt"} ${sipsText(n)}.`));
    if (top.length === 1 && !d.guessed && game.players.length >= 3) {
      const chosen = game.player(top[0]);
      ctx2.actions.append(btn(`${chosen.name} r\xE4t einen W\xE4hler`, async () => {
        const { pickPlayer: pickPlayer2 } = await Promise.resolve().then(() => (init_kit(), kit_exports));
        const g = await pickPlayer2(game.players.filter((p) => p.id !== chosen.id), `${chosen.name}: Wer hat dich gew\xE4hlt?`);
        if (!g) return;
        d.guessed = g;
        const hit = guessVoter(d.votes, chosen.id, g);
        d.guessHit = hit;
        if (hit) game.commit(inst, "guess", { sips: [{ pid: g, n: 1 }], events: [], label: `${game.player(g).name} enttarnt` });
        else await penalty(ctx2, chosen.id, 1, { step: "guess", label: `${chosen.name} falsch geraten` });
        ctx2.save();
        ctx2.render();
      }, { kind: "secondary", iconName: "eye" }));
    }
    if (d.guessed) ctx2.body.append(h("p", { class: "center reveal-line" }, d.guessHit ? `Treffer! ${game.player(d.guessed).name} hat gew\xE4hlt und trinkt 1.` : `Daneben. ${game.player(top[0]).name} trinkt 1.`));
    ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};

// js/mechanics/quiz.js
init_dom();
init_kit();
init_wheel();
init_feedback();
init_config();
function estimateCorrect(card, value) {
  const v = Number(String(value).replace(",", "."));
  if (!Number.isFinite(v)) return false;
  const tol = card.tolerance ?? 0.1;
  return Math.abs(v - card.answer) <= Math.abs(card.answer) * tol;
}
function wrongSips(card) {
  if (card.sips > 1) return card.sips;
  return card.difficulty >= 5 ? SIPS.wrongAnswerHard : SIPS.wrongAnswer;
}
function timeLimit(card, settings) {
  if (card.timer) return card.timer;
  return settings.timePressure ? settings.quizTimeLimit : 0;
}
var quiz = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const card = inst.card;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    const n = wrongSips(card);
    const isTeam = game.mode.teams === "required" && game.hasTeams();
    const losers = isTeam ? game.players.filter((x) => x.teamId === p.teamId) : [p];
    ctx2.body.prepend(h("p", { class: "badge" }, `${diffLabel(card.difficulty)} \xB7 ${p.name}${isTeam ? " antwortet f\xFCrs Team" : ""}`));
    const finish2 = async (correct, answer) => {
      if (d.result) return;
      stopTimers();
      d.result = { correct, answer, ms: d.shownAt ? Date.now() - d.shownAt : null };
      ctx2.save();
      const events = [{ t: "quiz", pid: p.id, correct, ms: d.result.ms, difficulty: card.difficulty }];
      sound(correct ? "good" : "bad");
      vibrate(correct ? 30 : [80, 50, 80]);
      const extreme = !correct && game.s.settings.extremeWheel && isIdiotQuestion(card) && game.players.length >= 2;
      if (correct) game.commit(inst, "quiz", { events, label: `${p.name}: richtig` });
      else if (extreme) {
        const mates = losers.filter((x) => x.id !== p.id);
        if (mates.length) game.commit(inst, "quiz-team", { sips: mates.map((x) => ({ pid: x.id, n })), label: `${p.name}: falsch (Team)` });
        d.extreme = true;
        await extremeSpin(ctx2, p.id, n, { step: "quiz", events });
      } else if (losers.length === 1) await penalty(ctx2, p.id, n, { step: "quiz", events, label: `${p.name}: falsch` });
      else game.commit(inst, "quiz", { sips: losers.map((x) => ({ pid: x.id, n })), events, label: `${p.name}: falsch (Team)` });
      ctx2.render();
    };
    if (d.result) {
      ctx2.body.append(renderReveal(card, d.result));
      const others = losers.filter((x) => x.id !== p.id);
      ctx2.body.append(consequence(d.result.correct ? "Richtig! Kein Schluck." : d.extreme ? `Falsch: ${p.name} musste ans Extrem-Rad${others.length ? `, ${others.map((x) => x.name).join(", ")} ${others.length > 1 ? "trinken je" : "trinkt"} ${sipsText(n)}` : ""}.` : `Falsch: ${losers.map((x) => x.name).join(", ")} ${losers.length > 1 ? "trinken je" : "trinkt"} ${sipsText(n)}.`));
      ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary", iconName: "check" }));
      return;
    }
    if (!d.started) {
      const ext = game.s.settings.extremeWheel && isIdiotQuestion(card);
      ctx2.body.append(consequence(ext ? `${p.name} ist dran. Idioten-Frage: Falsch = Extrem-Rad!` : `${p.name} ist dran. Falsch = ${sipsText(n)}.`));
      ctx2.actions.append(btn("Frage zeigen", () => {
        d.started = true;
        d.shownAt = Date.now();
        const t = timeLimit(card, game.s.settings);
        if (t && card.sub !== "free") d.deadline = d.shownAt + t * 1e3;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "eye" }));
      ctx2.hideText?.();
      return;
    }
    if (d.deadline) {
      const t = timeLimit(card, game.s.settings);
      ctx2.body.append(countdown(d.deadline, () => finish2(false, null), { total: t }));
    }
    if (card.sub === "mc" || card.sub === "tf") {
      const grid = h("div", { class: `answers ${card.options.length > 2 ? "four" : "two"}` });
      card.options.forEach((o, i) => grid.append(btn(o, () => finish2(i === card.answer, i), { kind: "answer", cls: `a${i}` })));
      ctx2.body.append(grid);
    } else if (card.sub === "estimate") {
      const input = h("input", { type: "text", inputmode: "decimal", class: "input big", placeholder: "Deine Sch\xE4tzung", id: "estimate-input", autocomplete: "off" });
      ctx2.body.append(input, h("p", { class: "muted small center" }, `Richtig, wenn h\xF6chstens ${Math.round((card.tolerance ?? 0.1) * 100)} % daneben.`));
      ctx2.actions.append(btn("Einloggen", () => {
        if (!input.value.trim()) return;
        finish2(estimateCorrect(card, input.value), input.value.trim());
      }, { kind: "primary", iconName: "check" }));
    } else {
      if (!d.revealed) {
        ctx2.body.append(h("p", { class: "muted center" }, `${p.name} antwortet laut.`));
        ctx2.actions.append(btn("Antwort aufdecken", () => {
          d.revealed = true;
          ctx2.save();
          ctx2.render();
        }, { kind: "primary", iconName: "eye" }));
      } else {
        ctx2.body.append(h("div", { class: "solution pop" }, h("small", {}, "L\xF6sung"), h("strong", {}, String(card.answer)), card.explain ? h("p", {}, card.explain) : null));
        ctx2.actions.append(btn("Falsch", () => finish2(false, null), { kind: "danger" }), btn("Richtig", () => finish2(true, null), { kind: "primary", iconName: "check" }));
      }
    }
  }
};
function renderReveal(card, result) {
  let sol = "";
  if (card.sub === "mc" || card.sub === "tf") sol = card.options[card.answer];
  else sol = String(card.answer) + (card.unit ? ` ${card.unit}` : "");
  return h(
    "div",
    { class: `solution pop ${result.correct ? "ok" : "bad"}` },
    h("small", {}, result.answer == null && card.sub !== "free" ? "Zeit abgelaufen! L\xF6sung" : "L\xF6sung"),
    h("strong", {}, sol),
    card.sub === "estimate" && result.answer != null ? h("p", {}, `Gesch\xE4tzt: ${result.answer}`) : null,
    card.explain ? h("p", {}, card.explain) : null
  );
}
function diffLabel(d) {
  return ["", "Idiotensicher", "Einfach", "Normal", "Schwer", "Unn\xF6tig schwer"][d] || "Normal";
}

// js/mechanics/betrayal.js
init_dom();
init_kit();
init_feedback();
init_config();
function resolvePeace(aId, aChoice, bId, bChoice) {
  if (aChoice === "peace" && bChoice === "peace") return { sips: {}, shareGive: 1, text: "Beide friedlich! Ihr d\xFCrft gemeinsam einen Schluck verteilen." };
  if (aChoice === "betray" && bChoice === "betray") return { sips: { [aId]: 1, [bId]: 1 }, shareGive: 0, text: "Doppelter Verrat! Beide trinken einen Schluck." };
  const victim = aChoice === "peace" ? aId : bId;
  return { sips: { [victim]: 2 }, shareGive: 0, victim, text: "Verraten! Die friedliche Person trinkt zwei Schl\xFCcke." };
}
function resolveOverbook(choices) {
  const count = {};
  for (const t of Object.values(choices)) count[t] = (count[t] || 0) + 1;
  const sips = [];
  for (const [sender, target] of Object.entries(choices)) {
    if (sender === target) continue;
    if (count[target] === 1) sips.push({ pid: target, n: 1, from: sender });
    else sips.push({ pid: sender, n: 1, bounced: true });
  }
  return { sips, count };
}
function pickSmallPrint(rng, variants = SMALL_PRINT) {
  return rng.weighted(variants, (v) => v.weight).id;
}
function resolveSmallPrint(variant, aId, bId, x, reversed = false) {
  if (!x) return {};
  switch (variant) {
    case "normal":
      return { [aId]: x };
    case "boomerang":
      return { [bId]: x };
    case "split":
      return { [aId]: Math.ceil(x / 2), [bId]: Math.ceil(x / 2) };
    case "reverse":
      return reversed ? { [bId]: x } : { [aId]: x };
    case "void":
      return {};
    default:
      return { [aId]: x };
  }
}
function bidTime(n, card) {
  return card?.timer || Math.max(BIDDING.minSeconds, n * BIDDING.secondsPerItem);
}
var peace = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    d.choices || (d.choices = {});
    const [a, b] = inst.players.map((id) => game.player(id));
    ctx2.body.append(h("div", { class: "versus" }, playerTag(a), h("b", {}, "vs"), playerTag(b)));
    const open = [a, b].filter((p) => !d.choices[p.id]);
    if (open.length) {
      ctx2.body.append(consequence("Beide entscheiden geheim: Frieden oder Verrat? Beide Frieden: ihr verteilt 1. Einer verr\xE4t: der Friedliche trinkt 2. Beide verraten: beide trinken 1."));
      const p = open[0];
      ctx2.actions.append(btn(`${p.name} entscheidet`, () => secret(p, "Frieden oder Verrat?", (box, close) => {
        const choose = (c) => {
          d.choices[p.id] = c;
          ctx2.save();
          close();
          ctx2.render();
        };
        box.append(h("h2", {}, "Frieden oder Verrat?"), h("div", { class: "row" }, btn("Frieden", () => choose("peace"), { kind: "primary", iconName: "shield" }), btn("Verrat", () => choose("betray"), { kind: "danger", iconName: "mask" })));
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    const r = resolvePeace(a.id, d.choices[a.id], b.id, d.choices[b.id]);
    const label = (c) => c === "peace" ? "Frieden" : "Verrat";
    ctx2.body.append(h("div", { class: "reveal-grid pop" }, h("div", {}, h("small", {}, a.name), h("strong", { class: d.choices[a.id] }, label(d.choices[a.id]))), h("div", {}, h("small", {}, b.name), h("strong", { class: d.choices[b.id] }, label(d.choices[b.id])))), consequence(r.text));
    if (!d.revealed) {
      d.revealed = true;
      sound("reveal");
      ctx2.save();
    }
    const events = [{ t: "choice", pid: a.id, choice: d.choices[a.id] }, { t: "choice", pid: b.id, choice: d.choices[b.id] }, { t: "pair", a: a.id, b: b.id }];
    if (r.shareGive) {
      const third = game.players.filter((p) => p.id !== a.id && p.id !== b.id);
      if (third.length && !d.booked) {
        ctx2.body.append(h("p", { class: "center" }, "An wen geht euer Schluck?"), playerGrid(third, (pid) => {
          game.commit(inst, "peace", { sips: [{ pid, n: 1, from: a.id }], events, label: `Frieden \u2192 ${game.player(pid).name}` });
          d.booked = true;
          ctx2.save();
          ctx2.done();
        }));
        return;
      }
      ctx2.actions.append(btn("Weiter", () => {
        game.commit(inst, "peace", { events, label: "Frieden" });
        ctx2.done();
      }, { kind: "primary" }));
      return;
    }
    ctx2.actions.append(btn("Weiter", async () => {
      if (r.victim) await penalty(ctx2, r.victim, 2, { step: "peace", events, label: `Verrat an ${game.player(r.victim).name}` });
      else game.commit(inst, "peace", { sips: Object.entries(r.sips).map(([pid, n]) => ({ pid, n })), events, label: "Doppelter Verrat" });
      ctx2.done();
    }, { kind: "primary", iconName: "check" }));
  }
};
var overbook = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    d.choices || (d.choices = {});
    const open = game.players.filter((p) => !d.choices[p.id]);
    if (open.length) {
      ctx2.body.append(consequence("Jeder schickt geheim einen Schluck an jemanden. Wer genau einmal gew\xE4hlt wird, trinkt. Wer mehrfach gew\xE4hlt wird, ist \xFCberbucht: Die Absender trinken selbst."), h("p", { class: "center muted" }, `${game.players.length - open.length} von ${game.players.length} haben gew\xE4hlt.`));
      const p = open[0];
      ctx2.actions.append(btn(`${p.name} w\xE4hlt`, () => secret(p, "Wem schickst du einen Schluck?", (box, close) => {
        box.append(h("h2", {}, "Wem schickst du einen Schluck?"), playerGrid(game.players.filter((x) => x.id !== p.id), (pid) => {
          d.choices[p.id] = pid;
          ctx2.save();
          close();
          ctx2.render();
        }));
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    const r = resolveOverbook(d.choices);
    if (!d.booked) {
      game.commit(inst, "overbook", { sips: r.sips, events: r.sips.filter((s) => s.from).map((s) => ({ t: "chosen", pid: s.pid, by: s.from })), label: "\xDCberbucht" });
      d.booked = true;
      sound("reveal");
      ctx2.save();
    }
    const per = {};
    r.sips.forEach((s) => per[s.pid] = (per[s.pid] || 0) + s.n);
    ctx2.body.append(h("div", { class: "tally" }, Object.entries(per).map(([pid, n]) => h("div", { class: "tally-row" }, h("span", {}, game.player(pid).name), h("b", {}, `${sipsText(n)}${r.sips.some((s) => s.pid === pid && s.bounced) ? " (zur\xFCck)" : ""}`)))));
    const over = Object.entries(r.count).filter(([, c]) => c > 1).map(([pid]) => game.player(pid).name);
    if (over.length) ctx2.body.append(consequence(`\xDCberbucht: ${over.join(", ")}. Die Schl\xFCcke gehen zur\xFCck an die Absender.`));
    ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary", iconName: "check" }));
  }
};
var smallprint = {
  prepare(inst, game) {
    inst.data.variant = pickSmallPrint(game.rng);
  },
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const a = game.player(inst.players[0]);
    ctx2.body.prepend(h("p", { class: "badge" }, "Mit Kleingedrucktem"));
    if (!d.b) {
      ctx2.body.append(h("p", { class: "center" }, `${a.name}, w\xE4hle eine Person:`), playerGrid(game.players.filter((p) => p.id !== a.id), (pid) => {
        d.b = pid;
        ctx2.save();
        ctx2.render();
      }));
      return;
    }
    const b = game.player(d.b);
    if (d.x == null) {
      ctx2.body.append(consequence(`${b.name}, wie viele Schl\xFCcke gibst du ${a.name}? Die Entscheidung ist verbindlich.`), h("div", { class: "row center" }, [0, 1, 2].map((x) => btn(String(x), () => {
        d.x = x;
        ctx2.save();
        ctx2.render();
      }, { kind: "secondary", cls: "big-num" }))));
      return;
    }
    const v = SMALL_PRINT.find((s) => s.id === d.variant);
    ctx2.body.append(h("div", { class: "fineprint pop" }, h("small", {}, "Das Kleingedruckte"), h("strong", {}, v.label)));
    if (!d.revealed) {
      d.revealed = true;
      sound("reveal");
      ctx2.save();
    }
    if (d.variant === "reverse" && d.x > 0 && d.reversed == null) {
      ctx2.actions.append(btn("Behalten", () => {
        d.reversed = false;
        ctx2.save();
        ctx2.render();
      }), btn(`An ${b.name} zur\xFCck`, () => {
        d.reversed = true;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "refresh" }));
      return;
    }
    const res = resolveSmallPrint(d.variant, a.id, b.id, d.x, !!d.reversed);
    const entries = Object.entries(res);
    ctx2.body.append(consequence(entries.length ? entries.map(([pid, n]) => `${game.player(pid).name}: ${sipsText(n)}`).join(" \xB7 ") : "Niemand trinkt."));
    ctx2.actions.append(btn("Weiter", async () => {
      if (entries.length === 1 && entries[0][1] === 2) await penalty(ctx2, entries[0][0], 2, { step: "sp", events: [{ t: "chosen", pid: a.id, by: b.id }], label: "Kleingedrucktes" });
      else game.commit(inst, "sp", { sips: entries.map(([pid, n]) => ({ pid, n })), events: [{ t: "chosen", pid: a.id, by: b.id }], label: "Kleingedrucktes" });
      ctx2.done();
    }, { kind: "primary", iconName: "check" }));
  }
};
var bid = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const [a, b] = inst.players.map((id) => game.player(id));
    d.bid ?? (d.bid = 0);
    d.turn ?? (d.turn = 0);
    ctx2.body.prepend(h("p", { class: "badge" }, "Wer hat die gr\xF6\xDFeren Eier?"));
    if (!d.challenge) {
      const bidder2 = d.turn === 0 ? a : b;
      const last = d.turn === 0 ? b : a;
      ctx2.body.append(h("div", { class: "versus" }, playerTag(a), h("b", {}, "vs"), playerTag(b)), h("div", { class: "bid-num pop" }, String(d.bid)), h("p", { class: "center" }, d.bid ? `${last.name} sagt: ${d.bid}. ${bidder2.name}, mehr oder \u201EDann mach doch!\u201C?` : `${bidder2.name} beginnt. Wie viele schaffst du?`));
      const row = h("div", { class: "row center" });
      if (d.bid < 30) [1, 2, 3].forEach((k) => row.append(btn(`${d.bid + k}`, () => {
        d.bid += k;
        d.bidder = bidder2.id;
        d.turn = 1 - d.turn;
        ctx2.save();
        ctx2.render();
      }, { kind: "secondary", cls: "big-num" })));
      ctx2.body.append(row);
      if (d.bid) ctx2.actions.append(btn("Dann mach doch!", () => {
        d.challenge = true;
        d.challenger = bidder2.id;
        ctx2.save();
        ctx2.render();
      }, { kind: "danger", iconName: "swords" }));
      return;
    }
    const bidder = game.player(d.bidder);
    const challenger = game.player(d.challenger);
    const secs2 = bidTime(d.bid, inst.card);
    if (!d.deadline && !d.result) {
      ctx2.body.append(consequence(`${bidder.name} muss ${d.bid} nennen, in ${secs2} Sekunden. Geschafft: ${challenger.name} trinkt ${BIDDING.successSips}. Nicht geschafft: ${bidder.name} trinkt ${BIDDING.failSips}.`));
      ctx2.actions.append(btn("Start", () => {
        d.deadline = Date.now() + secs2 * 1e3;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "timer" }));
      return;
    }
    const decide = async (ok) => {
      stopTimers();
      d.result = ok ? "ok" : "fail";
      ctx2.save();
      const events = [{ t: "duel", winner: ok ? bidder.id : challenger.id, loser: ok ? challenger.id : bidder.id }];
      if (ok) game.commit(inst, "bid", { sips: [{ pid: challenger.id, n: BIDDING.successSips }], events, label: `${bidder.name} schafft ${d.bid}` });
      else await penalty(ctx2, bidder.id, BIDDING.failSips, { step: "bid", events, label: `${bidder.name} scheitert an ${d.bid}` });
      ctx2.done();
    };
    ctx2.body.append(h("div", { class: "bid-num" }, String(d.bid)), countdown(d.deadline, () => sound("bad"), { total: secs2 }));
    ctx2.actions.append(btn("Nicht geschafft", () => decide(false), { kind: "danger" }), btn("Geschafft", () => decide(true), { kind: "primary", iconName: "check" }));
  }
};

// js/mechanics/casino.js
init_dom();
init_kit();
init_feedback();
init_config();
var SUITS = ["\u2665", "\u2666", "\u2663", "\u2660"];
var RANKS = ["", "A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "D", "K"];
function drawPlayingCard(rng) {
  return { rank: rng.int(1, 13), suit: rng.int(0, 3) };
}
var isRed = (c) => c.suit < 2;
function cardLabel(c) {
  return `${RANKS[c.rank]}${SUITS[c.suit]}`;
}
function hlResult(prev, next, guess) {
  if (next.rank === prev.rank) return "lose";
  return next.rank > prev.rank === (guess === "higher") ? "win" : "lose";
}
function diceDuel(rng) {
  let a, b;
  let rolls = 0;
  do {
    a = rng.int(1, 6);
    b = rng.int(1, 6);
    rolls++;
  } while (a === b && rolls < 20);
  if (a === b) b = a === 6 ? 5 : a + 1;
  return { a, b };
}
function playing(c) {
  return h("div", { class: `pcard ${isRed(c) ? "red" : ""} flip` }, cardLabel(c));
}
function freshShuffle(values, last, rng) {
  let out = rng.shuffle(values);
  for (let i = 0; i < 20 && last && out.join() === last.join(); i++) out = rng.shuffle(values);
  return out;
}
var gamble = {
  prepare(inst, game) {
    var _a;
    const rng = game.rng;
    const d = inst.data;
    switch (inst.card.sub) {
      case "coasters":
      case "envelopes": {
        const sub = inst.card.sub;
        (_a = game.s).lastHidden || (_a.lastHidden = {});
        d.hidden = freshShuffle(CASINO[sub].outcomes, game.s.lastHidden[sub], rng);
        game.s.lastHidden[sub] = d.hidden;
        break;
      }
      case "risk":
        d.riskHit = rng.chance(CASINO.risk.riskyChance);
        break;
      case "redblack":
        d.card = drawPlayingCard(rng);
        break;
      case "higherlower":
        d.cards = Array.from({ length: CASINO.higherLower.maxStreak + 1 }, () => drawPlayingCard(rng));
        break;
      case "dice":
        d.dice = diceDuel(rng);
        break;
      default:
        break;
    }
  },
  view(ctx2) {
    const sub = ctx2.inst.card.sub;
    const fn = SUBGAMES[sub] || SUBGAMES.wheel;
    ctx2.body.prepend(h("p", { class: "badge gold" }, "Casino"));
    fn(ctx2);
  }
};
var outcomeText = (v) => v < 0 ? "Verteile 1" : v === 0 ? "Gl\xFCck gehabt" : sipsText(v);
var SUBGAMES = {
  // Freiwilliger Einsatz von 2 Schlücken mit Glücksrad-Angebot
  wheel(ctx2) {
    const { inst, game } = ctx2;
    const p = game.player(inst.players[0]);
    ctx2.body.append(consequence(`${p.name} hat 2 Schl\xFCcke auf dem Deckel. Annehmen oder am Rad drehen?`));
    if (!game.canSpin(p.id)) ctx2.body.append(h("p", { class: "muted small center" }, `${p.name} hat in diesem Abschnitt schon gedreht.`));
    ctx2.actions.append(btn("Entscheiden", async () => {
      await penalty(ctx2, p.id, 2, { step: "wheel", label: `${p.name}: Casino-Einsatz` });
      ctx2.done();
    }, { kind: "primary", iconName: "wheel" }));
  },
  redblack(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    if (!d.guess) {
      ctx2.body.append(consequence(`${p.name}: Rot oder Schwarz? Richtig: du verteilst 1. Falsch: ${sipsText(CASINO.redBlack.lose)}.`));
      ctx2.actions.append(btn("Rot", () => {
        d.guess = "red";
        ctx2.save();
        ctx2.render();
      }, { kind: "danger" }), btn("Schwarz", () => {
        d.guess = "black";
        ctx2.save();
        ctx2.render();
      }, { kind: "secondary" }));
      return;
    }
    const win = d.guess === "red" === isRed(d.card);
    ctx2.body.append(h("div", { class: "center" }, playing(d.card)), consequence(win ? `Richtig! ${p.name} verteilt 1.` : `Falsch! ${p.name} trinkt ${sipsText(CASINO.redBlack.lose)}.`));
    if (!d.shown) {
      d.shown = true;
      sound(win ? "good" : "bad");
      ctx2.save();
    }
    if (win && !d.booked) {
      ctx2.body.append(playerGrid(game.players.filter((x) => x.id !== p.id), (pid) => {
        game.commit(inst, "rb", { sips: [{ pid, n: 1, from: p.id }], events: [{ t: "gamble", pid: p.id, delta: -1, game: "redblack" }], label: `${p.name} gewinnt Rot/Schwarz` });
        d.booked = true;
        ctx2.done();
      }));
      return;
    }
    ctx2.actions.append(btn("Weiter", async () => {
      if (!win) await penalty(ctx2, p.id, CASINO.redBlack.lose, { step: "rb", events: [{ t: "gamble", pid: p.id, delta: 1, game: "redblack" }], label: `${p.name} verliert Rot/Schwarz` });
      ctx2.done();
    }, { kind: "primary" }));
  },
  higherlower(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    d.step ?? (d.step = 0);
    d.pot ?? (d.pot = 0);
    const max = CASINO.higherLower.maxStreak;
    const cur = d.cards[d.step];
    if (d.over) {
      const lost = d.over === "lose";
      ctx2.body.append(h("div", { class: "row center" }, d.cards.slice(0, d.step + 1).map(playing)));
      if (lost) {
        const n = CASINO.higherLower.lose + d.pot;
        ctx2.body.append(consequence(`Daneben! ${p.name} trinkt ${sipsText(n)}.`));
        ctx2.actions.append(btn("Weiter", async () => {
          game.commit(inst, "hl", { sips: [{ pid: p.id, n }], events: [{ t: "gamble", pid: p.id, delta: n, game: "higherlower" }], label: `${p.name} verliert H\xF6her/Tiefer` });
          ctx2.done();
        }, { kind: "primary" }));
      } else {
        ctx2.body.append(consequence(`${p.name} kassiert und verteilt ${sipsText(d.pot)}. An wen?`), playerGrid(game.players.filter((x) => x.id !== p.id), (pid) => {
          game.commit(inst, "hl", { sips: [{ pid, n: d.pot, from: p.id }], events: [{ t: "gamble", pid: p.id, delta: -d.pot, game: "higherlower" }], label: `${p.name} kassiert ${d.pot}` });
          ctx2.done();
        }));
      }
      return;
    }
    ctx2.body.append(h("div", { class: "row center" }, d.cards.slice(0, d.step + 1).map(playing)), consequence(`Pott: ${sipsText(d.pot)} zum Verteilen. Falsch: ${CASINO.higherLower.lose} + Pott trinken. Gleich = verloren. Max. ${max} Runden.`));
    const guess = (g) => {
      const next = d.cards[d.step + 1];
      const r = hlResult(cur, next, g);
      d.step++;
      if (r === "lose") {
        d.over = "lose";
        sound("bad");
        vibrate([80, 40, 80]);
      } else {
        d.pot++;
        sound("good");
        if (d.step >= max) d.over = "cash";
      }
      ctx2.save();
      ctx2.render();
    };
    ctx2.actions.append(btn("Tiefer", () => guess("lower"), { kind: "secondary" }), btn("H\xF6her", () => guess("higher"), { kind: "secondary" }));
    if (d.pot > 0) ctx2.actions.append(btn("Kassieren", () => {
      d.over = "cash";
      ctx2.save();
      ctx2.render();
    }, { kind: "primary", iconName: "check" }));
  },
  coasters(ctx2) {
    pickHidden(ctx2, "Bierdeckel", "coaster");
  },
  envelopes(ctx2) {
    pickHidden(ctx2, "Umschlag", "layers");
  },
  dice(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const [a, b] = inst.players.map((id) => game.player(id));
    ctx2.body.append(h("div", { class: "versus" }, playerTag(a), h("b", {}, "vs"), playerTag(b)));
    if (!d.rolled) {
      ctx2.body.append(consequence(`W\xFCrfelduell: Wer niedriger w\xFCrfelt, trinkt ${sipsText(CASINO.dice.loserSips)}.`));
      ctx2.actions.append(btn("W\xFCrfeln", () => {
        d.rolled = true;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "dice" }));
      return;
    }
    const loser = d.dice.a < d.dice.b ? a : b;
    const winner = loser === a ? b : a;
    ctx2.body.append(h("div", { class: "reveal-grid pop" }, h("div", {}, h("small", {}, a.name), h("strong", { class: "die" }, String(d.dice.a))), h("div", {}, h("small", {}, b.name), h("strong", { class: "die" }, String(d.dice.b)))), consequence(`${loser.name} trinkt ${sipsText(CASINO.dice.loserSips)}.`));
    if (!d.shown) {
      d.shown = true;
      sound("reveal");
      ctx2.save();
    }
    ctx2.actions.append(btn("Weiter", async () => {
      await penalty(ctx2, loser.id, CASINO.dice.loserSips, { step: "dice", events: [{ t: "duel", winner: winner.id, loser: loser.id }], label: `W\xFCrfel: ${loser.name}` });
      ctx2.done();
    }, { kind: "primary" }));
  },
  risk(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    const R = CASINO.risk;
    if (!d.choice) {
      ctx2.body.append(consequence(`${p.name}: sicher ${sipsText(R.safe)} trinken, oder Risiko: ${Math.round(R.riskyChance * 100)} % Chance auf ${sipsText(R.riskySips)}, sonst nichts.`));
      ctx2.actions.append(btn(`Sicher (${R.safe})`, () => {
        d.choice = "safe";
        ctx2.save();
        ctx2.render();
      }), btn("Risiko", () => {
        d.choice = "risk";
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "dice" }));
      return;
    }
    const n = d.choice === "safe" ? R.safe : d.riskHit ? R.riskySips : 0;
    const delta = d.choice === "safe" ? 0 : n - R.safe;
    ctx2.body.append(h("div", { class: "solution pop" }, h("strong", {}, d.choice === "safe" ? "Auf Nummer sicher" : d.riskHit ? "Verzockt!" : "Durchgekommen!")), consequence(n ? `${p.name} trinkt ${sipsText(n)}.` : `${p.name} trinkt nichts.`));
    if (!d.shown) {
      d.shown = true;
      sound(n ? "bad" : "good");
      ctx2.save();
    }
    ctx2.actions.append(btn("Weiter", () => {
      game.commit(inst, "risk", { sips: n ? [{ pid: p.id, n }] : [], events: d.choice === "risk" ? [{ t: "gamble", pid: p.id, delta, game: "risk" }] : [], label: `${p.name}: ${d.choice === "safe" ? "sicher" : "Risiko"}` });
      ctx2.done();
    }, { kind: "primary" }));
  }
};
function pickHidden(ctx2, noun, iconName) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const p = game.player(inst.players[0]);
  if (d.pick == null) {
    ctx2.body.append(consequence(`${p.name}, w\xE4hle einen ${noun}. Darunter: ${[...d.hidden].sort((x, y) => x - y).map(outcomeText).join(", ")}.`));
    const row = h("div", { class: "hidden-picks" });
    d.hidden.forEach((_, i) => row.append(btn(String(i + 1), () => {
      d.pick = i;
      ctx2.save();
      ctx2.render();
    }, { kind: "secondary", iconName, cls: "tall", title: `${noun} ${i + 1}` })));
    ctx2.body.append(row);
    return;
  }
  const v = d.hidden[d.pick];
  if (!d.shown) {
    d.shown = true;
    sound(v > 0 ? "bad" : "good");
    ctx2.save();
  }
  ctx2.body.append(h("div", { class: "hidden-picks" }, d.hidden.map((x, i) => h("div", { class: `reveal-chip pop ${i === d.pick ? "picked" : ""}` }, h("small", {}, `Nr. ${i + 1}`), h("strong", {}, outcomeText(x))))));
  const avg = d.hidden.reduce((a, b) => a + Math.max(b, 0), 0) / d.hidden.length;
  const ev = { t: "gamble", pid: p.id, delta: Math.round(Math.max(v, 0) - avg), game: noun };
  if (v < 0 && !d.booked) {
    ctx2.body.append(consequence(`${p.name} verteilt 1. An wen?`), playerGrid(game.players.filter((x) => x.id !== p.id), (pid) => {
      game.commit(inst, "hidden", { sips: [{ pid, n: 1, from: p.id }], events: [{ ...ev, delta: -1 }], label: `${noun}: ${p.name} verteilt` });
      d.booked = true;
      ctx2.done();
    }));
    return;
  }
  ctx2.body.append(consequence(v ? `${p.name} trinkt ${sipsText(v)}.` : "Gl\xFCck gehabt, kein Schluck!"));
  ctx2.actions.append(btn("Weiter", () => {
    game.commit(inst, "hidden", { sips: v > 0 ? [{ pid: p.id, n: v }] : [], events: [ev], label: `${noun}: ${outcomeText(v)}` });
    ctx2.done();
  }, { kind: "primary" }));
}

// js/mechanics/draw.js
init_dom();
init_kit();

// js/ui/canvas.js
init_dom();
init_config();
function createCanvas({ background = null, cover = null, onOp = null, readOnly = false } = {}) {
  const strokes = [];
  const redo = [];
  let color = DRAWING.colors[0];
  let size = DRAWING.sizes[1];
  let tool = "pen";
  let bgImg = null;
  const canvas = h("canvas", { class: "draw-canvas", "aria-label": "Zeichenfl\xE4che" });
  const ctx2d = canvas.getContext("2d");
  const W = 800;
  const H = 800;
  canvas.width = W;
  canvas.height = H;
  if (background) {
    bgImg = new Image();
    bgImg.onload = redraw2;
    bgImg.src = background;
  }
  function redraw2() {
    ctx2d.fillStyle = "#F8F9FF";
    ctx2d.fillRect(0, 0, W, H);
    if (bgImg?.complete && bgImg.naturalWidth) {
      const s = Math.min(W / bgImg.naturalWidth, H / bgImg.naturalHeight);
      const w = bgImg.naturalWidth * s;
      const hh = bgImg.naturalHeight * s;
      ctx2d.drawImage(bgImg, (W - w) / 2, (H - hh) / 2, w, hh);
    }
    if (cover === "right") {
      ctx2d.fillStyle = "#F8F9FF";
      ctx2d.fillRect(W / 2, 0, W / 2, H);
      ctx2d.strokeStyle = "#A7ADC2";
      ctx2d.setLineDash([12, 10]);
      ctx2d.beginPath();
      ctx2d.moveTo(W / 2, 0);
      ctx2d.lineTo(W / 2, H);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
    }
    for (const s of strokes) s.fill ? applyFill(s) : drawStroke(s);
  }
  function applyFill(op) {
    const img = ctx2d.getImageData(0, 0, W, H);
    floodFill(img.data, W, H, Math.round(op.x), Math.round(op.y), hexToRgb(op.color));
    ctx2d.putImageData(img, 0, 0);
  }
  function drawStroke(s) {
    ctx2d.save();
    ctx2d.lineCap = "round";
    ctx2d.lineJoin = "round";
    ctx2d.lineWidth = s.size;
    ctx2d.strokeStyle = s.erase ? "#F8F9FF" : s.color;
    ctx2d.beginPath();
    s.pts.forEach(([x, y], i) => i ? ctx2d.lineTo(x, y) : ctx2d.moveTo(x, y));
    if (s.pts.length === 1) ctx2d.lineTo(s.pts[0][0] + 0.1, s.pts[0][1]);
    ctx2d.stroke();
    ctx2d.restore();
  }
  let cur = null;
  const r1 = (v) => Math.round(v);
  function apply(op) {
    switch (op?.o) {
      case "s":
        redo.length = 0;
        cur = { color: op.c, size: op.w, erase: !!op.e, pts: [op.p] };
        strokes.push(cur);
        drawStroke(cur);
        break;
      case "m":
        if (!cur) break;
        for (const p of op.p) {
          const prev = cur.pts[cur.pts.length - 1];
          cur.pts.push(p);
          drawStroke({ ...cur, pts: [prev, p] });
        }
        break;
      case "f": {
        redo.length = 0;
        cur = null;
        const f = { fill: true, color: op.c, x: op.x, y: op.y };
        strokes.push(f);
        applyFill(f);
        break;
      }
      case "u":
        cur = null;
        if (strokes.length) {
          redo.push(strokes.pop());
          redraw2();
        }
        break;
      case "r":
        cur = null;
        if (redo.length) {
          strokes.push(redo.pop());
          redraw2();
        }
        break;
      case "x":
        cur = null;
        strokes.length = 0;
        redo.length = 0;
        redraw2();
        break;
      default:
    }
  }
  let pending = [];
  let flushTimer = null;
  const flush = () => {
    flushTimer = null;
    if (pending.length) {
      onOp?.({ o: "m", p: pending });
      pending = [];
    }
  };
  const emitOp = (op) => {
    apply(op);
    if (!onOp) return;
    if (op.o === "m") {
      pending.push(...op.p);
      flushTimer || (flushTimer = setTimeout(flush, 60));
      return;
    }
    flush();
    onOp(op);
  };
  const pos = (e) => {
    const r = canvas.getBoundingClientRect();
    return [r1((e.clientX - r.left) / r.width * W), r1((e.clientY - r.top) / r.height * H)];
  };
  let drawing = false;
  if (!readOnly) {
    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      if (tool === "fill") {
        const [x, y] = pos(e);
        emitOp({ o: "f", c: color, x, y });
        return;
      }
      canvas.setPointerCapture(e.pointerId);
      drawing = true;
      emitOp({ o: "s", c: color, w: size * (tool === "eraser" ? 2 : 1), e: tool === "eraser" ? 1 : 0, p: pos(e) });
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      e.preventDefault();
      emitOp({ o: "m", p: [pos(e)] });
    });
    const end = () => {
      drawing = false;
      flush();
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("touchmove", (e) => e.preventDefault(), { passive: false });
  }
  const swatches = h("div", { class: "swatches" });
  DRAWING.colors.forEach((c, i) => {
    const s = h("button", { type: "button", class: `swatch ${i === 0 ? "on" : ""}`, style: { background: c }, "aria-label": `Farbe ${c}` });
    s.addEventListener("click", () => {
      color = c;
      if (tool === "eraser") setTool("pen");
      swatches.querySelectorAll(".swatch").forEach((x) => x.classList.remove("on"));
      s.classList.add("on");
    });
    swatches.append(s);
  });
  const sizes = h("div", { class: "sizes" });
  DRAWING.sizes.forEach((sz, i) => {
    const b = h("button", { type: "button", class: `size ${i === 1 ? "on" : ""}`, "aria-label": `Pinsel ${sz}` }, h("i", { style: { width: `${Math.min(sz, 22)}px`, height: `${Math.min(sz, 22)}px` } }));
    b.addEventListener("click", () => {
      size = sz;
      if (tool === "fill") setTool("pen");
      sizes.querySelectorAll(".size").forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
    });
    sizes.append(b);
  });
  const setTool = (t) => {
    tool = t;
    fillBtn.classList.toggle("on", t === "fill");
    eraserBtn.classList.toggle("on", t === "eraser");
    fillBtn.setAttribute("aria-pressed", String(t === "fill"));
    eraserBtn.setAttribute("aria-pressed", String(t === "eraser"));
    canvas.dataset.tool = t;
  };
  const fillBtn = btn("", () => setTool(tool === "fill" ? "pen" : "fill"), { kind: "ghost", iconName: "bucket", title: "F\xFClleimer: Fl\xE4che antippen", lock: 100, cls: "tool-fill" });
  const eraserBtn = btn("", () => setTool(tool === "eraser" ? "pen" : "eraser"), { kind: "ghost", iconName: "eraser", title: "Radierer", lock: 100 });
  const tools = h(
    "div",
    { class: "draw-tools" },
    swatches,
    sizes,
    h(
      "div",
      { class: "row tight" },
      fillBtn,
      eraserBtn,
      btn("", () => {
        if (strokes.length) emitOp({ o: "u" });
      }, { kind: "ghost", iconName: "undo", title: "R\xFCckg\xE4ngig", lock: 50 }),
      btn("", () => {
        if (redo.length) emitOp({ o: "r" });
      }, { kind: "ghost", iconName: "redo", title: "Wiederholen", lock: 50 }),
      btn("", () => {
        if (strokes.length) emitOp({ o: "x" });
      }, { kind: "ghost", iconName: "trash", title: "Leeren", lock: 50 })
    )
  );
  redraw2();
  return {
    el: readOnly ? h("div", { class: "draw-wrap view-only" }, canvas) : h("div", { class: "draw-wrap" }, canvas, tools),
    apply,
    flush,
    /** Alle bisherigen Aktionen (für Geräte, die mitten im Zeichnen dazukommen) */
    history: () => strokes.flatMap((st) => st.fill ? [{ o: "f", c: st.color, x: st.x, y: st.y }] : [{ o: "s", c: st.color, w: st.size, e: st.erase ? 1 : 0, p: st.pts[0] }, { o: "m", p: st.pts.slice(1) }]),
    toDataURL: () => canvas.toDataURL("image/jpeg", 0.7),
    get strokeCount() {
      return strokes.length;
    }
  };
}
function hexToRgb(hex) {
  const v = parseInt(String(hex).replace("#", ""), 16);
  return [v >> 16 & 255, v >> 8 & 255, v & 255];
}
function floodFill(data2, w, h2, x, y, [r, g, b], tolerance = 96) {
  if (x < 0 || y < 0 || x >= w || y >= h2) return 0;
  const i0 = (y * w + x) * 4;
  const tr = data2[i0], tg = data2[i0 + 1], tb = data2[i0 + 2];
  if (Math.abs(tr - r) + Math.abs(tg - g) + Math.abs(tb - b) < 8) return 0;
  const seen = new Uint8Array(w * h2);
  const match = (p) => {
    if (seen[p]) return false;
    const i = p * 4;
    return Math.abs(data2[i] - tr) + Math.abs(data2[i + 1] - tg) + Math.abs(data2[i + 2] - tb) <= tolerance;
  };
  const paint = (p) => {
    const i = p * 4;
    data2[i] = r;
    data2[i + 1] = g;
    data2[i + 2] = b;
    data2[i + 3] = 255;
    seen[p] = 1;
  };
  let count = 0;
  const stack = [x, y];
  while (stack.length) {
    const sy = stack.pop();
    let sx = stack.pop();
    let p = sy * w + sx;
    if (!match(p)) continue;
    while (sx > 0 && match(p - 1)) {
      sx--;
      p--;
    }
    let up = false;
    let down = false;
    for (; sx < w && match(p); sx++, p++) {
      paint(p);
      count++;
      if (sy > 0) {
        const m = match(p - w);
        if (m && !up) {
          stack.push(sx, sy - 1);
          up = true;
        } else if (!m) up = false;
      }
      if (sy < h2 - 1) {
        const m = match(p + w);
        if (m && !down) {
          stack.push(sx, sy + 1);
          down = true;
        } else if (!m) down = false;
      }
    }
  }
  return count;
}
function readImageFile(file, maxSide = DRAWING.maxImageSide) {
  return new Promise((resolve, reject) => {
    if (!file || !/^image\//.test(file.type)) return reject(new Error("Bitte ein Bild ausw\xE4hlen."));
    if (file.size > DRAWING.maxImageBytes) return reject(new Error("Bild ist zu gro\xDF (max. 8 MB)."));
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const s = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
      const c = document.createElement("canvas");
      c.width = Math.round(img.naturalWidth * s);
      c.height = Math.round(img.naturalHeight * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL("image/jpeg", 0.72));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Bild konnte nicht gelesen werden."));
    };
    img.src = url;
  });
}

// js/mechanics/draw.js
init_feedback();
init_config();
init_host();

// js/net/drawLive.js
init_host();
init_events();
init_dom();
init_secretBridge();
var live = null;
var seq2 = 0;
var MAX_IMAGE = 45e4;
var bcast = (msg) => {
  if (host.state === "open") host.send("all", msg);
};
function liveStart({ cover = null } = {}) {
  live = { id: `d${Date.now().toString(36)}${++seq2}`, cover, ops: [] };
  bcast({ t: "draw", id: live.id, op: "start", cover });
  emit("draw:live", live);
  return live.id;
}
function liveOps(ops) {
  if (!live || !ops?.length) return;
  live.ops.push(...ops);
  bcast({ t: "draw", id: live.id, op: "ops", ops });
  emit("draw:ops", ops);
}
function liveEnd() {
  if (!live) return;
  bcast({ t: "draw", id: live.id, op: "end" });
  live = null;
  emit("draw:end");
}
on("net:hello", () => {
  if (!live) return;
  bcast({ t: "draw", id: live.id, op: "start", cover: live.cover });
  if (live.ops.length) bcast({ t: "draw", id: live.id, op: "ops", ops: live.ops });
});
function cleanOps(ops) {
  if (!Array.isArray(ops)) return [];
  const num = (v) => Math.max(-50, Math.min(850, Math.round(Number(v) || 0)));
  const pt = (p) => Array.isArray(p) ? [num(p[0]), num(p[1])] : [0, 0];
  const col = (c) => /^#[0-9a-fA-F]{6}$/.test(String(c)) ? c : "#10111A";
  return ops.slice(0, 400).map((op) => {
    switch (op?.o) {
      case "s":
        return { o: "s", c: col(op.c), w: Math.max(1, Math.min(80, Number(op.w) || 6)), e: op.e ? 1 : 0, p: pt(op.p) };
      case "m":
        return { o: "m", p: (Array.isArray(op.p) ? op.p : []).slice(0, 500).map(pt) };
      case "f":
        return { o: "f", c: col(op.c), x: num(op.x), y: num(op.y) };
      case "u":
      case "r":
      case "x":
        return { o: op.o };
      default:
        return null;
    }
  }).filter(Boolean);
}
function remoteDraw(device, player, { term, seconds, cover = null, guessable = true, title = "Zeichnen" }, fallback) {
  return new Promise((resolve) => {
    const id = liveStart({ cover });
    const deadline = Date.now() + seconds * 1e3;
    let finished = false;
    const viewer = createCanvas({ cover, readOnly: true });
    const pad2 = () => host.send(device.id, { t: "drawpad", id, title, term, deadline, seconds, cover, guessable, ops: live?.id === id ? live.ops : [] });
    const finish2 = (r, doResolve = true) => {
      if (finished) return;
      finished = true;
      clearTimeout(hardStop);
      clearTimeout(dropTimer);
      unlisten();
      offNet();
      host.send(device.id, { t: "drawpad:end", id });
      liveEnd();
      wrap.remove();
      if (doResolve) resolve(r);
    };
    const wrap = h(
      "div",
      { class: "overlay draw-watch", role: "dialog", "aria-modal": "true" },
      h("div", { class: "draw-head" }, h("strong", {}, `${player.name} zeichnet auf dem eigenen Handy`)),
      viewer.el,
      h(
        "div",
        { class: "row" },
        guessable ? btn("Nicht erraten", () => finish2({ guessed: false, image: viewer.toDataURL() }), { kind: "secondary" }) : null,
        btn(guessable ? "Erraten!" : "Fertig", () => finish2({ guessed: true, image: viewer.toDataURL() }), { kind: "primary", iconName: "check" })
      ),
      h("p", { class: "muted small center" }, "Der Begriff steht nur auf dem Handy der zeichnenden Person.")
    );
    document.body.append(wrap);
    const unlisten = host.listen((from, msg) => {
      if (from !== device.id || finished) return;
      if (msg.t === "_hello") return pad2();
      if (msg.id !== id) return;
      if (msg.t === "draw:ops") {
        const ops = cleanOps(msg.ops);
        ops.forEach((op) => viewer.apply(op));
        liveOps(ops);
      } else if (msg.t === "draw:done") {
        const img = typeof msg.image === "string" && msg.image.startsWith("data:image/") && msg.image.length < MAX_IMAGE ? msg.image : viewer.toDataURL();
        finish2({ guessed: guessable ? !!msg.guessed : true, image: img });
      }
    });
    const hardStop = setTimeout(() => finish2({ guessed: false, image: viewer.toDataURL() }), seconds * 1e3 + 4e3);
    let dropTimer = null;
    const offNet = on("net:changed", () => {
      if (finished) return;
      const serverDown = host.state !== "open";
      const online = !serverDown && host.devices.some((d) => d.id === device.id && d.online);
      if (online) {
        clearTimeout(dropTimer);
        dropTimer = null;
        return;
      }
      if (dropTimer) return;
      dropTimer = setTimeout(() => {
        if (finished) return;
        const left = Math.max(10, Math.round((deadline - Date.now()) / 1e3));
        const bg = viewer.toDataURL();
        finish2(null, false);
        fallback(left, bg).then(resolve);
      }, serverDown ? SERVER_GRACE_MS : DROP_GRACE_MS);
    });
    pad2();
  });
}

// js/mechanics/draw.js
function drawTime(game, card) {
  return card.timer || DRAWING.defaultTime;
}
function drawSession({ term, seconds, background = null, cover = null, guessable = true, title = "Zeichnen" }) {
  return new Promise((resolve) => {
    liveStart({ cover });
    const cv = createCanvas({ background, cover, onOp: (op) => liveOps([op]) });
    const wrap = h("div", { class: "overlay draw-overlay", role: "dialog", "aria-modal": "true" });
    const peek = h("button", { type: "button", class: "peek" }, "Begriff gedr\xFCckt halten");
    const showTerm = (on2) => peek.textContent = on2 ? term : "Begriff gedr\xFCckt halten";
    peek.addEventListener("pointerdown", () => showTerm(true));
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => peek.addEventListener(ev, () => showTerm(false)));
    const finish2 = (guessed) => {
      stopTimers();
      cv.flush();
      liveEnd();
      const image = cv.toDataURL();
      wrap.remove();
      resolve({ image, guessed });
    };
    const deadline = Date.now() + seconds * 1e3;
    const timer2 = countdown(deadline, () => finish2(false), { total: seconds });
    wrap.append(
      h("div", { class: "draw-head" }, h("strong", {}, title), peek, timer2),
      cv.el,
      h(
        "div",
        { class: "row" },
        guessable ? btn("Nicht erraten", () => finish2(false), { kind: "secondary" }) : null,
        btn(guessable ? "Erraten!" : "Fertig", () => finish2(true), { kind: "primary", iconName: "check" })
      )
    );
    document.body.append(wrap);
  });
}
function photoPicker(onPhoto, label = "Foto ausw\xE4hlen") {
  const input = h("input", { type: "file", accept: "image/*", class: "sr-only", id: `photo-${Math.random().toString(36).slice(2)}` });
  input.addEventListener("change", async () => {
    try {
      onPhoto(await readImageFile(input.files[0], 640));
    } catch (e) {
      toast(e.message, "error");
    }
  });
  return h("label", { class: "btn btn-secondary", for: input.id }, input, label);
}
var draw = {
  prepare(inst, game) {
    if (inst.card.sub === "photo" || inst.card.sub === "complete") {
      const others = game.players.filter((p) => p.id !== inst.players[0]);
      const withPhoto = others.filter((p) => p.photo);
      inst.data.subject = (game.rng.pick(withPhoto.length ? withPhoto : others) || game.players[0]).id;
    }
  },
  view(ctx2) {
    const sub = ctx2.inst.card.sub || "classic";
    ctx2.body.prepend(h("p", { class: "badge teal" }, { classic: "Zeichnen", photo: "Berufsberatung", complete: "Bild vervollst\xE4ndigen", team: "Teamzeichnen" }[sub] || "Zeichnen"));
    (sub === "complete" ? complete : sub === "photo" ? photoJob : classic)(ctx2);
  }
};
function classic(ctx2, { background = null } = {}) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const drawer = game.player(inst.players[0]);
  const isTeam = game.mode.teams === "required" && game.hasTeams();
  const term = inst.card.term;
  if (!d.result) {
    ctx2.body.append(consequence(isTeam ? `${drawer.name} zeichnet f\xFCrs eigene Team. Erraten: das andere Team trinkt je 1. Nicht erraten: euer Team trinkt je 1.` : `Erraten: Wer es err\xE4t, verteilt 1. Nicht erraten: ${drawer.name} trinkt 1.`));
    const device = !d.photo && host.deviceForPlayer(drawer.id);
    const done = (r) => {
      d.image = r.image;
      d.result = r.guessed ? "guessed" : "failed";
      ctx2.save();
      sound(r.guessed ? "good" : "bad");
      ctx2.render();
    };
    if (device) {
      ctx2.actions.append(btn(`${drawer.name} zeichnet auf dem eigenen Handy`, async () => {
        const seconds = drawTime(game, inst.card);
        const r = await remoteDraw(device, drawer, { term, seconds, title: drawer.name }, (left, bg) => drawSession({ term, seconds: left, background: bg, title: drawer.name }));
        done(r);
      }, { kind: "primary", iconName: "brush" }));
      return;
    }
    ctx2.actions.append(btn(`${drawer.name} zeichnet`, () => secret(drawer, "Dein geheimer Begriff", (box, close) => {
      box.append(h("p", { class: "muted" }, "Dein Begriff:"), h("h1", { class: "term" }, term), h("p", { class: "muted small" }, `${drawTime(game, inst.card)} Sekunden. Keine Buchstaben, keine Zahlen.`), btn("Los!", async () => {
        close();
        const r = await drawSession({ term, seconds: drawTime(game, inst.card), background: d.photo || null, title: drawer.name });
        d.image = r.image;
        d.result = r.guessed ? "guessed" : "failed";
        ctx2.save();
        sound(r.guessed ? "good" : "bad");
        ctx2.render();
      }, { kind: "primary", iconName: "brush" }));
    }), { kind: "primary", iconName: "brush" }));
    return;
  }
  ctx2.body.append(h("div", { class: "drawing-result pop" }, d.image ? h("img", { src: d.image, alt: "Zeichnung", "data-photo": d.photo ? "" : null }) : null, h("p", {}, "Begriff: ", h("strong", {}, term))));
  if (d.booked) return ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary" }));
  if (isTeam) {
    const own = game.players.filter((p) => p.teamId === drawer.teamId);
    const other = game.players.filter((p) => p.teamId !== drawer.teamId);
    const losers = d.result === "guessed" ? other : own;
    ctx2.body.append(consequence(`${losers.map((p) => p.name).join(", ")} trinken je 1.`));
    ctx2.actions.append(btn("Weiter", () => {
      game.commit(inst, "draw", { sips: losers.map((p) => ({ pid: p.id, n: 1 })), events: [{ t: "draw", pid: drawer.id, success: d.result === "guessed" }], label: `Zeichnen: ${term}` });
      ctx2.done();
    }, { kind: "primary" }));
    return;
  }
  if (d.result === "failed") {
    ctx2.body.append(consequence(`Nicht erraten. ${drawer.name} trinkt 1.`));
    ctx2.actions.append(btn("Weiter", () => {
      game.commit(inst, "draw", { sips: [{ pid: drawer.id, n: 1 }], events: [{ t: "draw", pid: drawer.id, success: false }], label: `Zeichnen: ${term}` });
      ctx2.done();
    }, { kind: "primary" }));
    return;
  }
  if (!d.guesser) {
    ctx2.body.append(h("p", { class: "center" }, "Wer hat es erraten?"), playerGrid(game.players.filter((p) => p.id !== drawer.id), (pid) => {
      d.guesser = pid;
      ctx2.save();
      ctx2.render();
    }));
    return;
  }
  const g = game.player(d.guesser);
  ctx2.body.append(h("p", { class: "center" }, `${g.name} verteilt 1. An wen?`), playerGrid(game.players.filter((p) => p.id !== g.id), (pid) => {
    game.commit(inst, "draw", { sips: [{ pid, n: 1, from: g.id }], events: [{ t: "draw", pid: drawer.id, success: true }], label: `Zeichnen: ${g.name} err\xE4t` });
    d.booked = true;
    ctx2.done();
  }));
}
function photoJob(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const subject = game.player(d.subject);
  if (!d.photo && !d.noPhoto && !d.result) {
    if (subject?.photo) {
      d.photo = subject.photo;
    } else {
      ctx2.body.append(
        h("p", { class: "center" }, `Darf ${subject?.name} freiwillig ein Foto beisteuern? Es bleibt nur auf diesem Ger\xE4t und nur in dieser Partie.`),
        h("div", { class: "row center" }, photoPicker((url) => {
          d.photo = url;
          ctx2.save();
          ctx2.render();
        }, "Foto w\xE4hlen"), btn("Ohne Foto", () => {
          d.noPhoto = true;
          ctx2.save();
          ctx2.render();
        }))
      );
      return;
    }
  }
  classic(ctx2);
}
function complete(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const subject = game.player(d.subject);
  if (!d.photo && !d.noPhoto) {
    if (subject?.photo) d.photo = subject.photo;
    else {
      ctx2.body.append(
        h("p", { class: "center" }, "Ein Foto wird zur H\xE4lfte verdeckt. Wer steuert eins bei?"),
        h("div", { class: "row center" }, photoPicker((url) => {
          d.photo = url;
          ctx2.save();
          ctx2.render();
        }), btn("Ohne Foto (leere H\xE4lfte)", () => {
          d.noPhoto = true;
          ctx2.save();
          ctx2.render();
        }))
      );
      return;
    }
  }
  d.artists || (d.artists = inst.players.slice(0, 2));
  d.images || (d.images = {});
  const open = d.artists.filter((id) => !d.images[id]);
  if (open.length) {
    const artist = game.player(open[0]);
    ctx2.body.append(consequence(`Nacheinander erg\xE4nzen ${d.artists.map((id) => game.player(id).name).join(" und ")} die rechte H\xE4lfte. Danach stimmt ihr ab: Die lustigste Version verteilt 2.`));
    ctx2.actions.append(btn(`${artist.name} zeichnet`, () => secret(artist, "Erg\xE4nze die rechte H\xE4lfte", (box, close) => {
      box.append(btn("Los!", async () => {
        close();
        const r = await drawSession({ term: "Erg\xE4nze die rechte H\xE4lfte", seconds: drawTime(game, inst.card), background: d.photo, cover: "right", guessable: false, title: artist.name });
        d.images[artist.id] = r.image;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "brush" }));
    }, { local: true }), { kind: "primary", iconName: "brush" }));
    return;
  }
  ctx2.body.append(h(
    "div",
    { class: "gallery", "data-photo": d.photo ? "" : null },
    d.photo ? h("figure", {}, h("img", { src: d.photo, alt: "Original" }), h("figcaption", {}, "Original")) : null,
    d.artists.map((id) => h("figure", {}, h("img", { src: d.images[id], alt: `Version von ${game.player(id).name}` }), h("figcaption", {}, game.player(id).name)))
  ));
  ctx2.body.append(h("p", { class: "center" }, "Welche Version ist am lustigsten?"), playerGrid(d.artists.map((id) => game.player(id)), async (pid) => {
    const winner = game.player(pid);
    const { pickPlayer: pickPlayer2 } = await Promise.resolve().then(() => (init_kit(), kit_exports));
    const to = await pickPlayer2(game.players.filter((p) => p.id !== pid), `${winner.name} verteilt 2 an \u2026`);
    if (!to) return;
    game.commit(inst, "complete", { sips: [{ pid: to, n: 2, from: pid }], events: [{ t: "draw", pid, success: true }], label: `Bild: ${winner.name} gewinnt` });
    ctx2.done();
  }));
}

// js/mechanics/social.js
init_dom();
init_kit();
init_feedback();
init_config();
function resolveMole(moleId, accusedId) {
  return accusedId === moleId ? { caught: true, sips: [{ pid: moleId, n: MOLE.caughtSips }] } : { caught: false, give: MOLE.freeSips };
}
function resolveCouple(choice, prediction, askedId, guesserId, n = 1) {
  return choice === prediction ? { hit: true, pid: askedId, n } : { hit: false, pid: guesserId, n };
}
function resolveSaboteur(saboteurId, accusedId, teamIds, jesterId = null) {
  if (jesterId && accusedId === jesterId) {
    const base = { jester: true, sips: [], giveJester: SABOTEUR.jesterSips };
    if (!saboteurId) return { ...base, text: `Reingefallen! Ihr habt den Narren beschuldigt. Er verteilt ${SABOTEUR.jesterSips}. Einen Saboteur gab es gar nicht.` };
    return { ...base, text: `Reingefallen! Ihr habt den Narren beschuldigt. Er verteilt ${SABOTEUR.jesterSips}, und der Saboteur verteilt ${SABOTEUR.undetectedSips}.`, give: SABOTEUR.undetectedSips };
  }
  if (!saboteurId) {
    if (accusedId === "none") return { text: "Richtig: Es gab gar keinen Saboteur!", sips: [] };
    return { text: "Es gab gar keinen Saboteur! Paranoia kostet: Das Team trinkt je 1.", sips: teamIds.map((pid) => ({ pid, n: 1 })) };
  }
  if (accusedId === saboteurId) return { caught: true, text: `Enttarnt! Der Saboteur trinkt ${SABOTEUR.caughtSips}.`, sips: [{ pid: saboteurId, n: SABOTEUR.caughtSips }] };
  const sips = accusedId !== "none" ? [{ pid: accusedId, n: SABOTEUR.wrongAccusationSips }] : [];
  return { caught: false, text: `Der Saboteur kommt davon und verteilt ${SABOTEUR.undetectedSips}. Zu Unrecht Verd\xE4chtigte trinken ${SABOTEUR.wrongAccusationSips}.`, sips, give: SABOTEUR.undetectedSips };
}
function assignTeamRoles(memberIds, rng) {
  const n = memberIds.length;
  const noChance = SABOTEUR.noSaboteurChance[n] ?? SABOTEUR.noSaboteurChance.default;
  const saboteur2 = rng.chance(noChance) ? null : rng.pick(memberIds);
  const roles = Object.fromEntries(memberIds.map((id) => [id, "crew"]));
  if (saboteur2) roles[saboteur2] = "saboteur";
  const [lo, hi] = SABOTEUR.specialRoles[Math.min(n, 4)] || [0, 0];
  const count = lo + Math.floor(rng.next() * (hi - lo + 1));
  const pool = rng.shuffle(Object.entries(SABOTEUR.roles).filter(([id, r]) => !["crew", "saboteur"].includes(id) && r.minTeam <= n).map(([id]) => id));
  const free = rng.shuffle(memberIds.filter((id) => id !== saboteur2));
  const info = {};
  for (const role of pool.slice(0, count)) {
    const pid = free.shift();
    if (!pid) break;
    roles[pid] = role;
    const others = memberIds.filter((id) => id !== pid);
    if (role === "detective") {
      const innocent = others.filter((id) => id !== saboteur2);
      info[pid] = innocent.length ? [rng.pick(innocent)] : [];
    } else if (role === "witness") {
      const guilty = saboteur2 && saboteur2 !== pid ? [saboteur2] : [];
      const rest = rng.shuffle(others.filter((id) => id !== saboteur2));
      info[pid] = rng.shuffle([...guilty, ...rest].slice(0, 2));
    }
  }
  return { saboteur: saboteur2, roles, info };
}
var mole = {
  prepare(inst, game) {
    inst.data.mole = game.rng.pick(game.players).id;
    inst.data.answers = {};
  },
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    ctx2.body.prepend(h("p", { class: "badge violet" }, "Der Maulwurf"));
    const open = game.players.filter((p) => !(p.id in d.answers));
    if (open.length) {
      ctx2.hideText?.("Alle bekommen geheim eine Frage. Einer bekommt eine andere: der Maulwurf.");
      ctx2.body.append(consequence(`Enttarnt: Maulwurf trinkt ${MOLE.caughtSips}. Unerkannt: Maulwurf verteilt ${MOLE.freeSips}.`), h("p", { class: "center muted" }, `${game.players.length - open.length} von ${game.players.length} Antworten.`));
      const p = open[0];
      ctx2.actions.append(btn(`${p.name} antwortet`, () => secret(p, "Deine Frage", (box, close) => {
        const q = p.id === d.mole ? inst.card.moleText : inst.card.text;
        const input = h("input", { class: "input big", type: "text", maxlength: 40, placeholder: "Kurze Antwort", id: "mole-answer", autocomplete: "off" });
        box.append(h("h2", {}, q), input, btn("Abgeben", () => {
          const v = input.value.trim();
          if (!v) return;
          d.answers[p.id] = v.slice(0, 40);
          ctx2.save();
          close();
          ctx2.render();
        }, { kind: "primary", iconName: "check" }));
        setTimeout(() => input.focus(), 50);
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    if (!d.accused) {
      ctx2.hideText?.(inst.card.text);
      ctx2.body.append(h("div", { class: "tally" }, game.players.map((p) => h("div", { class: "tally-row" }, h("span", {}, p.name), h("b", { class: "answer" }, d.answers[p.id])))));
      ctx2.body.append(h("p", { class: "center" }, "Diskutiert! Wen haltet ihr f\xFCr den Maulwurf?"), playerGrid(game.players, (pid) => {
        d.accused = pid;
        ctx2.save();
        ctx2.render();
      }));
      return;
    }
    const mole2 = game.player(d.mole);
    const r = resolveMole(d.mole, d.accused);
    ctx2.hideText?.(inst.card.text);
    ctx2.body.append(h("div", { class: "fineprint pop" }, h("small", {}, "Der Maulwurf war"), h("strong", {}, mole2.name), h("p", {}, `Seine Frage: ${inst.card.moleText}`)));
    if (!d.shown) {
      d.shown = true;
      sound("reveal");
      ctx2.save();
    }
    if (r.caught) {
      ctx2.body.append(consequence(`Enttarnt! ${mole2.name} trinkt ${MOLE.caughtSips}.`));
      ctx2.actions.append(btn("Weiter", async () => {
        await penalty(ctx2, mole2.id, MOLE.caughtSips, { step: "mole", events: [{ t: "vote", pid: mole2.id }], label: `Maulwurf ${mole2.name} enttarnt` });
        ctx2.done();
      }, { kind: "primary" }));
      return;
    }
    ctx2.body.append(consequence(`Unerkannt! ${mole2.name} verteilt ${MOLE.freeSips}. An wen?`), playerGrid(game.players.filter((p) => p.id !== mole2.id), (pid) => {
      game.commit(inst, "mole", { sips: [{ pid, n: r.give, from: mole2.id }], events: [{ t: "sabotage", pid: mole2.id, success: true }], label: `Maulwurf ${mole2.name} unerkannt` });
      ctx2.done();
    }));
  }
};
var couple = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const [a, b] = inst.players.map((id) => game.player(id));
    const opts = inst.card.options;
    const n = inst.card.sips || 1;
    ctx2.body.prepend(h("p", { class: "badge violet" }, "Wie gut kennst du mich?"));
    if (d.choice == null) {
      ctx2.body.append(consequence(`${a.name} w\xE4hlt geheim. ${b.name} tippt. Richtig getippt: ${a.name} trinkt ${n}. Daneben: ${b.name} trinkt ${n}.`));
      ctx2.actions.append(btn(`${a.name} w\xE4hlt geheim`, () => secret(a, inst.text, (box, close) => {
        box.append(h("h2", {}, inst.text), h("div", { class: "answers four" }, opts.map((o, i) => btn(o, () => {
          d.choice = i;
          ctx2.save();
          close();
          ctx2.render();
        }, { kind: "answer", cls: `a${i}` }))));
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    if (d.prediction == null) {
      ctx2.body.append(h("p", { class: "center" }, `${b.name}, was hat ${a.name} gew\xE4hlt?`), h("div", { class: "answers four" }, opts.map((o, i) => btn(o, () => {
        d.prediction = i;
        ctx2.save();
        ctx2.render();
      }, { kind: "answer", cls: `a${i}` }))));
      return;
    }
    const r = resolveCouple(d.choice, d.prediction, a.id, b.id, n);
    if (!d.shown) {
      d.shown = true;
      sound(r.hit ? "good" : "bad");
      ctx2.save();
    }
    ctx2.body.append(h("div", { class: "reveal-grid pop" }, h("div", {}, h("small", {}, `${a.name} w\xE4hlte`), h("strong", {}, opts[d.choice])), h("div", {}, h("small", {}, `${b.name} tippte`), h("strong", {}, opts[d.prediction]))), consequence(r.hit ? `Volltreffer! ${a.name} trinkt ${sipsText(n)}.` : `Daneben! ${b.name} trinkt ${sipsText(n)}.`));
    ctx2.actions.append(btn("Weiter", async () => {
      await penalty(ctx2, r.pid, n, { step: "couple", events: [{ t: "duel", winner: r.pid === a.id ? b.id : a.id, loser: r.pid }], label: r.hit ? `${b.name} kennt ${a.name}` : `${b.name} daneben` });
      ctx2.done();
    }, { kind: "primary" }));
  }
};
var team = {
  view(ctx2) {
    const { inst, game } = ctx2;
    const [t1, t2] = inst.teams.map((id) => game.teams.find((t) => t.id === id));
    const n = inst.card.sips || 1;
    ctx2.body.prepend(h("p", { class: "badge red" }, "Teamduell"));
    ctx2.body.append(h("div", { class: "versus" }, h("span", { class: "tteam", style: { "--pc": t1.color } }, t1.name), h("b", {}, "vs"), h("span", { class: "tteam", style: { "--pc": t2.color } }, t2.name)), consequence(`Das Verliererteam trinkt je ${sipsText(n)}. Welches Team hat verloren?`));
    const lose = (t, w) => () => {
      const members = game.players.filter((p) => p.teamId === t.id);
      game.commit(inst, "team", { sips: members.map((p) => ({ pid: p.id, n })), events: [{ t: "duel", winner: game.players.find((p) => p.teamId === w.id)?.id, loser: members[0]?.id }], label: `${t.name} verliert` });
      ctx2.done();
    };
    ctx2.actions.append(btn(t1.name, lose(t1, t2), { kind: "secondary" }), btn(t2.name, lose(t2, t1), { kind: "secondary" }), btn("Unentschieden", () => ctx2.done(), { kind: "ghost" }));
  }
};
function possibleRoles(teamSize) {
  return Object.values(SABOTEUR.roles).filter((r) => r.minTeam <= teamSize).map((r) => r.name).join(", ");
}
var saboteur = {
  prepare(inst, game) {
    const teamId = inst.teams[0];
    const members = game.players.filter((p) => p.teamId === teamId);
    inst.data.team = teamId;
    const r = assignTeamRoles(members.map((p) => p.id), game.rng);
    inst.data.saboteur = r.saboteur;
    inst.data.roles = r.roles;
    inst.data.info = r.info;
    inst.data.seen = {};
    inst.data.task = 0;
    inst.data.fails = 0;
  },
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const team2 = game.teams.find((t) => t.id === d.team);
    const members = game.players.filter((p) => p.teamId === d.team);
    ctx2.body.prepend(h("p", { class: "badge red" }, `Doppelagent \xB7 ${team2.name}`));
    const unseen = members.filter((p) => !d.seen[p.id]);
    if (unseen.length) {
      ctx2.hideText?.(`${team2.name}: Vielleicht ist ein Saboteur unter euch. Vielleicht auch nicht. Jeder schaut geheim auf seine Rolle.`);
      const p = unseen[0];
      ctx2.body.append(h("p", { class: "center muted small" }, `M\xF6gliche Rollen: ${possibleRoles(members.length)}. Jeder schaut nur auf die eigene.`));
      ctx2.actions.append(btn(`Rolle f\xFCr ${p.name}`, () => secret(p, "Deine geheime Rolle", (box, close) => {
        const roleId = d.roles?.[p.id] || (d.saboteur === p.id ? "saboteur" : "crew");
        const role = SABOTEUR.roles[roleId];
        const hint = (d.info?.[p.id] || []).map((id) => game.player(id)?.name).filter(Boolean);
        box.append(
          h("h1", { class: role.bad ? "role bad" : "role" }, role.name),
          h("p", {}, role.text),
          hint.length ? h("p", { class: "role-hint" }, h("strong", {}, hint.join(" oder "))) : null,
          btn("Verstanden, verdecken", () => {
            d.seen[p.id] = true;
            ctx2.save();
            close();
            ctx2.render();
          }, { kind: "primary", iconName: "eyeOff" })
        );
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    const tasks = inst.card.tasks || [];
    if (d.task < tasks.length) {
      ctx2.hideText?.(tasks[d.task]);
      ctx2.body.append(h("p", { class: "center muted" }, `Aufgabe ${d.task + 1} von ${tasks.length} f\xFCr ${team2.name}. Gescheitert: jedes Mitglied trinkt 1.`));
      const res = (ok) => () => {
        if (!ok) {
          d.fails++;
          game.commit(inst, `task${d.task}`, { sips: members.map((p) => ({ pid: p.id, n: 1 })), label: `${team2.name} scheitert` });
        }
        d.task++;
        ctx2.save();
        ctx2.render();
      };
      ctx2.actions.append(btn("Gescheitert", res(false), { kind: "danger" }), btn("Geschafft", res(true), { kind: "primary", iconName: "check" }));
      return;
    }
    if (d.accused == null) {
      ctx2.hideText?.(`${team2.name}: Wer war der Saboteur?`);
      ctx2.body.append(playerGrid(members, (pid) => {
        d.accused = pid;
        ctx2.save();
        ctx2.render();
      }));
      ctx2.actions.append(btn("Es gab keinen", () => {
        d.accused = "none";
        ctx2.save();
        ctx2.render();
      }, { kind: "secondary" }));
      return;
    }
    const jester = Object.keys(d.roles || {}).find((id) => d.roles[id] === "jester") || null;
    const r = resolveSaboteur(d.saboteur, d.accused, members.map((p) => p.id), jester);
    const roleName = (pid) => SABOTEUR.roles[d.roles?.[pid] || (pid === d.saboteur ? "saboteur" : "crew")].name;
    ctx2.hideText?.("Aufl\xF6sung");
    ctx2.body.append(h("div", { class: "tally pop" }, members.map((p) => h("div", { class: `tally-row ${p.id === d.saboteur ? "top" : ""}` }, h("span", {}, p.name), h("b", {}, roleName(p.id))))), consequence(r.text));
    if (!d.shown) {
      d.shown = true;
      sound("reveal");
      ctx2.save();
    }
    const sabEvent = d.saboteur ? [{ t: "sabotage", pid: d.saboteur, success: !r.caught && d.fails > 0 }] : [];
    if (r.giveJester && !d.jesterBooked) {
      const fool = game.player(jester);
      ctx2.actions.append(btn(`${fool.name} verteilt ${r.giveJester}`, async () => {
        const to = await pickPlayer(game.players.filter((p) => p.id !== fool.id), `${fool.name} verteilt ${r.giveJester} an \u2026`);
        if (!to) return;
        game.commit(inst, "jester", { sips: [{ pid: to, n: r.giveJester, from: fool.id }], label: "Narr beschuldigt" });
        d.jesterBooked = true;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary" }));
      return;
    }
    if (r.give && !d.booked) {
      const sab = game.player(d.saboteur);
      ctx2.actions.append(btn(`${sab.name} verteilt ${r.give}`, async () => {
        const to = await pickPlayer(game.players.filter((p) => p.id !== sab.id), `${sab.name} verteilt ${r.give} an \u2026`);
        if (!to) return;
        game.commit(inst, "reveal", { sips: [...r.sips, { pid: to, n: r.give, from: sab.id }], events: sabEvent, label: "Doppelagent unerkannt" });
        d.booked = true;
        ctx2.save();
        ctx2.done();
      }, { kind: "primary" }));
      return;
    }
    ctx2.actions.append(btn("Weiter", () => {
      game.commit(inst, "reveal", { sips: r.sips, events: sabEvent, label: "Doppelagent aufgel\xF6st" });
      ctx2.done();
    }, { kind: "primary" }));
  }
};

// js/mechanics/minigames.js
init_dom();
init_kit();
init_feedback();
init_config();
function scoreExplain(guessed, fouls, { team: team2 = false } = {}) {
  const C = MINIGAMES.explain;
  if (team2) return { teamSips: guessed >= C.teamTarget ? 0 : 1, give: guessed >= C.teamTarget ? guessed - C.teamTarget + 1 : 0, fouls };
  return { give: Math.min(guessed, C.maxGive), drink: fouls };
}
function scoreLies(lie, guesses) {
  const wrong = Object.entries(guesses).filter(([, g]) => g !== lie).map(([pid]) => pid);
  return { wrong, allRight: wrong.length === 0 && Object.keys(guesses).length > 0 };
}
var minigame = {
  prepare(inst, game) {
    const d = inst.data;
    const rng = game.rng;
    switch (inst.card.game) {
      case "reaction":
        d.delay = Math.round(MINIGAMES.reaction.minDelayMs + rng.next() * (MINIGAMES.reaction.maxDelayMs - MINIGAMES.reaction.minDelayMs));
        break;
      case "bomb":
        d.fuse = Math.round((MINIGAMES.bomb.minSeconds + rng.next() * (MINIGAMES.bomb.maxSeconds - MINIGAMES.bomb.minSeconds)) * 1e3);
        break;
      case "explain":
      case "charade":
        d.order = rng.shuffle((inst.card.terms || []).map((_, i) => i));
        break;
      case "blitz": {
        const adult = game.s.settings.adult;
        const pool = (game.content?.cards || []).filter((c) => c.type === "quiz" && c.sub === "tf" && c.enabled !== false && (adult || c.age !== "adult"));
        d.questions = rng.shuffle(pool).slice(0, MINIGAMES.blitz.questions).map((c) => c.id);
        break;
      }
      default:
        break;
    }
  },
  view(ctx2) {
    const fn = GAMES[ctx2.inst.card.game];
    ctx2.body.prepend(h("p", { class: "badge violet" }, `Minispiel \xB7 ${MINIGAMES.names[ctx2.inst.card.game] || "Spiel"}`));
    if (!fn) {
      ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary" }));
      return;
    }
    fn(ctx2);
  }
};
var teamOf = (game, pid) => game.teams.find((t) => t.id === game.player(pid)?.teamId);
var membersOf = (game, teamId) => game.players.filter((p) => p.teamId === teamId);
var isTeamMode = (game) => game.mode.teams === "required" && game.hasTeams();
var GAMES = {
  // ---------- Reaktionsduell ----------
  reaction(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const [a, b] = inst.players.map((id) => game.player(id));
    const n = inst.card.sips || 2;
    if (!d.result) {
      ctx2.body.append(consequence(`Handy flach zwischen ${a.name} und ${b.name} legen. Erst tippen, wenn \u201EJETZT!\u201C erscheint. Wer zu fr\xFCh oder zu langsam ist, trinkt ${sipsText(n)}.`));
      ctx2.actions.append(btn("Bereit", () => reactionArena(a, b, d.delay).then((r) => {
        d.result = r;
        ctx2.save();
        ctx2.render();
      }), { kind: "primary", iconName: "bolt" }));
      return;
    }
    const loser = game.player(d.result.loser);
    const winner = game.player(d.result.winner);
    ctx2.body.append(h("div", { class: "fineprint pop" }, h("small", {}, d.result.early ? "Fehlstart!" : `${winner.name} war schneller`), h("strong", {}, d.result.early ? `${loser.name} hat zu fr\xFCh getippt` : `${d.result.ms} ms`)), consequence(`${loser.name} trinkt ${sipsText(n)}.`));
    if (!d.shown) {
      d.shown = true;
      sound("reveal");
      ctx2.save();
    }
    ctx2.actions.append(btn("Weiter", async () => {
      await penalty(ctx2, loser.id, n, { step: "reaction", events: [{ t: "duel", winner: winner.id, loser: loser.id }], label: `Reaktion: ${loser.name}` });
      ctx2.done();
    }, { kind: "primary" }));
  },
  // ---------- Tickende Bombe ----------
  bomb(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const n = inst.card.sips || 2;
    if (!d.holder) {
      ctx2.body.append(consequence(`Reihum je eine passende Antwort nennen, dann Handy weiter. Niemand wei\xDF, wann die Bombe hochgeht. Wer sie dann h\xE4lt, trinkt ${sipsText(n)}. Wiederholungen oder Z\xF6gern: Bombe sofort an den N\xE4chsten.`));
      ctx2.actions.append(btn("Z\xFCnden", () => bombRound(game, inst.players[0], d.fuse).then((pid) => {
        d.holder = pid;
        ctx2.save();
        ctx2.render();
      }), { kind: "primary", iconName: "flame" }));
      return;
    }
    const holder = game.player(d.holder);
    const team2 = isTeamMode(game) ? teamOf(game, holder.id) : null;
    ctx2.body.append(
      h("div", { class: "fineprint pop boom" }, h("small", {}, "BUMM!"), h("strong", {}, holder.name)),
      consequence(team2 ? `${team2.name} trinkt je 1, ${holder.name} zus\xE4tzlich ${sipsText(n - 1 || 1)}.` : `${holder.name} trinkt ${sipsText(n)}.`)
    );
    ctx2.actions.append(btn("Weiter", async () => {
      if (team2) {
        const sips = membersOf(game, team2.id).map((p) => ({ pid: p.id, n: p.id === holder.id ? 1 + (n - 1 || 1) : 1 }));
        game.commit(inst, "bomb", { sips, events: [{ t: "duel", loser: holder.id }], label: `Bombe: ${team2.name}` });
      } else {
        await penalty(ctx2, holder.id, n, { step: "bomb", label: `Bombe: ${holder.name}` });
      }
      ctx2.done();
    }, { kind: "primary" }));
  },
  // ---------- Erklären (Tabu) und Pantomime ----------
  explain(ctx2) {
    explainLike(ctx2, false);
  },
  charade(ctx2) {
    explainLike(ctx2, true);
  },
  // ---------- Blitzrunde ----------
  blitz(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    const C = MINIGAMES.blitz;
    const qs = (d.questions || []).map((id) => game.content.byId.get(id)).filter(Boolean);
    if (!qs.length) {
      ctx2.body.append(h("p", {}, "Keine Blitzfragen verf\xFCgbar."));
      ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary" }));
      return;
    }
    if (!d.result) {
      ctx2.body.append(consequence(`${p.name}: ${C.seconds} Sekunden, ${qs.length} Fragen, nur Richtig oder Falsch. Jede falsche oder verpasste Antwort: 1 Schluck (h\xF6chstens ${C.maxSips}). Ab ${C.giveFrom} richtigen verteilst du ${C.give}.`));
      ctx2.actions.append(btn("Los!", () => blitzRound(p, qs, C.seconds).then((r) => {
        d.result = r;
        ctx2.save();
        ctx2.render();
      }), { kind: "primary", iconName: "timer" }));
      return;
    }
    const { right, total } = d.result;
    const wrong = Math.min(C.maxSips, total - right);
    ctx2.body.append(
      h("div", { class: "fineprint pop" }, h("small", {}, "Ergebnis"), h("strong", {}, `${right} von ${total} richtig`)),
      consequence(`${wrong ? `${p.name} trinkt ${sipsText(wrong)}.` : "Fehlerfrei!"}${right >= C.giveFrom ? ` ${p.name} verteilt ${C.give}.` : ""}`)
    );
    ctx2.actions.append(btn("Weiter", async () => {
      let to = null;
      if (right >= C.giveFrom) to = await pickPlayer(game.players.filter((x) => x.id !== p.id), `${p.name} verteilt ${C.give} an \u2026`);
      const sips = [];
      if (wrong) sips.push({ pid: p.id, n: wrong });
      if (to) sips.push({ pid: to, n: C.give, from: p.id });
      game.commit(inst, "blitz", { sips, events: (d.result.answers || []).map((ok) => ({ t: "quiz", pid: p.id, correct: ok })), label: `Blitzrunde ${p.name}: ${right}/${total}` });
      ctx2.done();
    }, { kind: "primary" }));
  },
  // ---------- Zwei Wahrheiten, eine Lüge ----------
  lies(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const p = game.player(inst.players[0]);
    const others = game.players.filter((x) => x.id !== p.id);
    const n = inst.card.sips || 1;
    if (!d.lie) {
      ctx2.body.append(consequence(`${p.name} erz\xE4hlt drei kurze Aussagen, eine davon gelogen. Vorher geheim festlegen, welche die L\xFCge ist.`));
      ctx2.actions.append(btn(`${p.name} legt die L\xFCge fest`, () => secret(p, "Welche deiner Aussagen ist gelogen?", (box, close) => {
        box.append(h("p", {}, "Merke dir die Reihenfolge, in der du erz\xE4hlst."), h("div", { class: "row" }, [1, 2, 3].map((i) => btn(`Aussage ${i}`, () => {
          d.lie = i;
          ctx2.save();
          close();
          ctx2.render();
        }, { kind: "primary", cls: "big-num" }))));
      }), { kind: "primary", iconName: "lock" }));
      return;
    }
    d.guesses || (d.guesses = {});
    if (!d.revealed) {
      ctx2.hideText?.(`${p.name} erz\xE4hlt jetzt drei Aussagen. Alle anderen tippen, welche gelogen ist.`);
      const list = h("div", { class: "stack lies-grid" });
      for (const o of others) {
        list.append(h(
          "div",
          { class: "row lies-row" },
          playerTag(o),
          h("span", { class: "grow" }),
          [1, 2, 3].map((i) => h("button", { type: "button", class: `chip pick ${d.guesses[o.id] === i ? "on" : ""}`, onclick: () => {
            d.guesses[o.id] = i;
            ctx2.save();
            ctx2.render();
          } }, String(i)))
        ));
      }
      ctx2.body.append(list);
      const all = others.every((o) => d.guesses[o.id]);
      ctx2.actions.append(btn(all ? "Aufl\xF6sen" : `Noch ${others.filter((o) => !d.guesses[o.id]).length} Tipps`, () => {
        d.revealed = true;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", disabled: !all }));
      return;
    }
    const r = scoreLies(d.lie, d.guesses);
    ctx2.body.append(
      h("div", { class: "fineprint pop" }, h("small", {}, "Die L\xFCge war"), h("strong", {}, `Aussage ${d.lie}`)),
      consequence(r.allRight ? `Alle haben es durchschaut: ${p.name} trinkt ${sipsText(n + 1)}.` : `Reingefallen: ${r.wrong.map((id) => game.player(id).name).join(", ")} trinken je ${sipsText(n)}.`)
    );
    if (!d.shown) {
      d.shown = true;
      sound("reveal");
      ctx2.save();
    }
    ctx2.actions.append(btn("Weiter", () => {
      const sips = r.allRight ? [{ pid: p.id, n: n + 1 }] : r.wrong.map((pid) => ({ pid, n }));
      game.commit(inst, "lies", { sips, label: `L\xFCge von ${p.name}` });
      ctx2.done();
    }, { kind: "primary" }));
  }
};
function explainLike(ctx2, charade) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const p = game.player(inst.players[0]);
  const C = MINIGAMES.explain;
  const team2 = isTeamMode(game) ? teamOf(game, p.id) : null;
  const seconds = inst.card.timer || C.seconds;
  if (!d.result) {
    const how = charade ? "Nur mit Gesten, ohne Worte und Ger\xE4usche." : "Die verbotenen W\xF6rter d\xFCrfen nicht fallen, auch nicht in Teilen.";
    ctx2.body.append(consequence(team2 ? `${p.name} ${charade ? "stellt" : "erkl\xE4rt"} ${team2.name} so viele Begriffe wie m\xF6glich dar (${seconds} Sekunden). ${how} Unter ${C.teamTarget} erratenen trinkt ${team2.name} je 1. Das andere Team passt auf.` : `${p.name} ${charade ? "stellt" : "erkl\xE4rt"} so viele Begriffe wie m\xF6glich dar (${seconds} Sekunden). ${how} Pro erratenem Begriff verteilt ${p.name} 1 (h\xF6chstens ${C.maxGive}), pro Regelversto\xDF trinkt ${p.name} 1.`));
    ctx2.actions.append(btn(`${p.name} ist dran`, () => secret(p, charade ? "Pantomime: Begriffe nur f\xFCr dich" : "Erkl\xE4ren: Begriffe nur f\xFCr dich", (box, close) => {
      explainRound(box, inst.card, d.order, seconds, charade, (r) => {
        d.result = r;
        ctx2.save();
        close();
        ctx2.render();
      });
    }), { kind: "primary", iconName: charade ? "hand" : "brain" }));
    return;
  }
  const { guessed, fouls } = d.result;
  const s = scoreExplain(guessed, fouls, { team: !!team2 });
  ctx2.body.append(
    h("div", { class: "fineprint pop" }, h("small", {}, "Erraten"), h("strong", {}, String(guessed))),
    h("p", { class: "center muted small" }, `Begriffe: ${d.result.words.join(", ") || "\u2013"}`)
  );
  if (team2) {
    const members = membersOf(game, team2.id);
    const other = game.teams.find((t) => t.id !== team2.id);
    ctx2.body.append(consequence(s.teamSips ? `${team2.name} trinkt je 1.${fouls ? ` ${p.name} zus\xE4tzlich ${sipsText(fouls)} f\xFCr Regelverst\xF6\xDFe.` : ""}` : `Geschafft! ${other.name} trinkt je ${s.give}.${fouls ? ` ${p.name} trinkt ${sipsText(fouls)} f\xFCr Regelverst\xF6\xDFe.` : ""}`));
    ctx2.actions.append(btn("Weiter", () => {
      const sips = s.teamSips ? members.map((m) => ({ pid: m.id, n: 1 })) : membersOf(game, other.id).map((m) => ({ pid: m.id, n: s.give }));
      if (fouls) sips.push({ pid: p.id, n: fouls });
      game.commit(inst, "explain", { sips, events: [{ t: "draw", pid: p.id, success: !s.teamSips }], label: `${charade ? "Pantomime" : "Erkl\xE4ren"}: ${team2.name} ${guessed}` });
      ctx2.done();
    }, { kind: "primary" }));
    return;
  }
  ctx2.body.append(consequence(`${s.give ? `${p.name} verteilt ${s.give}.` : "Nichts erraten."}${s.drink ? ` ${p.name} trinkt ${sipsText(s.drink)} f\xFCr Regelverst\xF6\xDFe.` : ""}`));
  ctx2.actions.append(btn("Weiter", async () => {
    let to = null;
    if (s.give) to = await pickPlayer(game.players.filter((x) => x.id !== p.id), `${p.name} verteilt ${s.give} an \u2026`);
    if (s.give && !to) return;
    const sips = [];
    if (to) sips.push({ pid: to, n: s.give, from: p.id });
    if (s.drink) sips.push({ pid: p.id, n: s.drink });
    game.commit(inst, "explain", { sips, events: [{ t: "draw", pid: p.id, success: guessed > 0 }], label: `${charade ? "Pantomime" : "Erkl\xE4ren"}: ${p.name} ${guessed}` });
    ctx2.done();
  }, { kind: "primary" }));
}
function explainRound(box, card, order, seconds, charade, finish2) {
  const terms = (order || []).map((i) => card.terms[i]).filter(Boolean);
  let idx = 0;
  let guessed = 0;
  let fouls = 0;
  const words = [];
  const end = Date.now() + seconds * 1e3;
  const clock2 = h("div", { class: "mini-clock" });
  const termEl = h("div", { class: "mini-term" });
  const tabooEl = h("div", { class: "mini-taboo" });
  const score = h("p", { class: "muted small center" });
  const show = () => {
    const t = terms[idx];
    if (!t) return stop();
    termEl.textContent = typeof t === "string" ? t : t.term;
    clear(tabooEl);
    if (!charade && t.taboo?.length) tabooEl.append(h("small", {}, "Verboten:"), ...t.taboo.map((w) => h("span", {}, w)));
    score.textContent = `Erraten: ${guessed} \xB7 Verst\xF6\xDFe: ${fouls}`;
  };
  const next = (kind) => {
    const t = terms[idx];
    if (!t) return;
    if (kind === "ok") {
      guessed++;
      words.push(typeof t === "string" ? t : t.term);
      sound("good");
    }
    if (kind === "foul") {
      fouls++;
      sound("bad");
    }
    idx++;
    show();
  };
  let timer2 = null;
  let stopped = false;
  function stop() {
    if (stopped) return;
    stopped = true;
    clearInterval(timer2);
    vibrate([100, 50, 100]);
    finish2({ guessed, fouls, words });
  }
  const tick = () => {
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1e3));
    clock2.textContent = `${left}`;
    clock2.classList.toggle("hot", left <= 10);
    if (left <= 0) stop();
  };
  box.append(
    clock2,
    termEl,
    tabooEl,
    score,
    h(
      "div",
      { class: "row" },
      btn("Erraten", () => next("ok"), { kind: "primary", iconName: "check", lock: 250 }),
      btn("Weiter", () => next("skip"), { kind: "secondary", lock: 250 })
    ),
    btn(charade ? "Geredet / Ger\xE4usch" : "Verbotenes Wort", () => next("foul"), { kind: "danger", lock: 250 }),
    btn("Runde beenden", () => stop(), { kind: "ghost" })
  );
  show();
  tick();
  timer2 = setInterval(() => {
    if (!box.isConnected) {
      stopped = true;
      clearInterval(timer2);
      return;
    }
    tick();
  }, 250);
}
function reactionArena(a, b, delay) {
  return new Promise((resolve) => {
    let go = false;
    let goAt = 0;
    let done = false;
    const half = (p, flip) => h("button", { type: "button", class: `react-half ${flip ? "flip" : ""}`, style: { "--pc": p.color }, "data-pid": p.id }, h("span", {}, p.name));
    const top = half(b, true);
    const bottom = half(a, false);
    const signal = h("div", { class: "react-signal" }, "Warten \u2026");
    const wrap = h("div", { class: "overlay react-overlay", role: "dialog", "aria-modal": "true", "data-public": "" }, top, signal, bottom);
    const finish2 = (r) => {
      if (done) return;
      done = true;
      clearTimeout(t);
      setTimeout(() => {
        wrap.remove();
        resolve(r);
      }, 700);
    };
    const tap = (p, other) => (e) => {
      e.preventDefault();
      if (done) return;
      if (!go) {
        signal.textContent = `Fehlstart: ${p.name}`;
        return finish2({ winner: other.id, loser: p.id, early: true, ms: 0 });
      }
      signal.textContent = `${p.name} gewinnt!`;
      finish2({ winner: p.id, loser: other.id, early: false, ms: Math.round(performance.now() - goAt) });
    };
    for (const ev of ["pointerdown", "click"]) {
      top.addEventListener(ev, tap(b, a));
      bottom.addEventListener(ev, tap(a, b));
    }
    const t = setTimeout(() => {
      go = true;
      goAt = performance.now();
      wrap.classList.add("go");
      signal.textContent = "JETZT!";
      vibrate(60);
    }, delay);
    document.body.append(wrap);
  });
}
function bombRound(game, startPid, fuseMs) {
  return new Promise((resolve) => {
    const order = game.players.map((p) => p.id);
    let i = Math.max(0, order.indexOf(startPid));
    const name = h("h1", {}, game.player(order[i]).name);
    const fuse = h("div", { class: "bomb-fuse" });
    const passBtn = btn("Genannt, weitergeben", () => {
      i = (i + 1) % order.length;
      name.textContent = game.player(order[i]).name;
      sound("tick");
      vibrate(20);
    }, { kind: "primary", cls: "btn-hero", lock: 300 });
    const wrap = h(
      "div",
      { class: "overlay bomb-overlay", role: "dialog", "aria-modal": "true", "data-public": "" },
      h("div", { class: "secret-cover" }, h("div", { class: "bomb" }, fuse), h("p", { class: "muted" }, "Bombe h\xE4lt gerade"), name, passBtn)
    );
    document.body.append(wrap);
    setTimeout(() => {
      sound("bad");
      vibrate([200, 80, 200]);
      wrap.classList.add("boom");
      passBtn.disabled = true;
      setTimeout(() => {
        wrap.remove();
        resolve(order[i]);
      }, 900);
    }, fuseMs);
  });
}
function blitzRound(p, qs, seconds) {
  return new Promise((resolve) => {
    let i = 0;
    let right = 0;
    const answers = [];
    const end = Date.now() + seconds * 1e3;
    const clock2 = h("div", { class: "mini-clock" });
    const q = h("p", { class: "mini-q" });
    const count = h("p", { class: "muted small" });
    let done = false;
    const finish2 = () => {
      if (done) return;
      done = true;
      clearInterval(t);
      wrap.remove();
      resolve({ right, total: qs.length, answers });
    };
    const show = () => {
      if (i >= qs.length) return finish2();
      q.textContent = qs[i].text;
      count.textContent = `Frage ${i + 1} von ${qs.length}`;
    };
    const answer = (idx) => {
      if (done) return;
      const ok = qs[i].answer === idx;
      answers.push(ok);
      if (ok) {
        right++;
        sound("good");
      } else {
        sound("bad");
        vibrate(40);
      }
      i++;
      show();
    };
    const wrap = h(
      "div",
      { class: "overlay blitz-overlay", role: "dialog", "aria-modal": "true", "data-public": "" },
      h(
        "div",
        { class: "sheet stack" },
        h("div", { class: "row" }, h("strong", { class: "grow" }, `Blitzrunde: ${p.name}`), clock2),
        count,
        q,
        h("div", { class: "row" }, btn("Richtig", () => answer(0), { kind: "primary", lock: 200 }), btn("Falsch", () => answer(1), { kind: "secondary", lock: 200 }))
      )
    );
    const tick = () => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1e3));
      clock2.textContent = String(left);
      clock2.classList.toggle("hot", left <= 5);
      if (left <= 0) finish2();
    };
    const t = setInterval(tick, 200);
    tick();
    show();
    document.body.append(wrap);
  });
}

// js/mechanics/allquiz.js
init_dom();
init_kit();
init_feedback();
init_host();
init_secretBridge();
init_config();
var running = /* @__PURE__ */ new Map();
function pickQuestion(cards, used, rng, settings = {}) {
  const pool = cards.filter((c) => c.type === "quiz" && c.enabled && ["mc", "tf", "estimate"].includes(c.sub) && (c.cat === "knowledge" || c.cat === "dumb") && (c.age !== "adult" || settings.adult) && !used.includes(c.id));
  const list = pool.length ? pool : cards.filter((c) => c.type === "quiz" && c.enabled && ["mc", "tf", "estimate"].includes(c.sub));
  return list.length ? rng.pick(list) : null;
}
function scoreAllQuiz(q, participants, answers) {
  const n = q.sips || 1;
  const out = { correctIds: [], wrongIds: [], missingIds: [], fastest: null, closest: [], sips: [], events: [] };
  const given = participants.filter((pid) => answers[pid] && answers[pid].a !== null && answers[pid].a !== void 0 && answers[pid].a !== "");
  out.missingIds = participants.filter((pid) => !given.includes(pid));
  if (q.sub === "estimate") {
    const dist = (pid) => Math.abs(Number(String(answers[pid].a).replace(",", ".")) - q.answer);
    const valid = given.filter((pid) => Number.isFinite(dist(pid)));
    const best = valid.length ? Math.min(...valid.map(dist)) : null;
    out.closest = valid.filter((pid) => dist(pid) === best);
    out.correctIds = out.closest.slice();
    out.wrongIds = given.filter((pid) => !out.closest.includes(pid));
  } else {
    out.correctIds = given.filter((pid) => Number(answers[pid].a) === q.answer);
    out.wrongIds = given.filter((pid) => !out.correctIds.includes(pid));
  }
  const fast = out.correctIds.filter((pid) => Number.isFinite(answers[pid]?.ms)).sort((a, b) => answers[a].ms - answers[b].ms);
  out.fastest = fast[0] || null;
  for (const pid of [...out.wrongIds, ...out.missingIds]) out.sips.push({ pid, n });
  for (const pid of given) out.events.push({ t: "quiz", pid, correct: out.correctIds.includes(pid), ms: answers[pid].ms ?? null, difficulty: q.difficulty || 3 });
  return out;
}
var allquiz = {
  prepare(inst, game) {
    var _a;
    (_a = game.s).allquizUsed || (_a.allquizUsed = []);
    const q = pickQuestion(game.content.cards, game.s.allquizUsed, game.rng, game.s.settings);
    if (!q) return;
    game.s.allquizUsed.push(q.id);
    inst.data.q = { id: q.id, sub: q.sub, text: q.text, options: q.options, answer: q.answer, tolerance: q.tolerance, unit: q.unit || "", explain: q.explain || "", difficulty: q.difficulty, sips: Math.max(inst.card.sips || 1, wrongSips(q)) };
  },
  view(ctx2) {
    const { inst, game } = ctx2;
    const d = inst.data;
    const q = d.q;
    ctx2.body.prepend(h("p", { class: "badge gold" }, "Alle gegen die Frage"));
    if (!q) {
      ctx2.body.append(h("p", { class: "muted center" }, "Keine passende Frage gefunden."));
      ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary" }));
      return;
    }
    if (!d.started) {
      const withDevice = host.playersWithDevice();
      ctx2.body.append(
        consequence(`Alle mit eigenem Handy antworten gleichzeitig. Falsch oder keine Antwort: ${sipsText(q.sips)}.${q.sub === "estimate" ? " Sch\xE4tzfrage: Wer am n\xE4chsten dran ist, trinkt nicht." : ""}`),
        h("p", { class: "muted small center" }, `${withDevice.length} Handys verbunden.${game.s.settings.allquizNoDevice === "host" ? " Wer kein eigenes Handy hat, antwortet nacheinander auf diesem Handy." : " Wer kein eigenes Handy hat, setzt diese Runde aus."}`)
      );
      ctx2.actions.append(btn("Frage starten", () => {
        const others = game.players.filter((p) => !withDevice.includes(p.id)).map((p) => p.id);
        d.participants = game.players.map((p) => p.id).filter((id) => withDevice.includes(id) || game.s.settings.allquizNoDevice === "host");
        d.local = game.s.settings.allquizNoDevice === "host" ? others : [];
        d.answers = {};
        d.started = Date.now();
        d.deadline = d.started + (inst.card.timer || ALLQUIZ.seconds[q.sub] || ALLQUIZ.seconds.default) * 1e3;
        ctx2.save();
        ctx2.render();
      }, { kind: "primary", iconName: "bolt" }));
      return;
    }
    if (!d.result) return askView(ctx2);
    revealView(ctx2);
  }
};
function questionBlock(q, { interactive = null } = {}) {
  const wrap = h("div", { class: "aq-question" }, h("h2", { class: "aq-text" }, q.text));
  if (q.sub === "estimate") {
    if (!interactive) wrap.append(h("p", { class: "muted center" }, `Sch\xE4tzfrage${q.unit ? ` (in ${q.unit})` : ""}: Antwort aufs Handy.`));
    return wrap;
  }
  const grid = h("div", { class: `answers ${q.options.length > 2 ? "four" : "two"}` });
  q.options.forEach((o, i) => grid.append(interactive ? btn(o, () => interactive(i), { kind: "answer", cls: `a${i}` }) : h("div", { class: `btn btn-answer a${i} aq-opt` }, o)));
  wrap.append(grid);
  return wrap;
}
function askView(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const q = d.q;
  const total = Math.round((d.deadline - d.started) / 1e3);
  const finishNow = () => finish(ctx2);
  if (Date.now() >= d.deadline) return finishNow();
  ctx2.body.append(questionBlock(q), countdown(d.deadline, finishNow, { total }));
  ctx2.body.append(h("div", { class: "aq-status" }, d.participants.map((pid) => {
    const p = game.player(pid);
    if (!p) return null;
    const done = pid in d.answers;
    return h("span", { class: `chip aq-chip ${done ? "on" : ""}` }, avatar(p, "sm"), p.name, h("b", {}, done ? "\u2713" : "\u2026"));
  })));
  launch(ctx2);
  const localOpen = (d.local || []).filter((pid) => !(pid in d.answers));
  if (localOpen.length) {
    const p = game.player(localOpen[0]);
    ctx2.actions.append(btn(`${p.name} antwortet hier`, () => answerLocally(ctx2, p), { kind: "secondary", iconName: "lock" }));
  }
  ctx2.actions.append(btn("Jetzt aufl\xF6sen", finishNow, { kind: "ghost" }));
}
function record(ctx2, pid, value) {
  const d = ctx2.inst.data;
  if (d.result || pid in d.answers) return;
  d.answers[pid] = value ? { a: value.a, ms: Date.now() - d.started } : null;
  ctx2.save();
  if (d.participants.every((id) => id in d.answers)) finish(ctx2);
  else ctx2.render();
}
function answerForm(q, box, done) {
  box.append(questionBlock(q, { interactive: q.sub === "estimate" ? null : (i) => done({ a: i }) }));
  if (q.sub === "estimate") {
    const input = h("input", { type: "text", inputmode: "decimal", class: "input big", placeholder: `Deine Sch\xE4tzung${q.unit ? ` (${q.unit})` : ""}`, autocomplete: "off" });
    box.append(input, btn("Einloggen", () => {
      if (input.value.trim()) done({ a: input.value.trim().slice(0, 20) });
    }, { kind: "primary", iconName: "check" }));
  }
}
function launch(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  let run = running.get(inst.uid);
  if (!run) {
    run = { closers: /* @__PURE__ */ new Map() };
    running.set(inst.uid, run);
  }
  for (const pid of d.participants) {
    if (pid in d.answers || run.closers.has(pid) || (d.local || []).includes(pid)) continue;
    const p = game.player(pid);
    const device = p && host.deviceForPlayer(pid);
    if (!device) continue;
    run.closers.set(pid, () => {
    });
    remoteSecret(device, p, "Alle gegen die Frage", (box, close) => {
      run.closers.set(pid, close);
      const left = h("p", { class: "muted small center aq-left" });
      const upd = () => {
        left.textContent = `Noch ${Math.max(0, Math.ceil((d.deadline - Date.now()) / 1e3))} s \u2013 Antwort tippen.`;
      };
      upd();
      const iv = setInterval(() => {
        if (!box.isConnected) return clearInterval(iv);
        upd();
      }, 1e3);
      box.append(left);
      answerForm(d.q, box, (v) => {
        clearInterval(iv);
        close(v);
      });
    }, () => Promise.resolve(null), { quiet: true }).then((v) => {
      run.closers.delete(pid);
      if (v === null && !d.result && Date.now() < d.deadline) return;
      record(ctx2, pid, v);
    });
  }
}
function answerLocally(ctx2, p) {
  const d = ctx2.inst.data;
  secret(p, "Alle gegen die Frage", (box, close) => answerForm(d.q, box, (v) => close(v)), { local: true }).then((v) => record(ctx2, p.id, v));
}
function finish(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  if (d.result) return;
  stopTimers();
  const run = running.get(inst.uid);
  running.delete(inst.uid);
  d.result = scoreAllQuiz(d.q, d.participants, d.answers);
  ctx2.save();
  for (const close of run?.closers.values() || []) close(null);
  const r = d.result;
  game.commit(inst, "allquiz", { sips: r.sips, events: r.events, label: `Alle gegen die Frage: ${r.correctIds.length} richtig` });
  sound(r.correctIds.length ? "good" : "bad");
  vibrate(40);
  ctx2.render();
}
function revealView(ctx2) {
  const { inst, game } = ctx2;
  const d = inst.data;
  const q = d.q;
  const r = d.result;
  const name = (pid) => game.player(pid);
  const who = (ids) => h("div", { class: "aq-who" }, ids.map(name).filter(Boolean).map((p) => h("span", { class: "aq-name" }, avatar(p, "sm"), p.name)));
  ctx2.body.append(h("h2", { class: "aq-text" }, q.text));
  if (q.sub === "estimate") {
    const rows = d.participants.filter((pid) => d.answers[pid]).map((pid) => ({ pid, v: d.answers[pid].a, dist: Math.abs(Number(String(d.answers[pid].a).replace(",", ".")) - q.answer) })).sort((a, b) => (Number.isFinite(a.dist) ? a.dist : 1e18) - (Number.isFinite(b.dist) ? b.dist : 1e18));
    ctx2.body.append(
      h("div", { class: "solution pop ok" }, h("small", {}, "L\xF6sung"), h("strong", {}, `${q.answer}${q.unit ? ` ${q.unit}` : ""}`), q.explain ? h("p", {}, q.explain) : null),
      h("div", { class: "aq-est" }, rows.map((x) => h("div", { class: `aq-row ${r.closest.includes(x.pid) ? "win" : ""}` }, avatar(name(x.pid), "sm"), h("span", {}, name(x.pid)?.name), h("b", {}, `${x.v}${q.unit ? ` ${q.unit}` : ""}`))))
    );
  } else {
    ctx2.body.append(h("div", { class: "aq-results" }, q.options.map((o, i) => {
      const ids = d.participants.filter((pid) => d.answers[pid] && Number(d.answers[pid].a) === i);
      return h("div", { class: `aq-res ${i === q.answer ? "correct" : ""}` }, h("div", { class: "aq-opt-label" }, i === q.answer ? "\u2713 " : "", o), who(ids));
    })), q.explain ? h("p", { class: "muted center" }, q.explain) : null);
  }
  if (r.fastest) {
    const f = name(r.fastest);
    ctx2.body.append(h("p", { class: "aq-fastest pop" }, "\u26A1 Schnellste richtige Antwort: ", h("strong", {}, f?.name), ` (${(d.answers[r.fastest].ms / 1e3).toFixed(1)} s)`));
  }
  if (r.missingIds.length) ctx2.body.append(h("p", { class: "muted small center" }, `Keine Antwort: ${r.missingIds.map((id) => name(id)?.name).join(", ")}`));
  const drinkers = r.sips.map((x) => name(x.pid)?.name).filter(Boolean);
  ctx2.body.append(consequence(drinkers.length ? `${drinkers.join(", ")} ${drinkers.length > 1 ? "trinken je" : "trinkt"} ${sipsText(q.sips)}.` : "Alle richtig! Niemand trinkt."));
  ctx2.actions.append(btn("Weiter", () => ctx2.done(), { kind: "primary", iconName: "check" }));
}

// js/mechanics/index.js
var MECHANICS = {
  drink,
  task,
  give,
  duel,
  custom,
  rule,
  ruleEnd,
  opentab,
  tabSettle,
  vote,
  quiz,
  peace,
  overbook,
  smallprint,
  bid,
  gamble,
  draw,
  mole,
  couple,
  team,
  saboteur,
  minigame,
  allquiz
};

// js/core/game.js
init_config();

// js/core/rng.js
function createRng(seed = Date.now() >>> 0, onAdvance = null) {
  let s = seed >>> 0;
  const next = () => {
    s = s + 1831565813 >>> 0;
    onAdvance?.(s);
    let t = s;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  return {
    next,
    get state() {
      return s;
    },
    int(min, max) {
      return min + Math.floor(next() * (max - min + 1));
    },
    pick(arr) {
      return arr.length ? arr[Math.floor(next() * arr.length)] : void 0;
    },
    chance(p) {
      return next() < p;
    },
    shuffle(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    },
    /** Wählt ein Element nach Gewicht. items: Array, weightOf: fn → Zahl ≥ 0 */
    weighted(items, weightOf) {
      const ws = items.map((it) => Math.max(0, Number(weightOf(it)) || 0));
      const total = ws.reduce((a, b) => a + b, 0);
      if (total <= 0) return void 0;
      let r = next() * total;
      for (let i = 0; i < items.length; i++) {
        r -= ws[i];
        if (r < 0) return items[i];
      }
      return items[items.length - 1];
    }
  };
}
function newSeed() {
  try {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0];
  } catch {
    return Math.random() * 2 ** 32 >>> 0;
  }
}

// js/core/deck.js
init_config();
function frequencyFactor(settings, cat) {
  const lvl = settings?.frequencies?.[cat] || "normal";
  return FREQUENCY_LEVELS.find((f) => f.id === lvl)?.factor ?? 1;
}
function categoryWeights(mode, settings) {
  const out = {};
  let sum = 0;
  for (const [cat, w] of Object.entries(mode.weights || {})) {
    if (!CATEGORIES[cat]) continue;
    const setting = CATEGORIES[cat].setting;
    if (setting && settings && settings[setting] === false) continue;
    const v = w * frequencyFactor(settings, cat);
    if (v > 0) {
      out[cat] = v;
      sum += v;
    }
  }
  for (const k of Object.keys(out)) out[k] /= sum || 1;
  return out;
}
function isEligible(card, ctx2) {
  const { playerCount, settings, mode, activeRuleIds = [], hasTeams = false, device = "single" } = ctx2;
  if (!card.enabled) return false;
  if (playerCount < card.minPlayers || playerCount > card.maxPlayers) return false;
  if (card.needs > playerCount) return false;
  if (card.devices.includes("multi")) {
    if ((ctx2.devicePlayers || 0) < ALLQUIZ.minDevicePlayers) return false;
  } else if (!card.devices.includes(device) && !card.devices.includes("all")) return false;
  if (card.modes && !card.modes.includes(mode.id)) return false;
  if (mode.onlyCustomCards && !card.custom) return false;
  if (!(card.cat in (mode.weights || {}))) return false;
  if (frequencyFactor(settings, card.cat) === 0) return false;
  const catSetting = CATEGORIES[card.cat]?.setting;
  if (catSetting && settings[catSetting] === false) return false;
  if (card.age === "adult" && !settings.adult) return false;
  if (card.humor === "dark" && !settings.darkHumor) return false;
  if (card.personal && !settings.personal) return false;
  if (card.movement && !settings.movement) return false;
  if (card.photo && !settings.ownImages) return false;
  if (card.needsTeams && !hasTeams) return false;
  if (card.type === "quiz" && settings.difficulty && Math.abs(card.difficulty - settings.difficulty) > 0) return false;
  if (card.exclude?.some((r) => activeRuleIds.includes(r))) return false;
  if (card.type === "gamble" && card.sub === "wheel" && !settings.wheel) return false;
  if (card.type === "rule") {
    if (activeRuleIds.length >= RULES.maxActive) return false;
    if (activeRuleIds.includes(card.id)) return false;
    const conflicts = ctx2.ruleConflicts?.(card.id) || card.conflicts || [];
    if (conflicts.some((r) => activeRuleIds.includes(r))) return false;
    if ((ctx2.activeRuleConflicts || []).includes(card.id)) return false;
  }
  if (card.type === "opentab" && ctx2.openTabActive) return false;
  return true;
}
function createDeckState() {
  return { played: {}, recent: [], lastCat: null, lastType: null };
}
function drawCard(cards, deckState, ctx2, rng, forcedCats = null) {
  var _a, _b;
  const eligible = cards.filter((c) => isEligible(c, ctx2));
  if (!eligible.length) return { card: null, reason: "Keine passenden Karten f\xFCr diese Einstellungen." };
  const weights2 = categoryWeights(ctx2.mode, ctx2.settings);
  const byCat = {};
  for (const c of eligible) (byCat[_a = c.cat] || (byCat[_a] = [])).push(c);
  let cats = Object.keys(byCat).filter((c) => weights2[c] > 0 && (!forcedCats || forcedCats.includes(c)));
  if (!cats.length) cats = Object.keys(byCat).filter((c) => !forcedCats || forcedCats.includes(c));
  if (!cats.length) return { card: null, reason: "Keine passenden Karten f\xFCr diese Einstellungen." };
  const cat = rng.weighted(cats, (c) => (weights2[c] || 0.01) * (c === deckState.lastCat && cats.length > 1 ? DECK.sameCategoryPenalty : 1));
  const pool = byCat[cat];
  const played = new Set(deckState.played[cat] || []);
  let candidates = pool.filter((c) => !played.has(c.id));
  let reshuffled = false;
  if (!candidates.length) {
    deckState.played[cat] = [];
    reshuffled = true;
    const recent = new Set(deckState.recent);
    candidates = pool.filter((c) => !recent.has(c.id));
    if (!candidates.length) candidates = pool.filter((c) => c.id !== deckState.recent[deckState.recent.length - 1]);
    if (!candidates.length) candidates = pool;
  }
  const card = rng.weighted(candidates, (c) => c.weight * (c.type === deckState.lastType && candidates.length > 1 ? DECK.sameTypePenalty : 1));
  ((_b = deckState.played)[cat] || (_b[cat] = [])).push(card.id);
  deckState.recent.push(card.id);
  if (deckState.recent.length > DECK.recentCardMemory) deckState.recent.shift();
  deckState.lastCat = cat;
  deckState.lastType = card.type;
  return { card, reshuffled };
}
function createPickState(players) {
  const counts = {};
  players.forEach((p) => counts[p.id] = 0);
  return { counts, recent: [], pairs: {} };
}
var pairKey = (a, b) => [a, b].sort().join("|");
function pickPlayers(players, n, pickState, rng, { pool = null } = {}) {
  const available = (pool || players).slice();
  if (n > available.length) return null;
  const counts = pickState.counts;
  available.forEach((p) => {
    var _a;
    return counts[_a = p.id] ?? (counts[_a] = 0);
  });
  const min = Math.min(...available.map((p) => counts[p.id]));
  const recentSet = new Set(pickState.recent.slice(-DECK.playerRecencyWindow).flat());
  const chosen = [];
  for (let i = 0; i < n; i++) {
    const rest = available.filter((p) => !chosen.includes(p));
    const pick = rng.weighted(rest, (p) => {
      let w = 1 / (1 + counts[p.id] - min) ** 2;
      if (recentSet.has(p.id) && rest.length > n) w *= 0.15;
      for (const c of chosen) w *= Math.pow(DECK.pairRepeatPenalty, pickState.pairs[pairKey(p.id, c.id)] || 0);
      return w;
    });
    chosen.push(pick);
  }
  chosen.forEach((p) => counts[p.id]++);
  for (let i = 0; i < chosen.length; i++)
    for (let j = i + 1; j < chosen.length; j++) {
      const k = pairKey(chosen[i].id, chosen[j].id);
      pickState.pairs[k] = (pickState.pairs[k] || 0) + 1;
    }
  pickState.recent.push(chosen.map((p) => p.id));
  if (pickState.recent.length > 10) pickState.recent.shift();
  return chosen;
}

// js/core/game.js
init_ledger();
init_events();

// js/core/errors.js
var GameError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "GameError";
  }
};
var listeners2 = /* @__PURE__ */ new Set();
function onError(fn) {
  listeners2.add(fn);
  return () => listeners2.delete(fn);
}
function reportError(err) {
  const friendly = err instanceof GameError ? err.message : "Da ist etwas schiefgelaufen. Das Spiel l\xE4uft weiter.";
  if (!(err instanceof GameError)) console.error("[Geht auf dich!]", err);
  listeners2.forEach((fn) => fn(friendly, err));
  return friendly;
}

// js/core/players.js
init_config();
var idCounter = 0;
function makeId(prefix = "p") {
  idCounter = (idCounter + 1) % 1e6;
  return `${prefix}${Date.now().toString(36)}${idCounter.toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;
}
function cleanName(name) {
  return String(name ?? "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, PLAYERS.nameMaxLength);
}
function createPlayer(name, index = 0, extra = {}) {
  const n = cleanName(name);
  if (!n) throw new GameError("Bitte einen Namen eingeben.");
  return {
    id: extra.id || makeId("p"),
    name: n,
    color: extra.color || PLAYERS.colors[index % PLAYERS.colors.length],
    avatar: extra.avatar || PLAYERS.avatars[index % PLAYERS.avatars.length],
    photo: extra.photo || null,
    // dataURL, nur lokal und nur für diese Partie
    teamId: extra.teamId ?? null
  };
}
function addPlayer(players, name, extra = {}) {
  if (players.length >= PLAYERS.max) throw new GameError(`Maximal ${PLAYERS.max} Spieler.`);
  const n = cleanName(name);
  if (players.some((p) => p.name.toLowerCase() === n.toLowerCase())) {
    throw new GameError(`\u201E${n}\u201C spielt schon mit.`);
  }
  const used = new Set(players.map((p) => p.color));
  const color = extra.color || PLAYERS.colors.find((c) => !used.has(c)) || PLAYERS.colors[players.length % PLAYERS.colors.length];
  return [...players, createPlayer(n, players.length, { ...extra, color })];
}
function removePlayer(players, id) {
  return players.filter((p) => p.id !== id);
}
function renamePlayer(players, id, name) {
  const n = cleanName(name);
  if (!n) throw new GameError("Name darf nicht leer sein.");
  if (players.some((p) => p.id !== id && p.name.toLowerCase() === n.toLowerCase())) {
    throw new GameError(`\u201E${n}\u201C gibt es schon.`);
  }
  return players.map((p) => p.id === id ? { ...p, name: n } : p);
}
function updatePlayer(players, id, patch) {
  return players.map((p) => p.id === id ? { ...p, ...patch } : p);
}
function createTeams(names = TEAMS.defaultNames) {
  return names.slice(0, TEAMS.maxTeams).map((name, i) => ({ id: `t${i + 1}`, name, color: i === 0 ? "#FF4757" : "#4DA3FF" }));
}
function autoAssignTeams(players, teams, rng) {
  const shuffled = rng.shuffle(players);
  return shuffled.map((p, i) => ({ ...p, teamId: teams[i % teams.length].id })).sort((a, b) => players.indexOf(players.find((x) => x.id === a.id)) - players.indexOf(players.find((x) => x.id === b.id)));
}
function teamMembers(players, teamId) {
  return players.filter((p) => p.teamId === teamId);
}
function validateTeams(players, teams) {
  if (teams.length < 2) return { ok: false, reason: "Es werden zwei Teams ben\xF6tigt." };
  for (const t of teams) {
    const n = teamMembers(players, t.id).length;
    if (n < 2) return { ok: false, reason: `${t.name} braucht mindestens 2 Spieler.` };
  }
  if (players.some((p) => !teams.some((t) => t.id === p.teamId))) {
    return { ok: false, reason: "Nicht alle Spieler sind einem Team zugeordnet." };
  }
  const sizes = teams.map((t) => teamMembers(players, t.id).length);
  if (Math.max(...sizes) - Math.min(...sizes) > 1) {
    return { ok: false, reason: "Die Teams d\xFCrfen sich h\xF6chstens um eine Person unterscheiden." };
  }
  return { ok: true };
}

// js/core/game.js
var STATE_VERSION = 1;
function sipStrengthOf(settings = {}) {
  const legacy = settings.sipMultiplier === 2 && (!settings.sipStrength || settings.sipStrength === "normal");
  const id = legacy ? "strong" : settings.sipStrength || "normal";
  return SIP_STRENGTHS.find((x) => x.id === id) || SIP_STRENGTHS.find((x) => x.id === "normal");
}
function scaleSips(n, factor) {
  if (!n || n < 0 || factor === 1) return n;
  return Math.max(1, Math.ceil(n * factor));
}
function createGameState({ players, teams = [], mode, settings, seed = newSeed(), now = Date.now() }) {
  if (players.length < Math.max(PLAYERS.min, mode.minPlayers)) throw new GameError(`${mode.name} braucht mindestens ${mode.minPlayers} Spieler.`);
  if (players.length > Math.min(PLAYERS.max, mode.maxPlayers)) throw new GameError(`${mode.name} erlaubt h\xF6chstens ${mode.maxPlayers} Spieler.`);
  const dur = DURATIONS.find((d) => d.id === settings.duration);
  return {
    v: STATE_VERSION,
    id: `g${now.toString(36)}`,
    modeId: mode.id,
    players: players.map((p) => ({ ...p })),
    teams: mode.teams === "none" ? [] : teams.map((t) => ({ ...t })),
    settings: { ...settings },
    device: "single",
    startedAt: now,
    endsAt: dur?.minutes ? now + dur.minutes * 6e4 : null,
    pausedAt: null,
    round: 0,
    rngState: seed >>> 0,
    deck: createDeckState(),
    pick: createPickState(players),
    current: null,
    log: [],
    rules: [],
    openTab: null,
    queue: [],
    injects: [],
    wheelSpins: {},
    quizAsked: {},
    teamTurn: 0,
    teamTurns: {},
    uid: 0,
    finished: false
  };
}
var Game = class {
  /**
   * @param state  Spielzustand (createGameState oder gespeicherter Stand)
   * @param content { cards, conflicts } aus js/core/content.js
   * @param modes  Registrierung aus js/modes/index.js
   * @param mechanics Registrierung aus js/mechanics/index.js (nur prepare-Funktionen werden hier genutzt)
   */
  constructor(state, content, modes, mechanics = {}) {
    this.s = state;
    this.content = content;
    this.mode = modes.get(state.modeId);
    if (!this.mode) throw new GameError("Unbekannter Spielmodus.");
    this.mechanics = mechanics;
    this.rng = createRng(state.rngState, (v) => this.s.rngState = v);
    this.devicePlayerIds = () => [];
  }
  // ---------- Hilfen ----------
  get players() {
    return this.s.players;
  }
  get teams() {
    return this.s.teams;
  }
  player(id) {
    return this.s.players.find((p) => p.id === id);
  }
  saveRng() {
    this.s.rngState = this.rng.state;
  }
  newUid(prefix = "c") {
    this.s.uid++;
    return `${prefix}${this.s.uid}`;
  }
  hasTeams() {
    return this.s.teams.length >= 2 && this.s.players.every((p) => this.s.teams.some((t) => t.id === p.teamId));
  }
  eligibilityContext() {
    return {
      playerCount: this.s.players.length,
      settings: this.s.settings,
      mode: this.mode,
      activeRuleIds: this.s.rules.map((r) => r.ruleId),
      activeRuleConflicts: this.s.rules.flatMap((r) => this.content.conflicts(r.ruleId)),
      ruleConflicts: this.content.conflicts,
      hasTeams: this.hasTeams(),
      device: this.s.device,
      devicePlayers: this.devicePlayerIds().length,
      openTabActive: !!this.s.openTab
    };
  }
  // ---------- Spielende ----------
  remainingMs(now = Date.now()) {
    if (!this.s.endsAt) return null;
    const ref = this.s.pausedAt ?? now;
    return Math.max(0, this.s.endsAt - ref);
  }
  isOver(now = Date.now()) {
    if (this.s.finished) return true;
    const custom2 = this.mode.isOver?.(this, now);
    if (custom2 !== void 0 && custom2 !== null) return custom2;
    return this.defaultOver(now);
  }
  defaultOver(now = Date.now()) {
    const st = this.s.settings;
    if (st.duration === "cards") return this.s.round >= (st.cardLimit || 50);
    if (st.duration === "unlimited") return false;
    return this.s.endsAt != null && this.remainingMs(now) <= 0;
  }
  pause(now = Date.now()) {
    if (!this.s.pausedAt) this.s.pausedAt = now;
  }
  resume(now = Date.now()) {
    if (this.s.pausedAt) {
      if (this.s.endsAt) this.s.endsAt += now - this.s.pausedAt;
      this.s.pausedAt = null;
    }
  }
  finish() {
    this.s.finished = true;
    this.s.current = null;
    emit("game:finished", this);
  }
  // ---------- Kartenablauf ----------
  /** Schließt die aktuelle Karte ab und zieht die nächste. Gibt die neue Karteninstanz oder null (Spielende) zurück. */
  next(now = Date.now()) {
    if (this.s.finished) return null;
    const prev = this.s.current;
    if (prev && prev.regular) this.afterRegularCard();
    this.s.current = null;
    if (this.s.queue.length) {
      this.s.current = this.s.queue.shift();
      this.saveRng();
      return this.s.current;
    }
    if (this.isOver(now)) {
      this.finish();
      return null;
    }
    const forcedCats = this.mode.forcedCategories?.(this) || null;
    const { card, reason } = drawCard(this.content.cards, this.s.deck, this.eligibilityContext(), this.rng, forcedCats);
    if (!card) {
      this.saveRng();
      throw new GameError(reason);
    }
    const inst = this.instantiate(card);
    this.s.round++;
    this.s.current = inst;
    this.saveRng();
    emit("card:drawn", inst);
    return inst;
  }
  /** Überspringt die aktuelle Karte ohne Konsequenz. */
  skip(now = Date.now()) {
    return this.next(now);
  }
  afterRegularCard() {
    for (const r of tickRules(this.s.rules)) {
      this.s.queue.push({ uid: this.newUid("r"), type: "ruleEnd", cat: "rule", rule: r, regular: false, players: [], data: {} });
    }
    if (this.s.openTab) {
      this.s.openTab.remaining--;
      if (this.s.openTab.remaining <= 0) {
        this.s.queue.push({ uid: this.newUid("t"), type: "tabSettle", cat: "general", tab: { ...this.s.openTab }, regular: false, players: [], data: {} });
        this.s.openTab = null;
      }
    }
    for (const inj of this.s.injects) inj.delay--;
    const due = this.s.injects.filter((i) => i.delay <= 0 && i.approved !== false);
    this.s.injects = this.s.injects.filter((i) => !due.includes(i));
    for (const d of due) this.s.queue.push({ uid: this.newUid("i"), type: "custom", cat: "general", text: d.text, injected: true, regular: false, players: [], card: { sips: 0 }, data: {} });
  }
  /** Erzeugt aus einer Karte eine konkrete Instanz mit Spielern und vorbereiteten (geheimen) Daten. */
  instantiate(card) {
    const inst = { uid: this.newUid("c"), cardId: card.id, type: card.type, cat: card.cat, card, regular: true, players: [], teams: [], data: {} };
    let chosen = this.mode.bindPlayers?.(card, this) || null;
    if (!chosen && card.needs > 0) chosen = pickPlayers(this.s.players, card.needs, this.s.pick, this.rng);
    inst.players = (chosen || []).map((p) => p.id);
    if (this.hasTeams()) {
      const order = this.s.teamTurn % 2 === 0 ? [0, 1] : [1, 0];
      inst.teams = order.map((i) => this.s.teams[i].id);
    }
    const random = this.rng.pick(this.s.players.filter((p) => !inst.players.includes(p.id))) || this.rng.pick(this.s.players);
    inst.randomPid = random?.id || null;
    inst.text = fillPlaceholders(card.text, {
      players: inst.players.map((id) => this.player(id)),
      random,
      teams: inst.teams.map((id) => this.s.teams.find((t) => t.id === id))
    });
    const strength = sipStrengthOf(this.s.settings);
    if (strength.mix) {
      const m = this.rng.weighted(strength.mix, (x) => x.weight);
      inst.mult = m.factor;
      inst.multLabel = m.label;
    } else {
      inst.mult = strength.factor;
      inst.multLabel = null;
    }
    inst.shot = !!this.s.settings.shots && this.rng.chance(SHOTS.chance);
    const prep = this.mechanics[card.type]?.prepare;
    if (prep) prep(inst, this);
    return inst;
  }
  // ---------- Ergebnisse ----------
  /** Bucht ein Ergebnis. step unterscheidet mehrere Ergebnisse einer Karte. Gibt false zurück, wenn bereits gebucht. */
  commit(inst, step, { sips = [], events = [], label = "" } = {}) {
    const mult = inst.mult ?? (sipStrengthOf(this.s.settings).factor || 1);
    const ok = commit(this.s.log, {
      key: `${inst.uid}:${step}`,
      cat: inst.cat,
      sips: sips.map((x) => {
        const n = scaleSips(x.n, mult);
        return inst.shot && n >= SHOTS.minSips ? { ...x, n: SHOTS.sipEquivalent, shot: true } : { ...x, n };
      }),
      events,
      label
    });
    if (ok) {
      this.rollFate(`${inst.uid}:${step}`, events);
      emit("ledger:changed", this);
    }
    return ok;
  }
  undo() {
    const e = undoLast(this.s.log);
    if (e) {
      if (this.s.fates) this.s.fates = this.s.fates.filter((f) => f.key !== e.key);
      emit("ledger:changed", this);
    }
    return e;
  }
  // ---------- Getränke-Schicksal ----------
  /** Wer verloren oder falsch geantwortet hat, bekommt mit kleiner Chance sein nächstes Getränk vorgegeben. */
  rollFate(key, events = []) {
    var _a;
    const st = this.s.settings;
    const drinks = (st.drinks || []).filter(Boolean);
    if (!st.drinkFate || !drinks.length) return [];
    const losers = /* @__PURE__ */ new Set();
    for (const ev of events) {
      if (ev.t === "quiz" && ev.correct === false) losers.add(ev.pid);
      if (ev.t === "duel" && ev.loser) losers.add(ev.loser);
      if (ev.t === "draw" && ev.success === false) losers.add(ev.pid);
    }
    (_a = this.s).fates || (_a.fates = []);
    const out = [];
    for (const pid of losers) {
      if (!this.player(pid)) continue;
      if (this.pendingFates(pid).length >= FATE.maxPending) continue;
      if (!this.rng.chance(FATE.chance)) continue;
      const f = { id: this.newUid("f"), pid, drink: this.rng.pick(drinks), key, at: Date.now(), done: false, passedFrom: null };
      this.s.fates.push(f);
      out.push(f);
    }
    this.saveRng();
    for (const f of out) emit("fate:assigned", f);
    return out;
  }
  pendingFates(pid) {
    return (this.s.fates || []).filter((f) => !f.done && (!pid || f.pid === pid));
  }
  fateDone(id) {
    const f = (this.s.fates || []).find((x) => x.id === id);
    if (f) f.done = true;
    return f;
  }
  /** Weitergeben ist einmal möglich; wer es bekommt, muss es trinken. */
  fatePass(id, toPid) {
    const f = (this.s.fates || []).find((x) => x.id === id);
    if (!f || f.passedFrom || !this.player(toPid) || toPid === f.pid) return null;
    f.passedFrom = f.pid;
    f.pid = toPid;
    return f;
  }
  totals() {
    return totals(this.s.log, this.s.players);
  }
  stats() {
    return computeStats(this.s.log, this.s.players);
  }
  // ---------- Sonderregeln ----------
  activateRule(inst) {
    const card = inst.card;
    const rule2 = activateRule(this.s.rules, card, { rng: this.rng, text: inst.text, targetPid: inst.players[0] || null });
    this.saveRng();
    return rule2;
  }
  violation(pid, ruleName = "Regelversto\xDF") {
    const key = this.newUid("v");
    return this.commit({ uid: key, cat: "rule" }, "v", { sips: [{ pid, n: 1 }], events: [{ t: "violation", pid }], label: `${this.player(pid)?.name}: ${ruleName}` });
  }
  // ---------- Offene Rechnung ----------
  openTab(inst, condition) {
    const holder = inst.players[0] || this.rng.pick(this.s.players).id;
    this.s.openTab = { holder, condition, remaining: this.rng.int(OPEN_TAB.minCards, OPEN_TAB.maxCards), uid: inst.uid };
    this.saveRng();
    return this.s.openTab;
  }
  transferTab(pid) {
    if (this.s.openTab && this.player(pid)) this.s.openTab.holder = pid;
  }
  // ---------- Geheime Karten ----------
  inject(text) {
    const t = String(text || "").replace(/[<>]/g, "").trim().slice(0, INJECT.maxLength);
    if (t.length < 5) throw new GameError("Die Karte ist zu kurz.");
    const delay = this.rng.int(INJECT.minDelay, INJECT.maxDelay);
    this.s.injects.push({ text: t, delay, approved: this.s.settings.injectApproval ? false : true, id: this.newUid("j") });
    this.saveRng();
  }
  approveInject(id, ok) {
    const i = this.s.injects.find((x) => x.id === id);
    if (!i) return;
    if (ok) i.approved = true;
    else this.s.injects = this.s.injects.filter((x) => x !== i);
  }
  // ---------- Glücksrad ----------
  section() {
    return Math.floor(this.s.round / WHEEL.sectionLength);
  }
  canSpin(pid) {
    if (!this.s.settings.wheel || this.s.players.length < 2) return false;
    const used = this.s.wheelSpins[pid]?.[this.section()] || 0;
    return used < WHEEL.spinsPerSection;
  }
  useSpin(pid) {
    var _a;
    const sec = this.section();
    (_a = this.s.wheelSpins)[pid] || (_a[pid] = {});
    this.s.wheelSpins[pid][sec] = (this.s.wheelSpins[pid][sec] || 0) + 1;
  }
  // ---------- Spieler während der Partie ----------
  addPlayer(name) {
    const n = cleanName(name);
    if (this.s.players.length >= Math.min(PLAYERS.max, this.mode.maxPlayers)) throw new GameError("Maximale Spieleranzahl erreicht.");
    if (this.s.players.some((p2) => p2.name.toLowerCase() === n.toLowerCase())) throw new GameError(`\u201E${n}\u201C spielt schon mit.`);
    const p = createPlayer(n, this.s.players.length);
    if (this.hasTeams()) {
      const sizes = this.s.teams.map((t) => this.s.players.filter((x) => x.teamId === t.id).length);
      p.teamId = this.s.teams[sizes[0] <= sizes[1] ? 0 : 1].id;
    }
    this.s.players.push(p);
    this.s.pick.counts[p.id] = Math.min(...Object.values(this.s.pick.counts), 0);
    return p;
  }
  removePlayer(id) {
    if (this.s.players.length <= Math.max(PLAYERS.min, this.mode.minPlayers)) throw new GameError(`${this.mode.name} braucht mindestens ${this.mode.minPlayers} Spieler.`);
    this.s.players = this.s.players.filter((p) => p.id !== id);
    this.s.rules = this.s.rules.filter((r) => r.targetPid !== id);
    if (this.s.openTab?.holder === id) this.s.openTab.holder = this.s.players[0].id;
    if (this.s.current?.players?.includes(id)) this.s.current = null;
  }
  // ---------- Auswertung ----------
  results() {
    const stats = this.stats();
    return this.mode.evaluate ? this.mode.evaluate(this, stats) : null;
  }
};

// js/app/main.js
init_events();
init_dom();
init_feedback();

// js/ui/wakelock.js
var want = false;
var lock = null;
async function acquire() {
  if (!want || lock || document.visibilityState !== "visible") return;
  try {
    lock = await navigator.wakeLock?.request("screen");
    lock?.addEventListener("release", () => {
      lock = null;
    });
  } catch {
    lock = null;
  }
}
document.addEventListener("visibilitychange", acquire);
function keepAwake(on2) {
  want = !!on2;
  if (want) acquire();
  else if (lock) {
    lock.release().catch(() => {
    });
    lock = null;
  }
}

// js/app/main.js
init_kit();

// js/ui/screens/menu.js
var menu_exports = {};
__export(menu_exports, {
  render: () => render,
  rulesSheet: () => rulesSheet
});
init_config();
init_dom();
init_icons();
init_store();
init_socket();
function render(root2, params, app2) {
  if (!store.settings.ageConfirmed) return ageGate(root2, app2);
  const logo = h("div", { class: "logo" });
  logo.innerHTML = logoSvg(88);
  const saved = store.data.savedGame && !store.data.savedGame.finished ? store.data.savedGame : null;
  const last = store.data.lastSetup;
  const tile = (label, sub, ic, color, onClick) => h("button", { class: "menu-tile", type: "button", style: { "--tile": color }, onclick: onClick }, icon(ic, 26), h("span", {}, label, h("br"), h("small", {}, sub)));
  const joinTile = tile("Spiel beitreten", "Eigenes Handy oder Fernseher", "phone", "var(--c-blue)", () => app2.go("join"));
  joinTile.hidden = true;
  joinTile.id = "tile-join";
  serverInfo().then((info) => {
    joinTile.hidden = !info;
  }).catch(() => {
  });
  root2.append(h(
    "div",
    { class: "screen" },
    h("header", { class: "menu-head" }, logo, h("h1", {}, APP.name), h("p", { class: "tag" }, "Das Trinkspiel f\xFCr 2 bis 10 Leute an einem Tisch.")),
    btn("Spiel starten", () => app2.go("lobby"), { kind: "primary", cls: "btn-hero", iconName: "play" }),
    saved ? btn(`Partie fortsetzen (${app2.modes.get(saved.modeId)?.name ?? "Spiel"}, Karte ${saved.round})`, () => app2.resumeGame(), { kind: "secondary", iconName: "refresh" }) : null,
    last && !saved ? btn("Schnellstart mit letzten Einstellungen", () => quickStart(app2, last), { kind: "secondary", iconName: "bolt" }) : null,
    h(
      "div",
      { class: "menu-grid" },
      joinTile,
      tile("Eigene Spielmodi", "Mischung bauen", "layers", "var(--c-violet)", () => app2.go("modes")),
      tile("Eigene Karten", "Karteneditor", "cards", "var(--c-pink)", () => app2.go("cards")),
      tile("Statistiken", "Bierdeckel & Verlauf", "chart", "var(--c-gold)", () => app2.go("stats")),
      tile("Einstellungen", "Sound, Inhalte, Daten", "settings", "var(--c-teal)", () => app2.go("settings")),
      tile("Spielregeln", "Alle Modi erkl\xE4rt", "info", "var(--c-orange)", () => rulesSheet(app2))
    ),
    h("p", { class: "foot" }, `Version ${APP.version} \xB7 Ab ${APP.minAge}. Trinkt verantwortungsvoll. Mittrinken ist freiwillig, Wasser z\xE4hlt auch.`)
  ));
}
function quickStart(app2, last) {
  try {
    const mode = app2.modes.get(last.modeId) || app2.modes.get("vorgluehen");
    const state = createGameState({ players: last.players.map((p) => ({ ...p, photo: null })), teams: last.teams || [], mode, settings: { ...store.settings } });
    app2.startGame(state);
  } catch (e) {
    reportError(e);
    app2.go("lobby");
  }
}
function ageGate(root2, app2) {
  const logo = h("div", { class: "logo" });
  logo.innerHTML = logoSvg(96);
  root2.append(h(
    "div",
    { class: "screen agegate" },
    h("header", { class: "menu-head" }, logo, h("h1", {}, APP.name)),
    h(
      "div",
      { class: "panel stack" },
      h("h2", {}, `Nur ab ${APP.minAge} Jahren`),
      h("p", {}, "Dies ist ein Trinkspiel f\xFCr Erwachsene. Jede Person entscheidet selbst, was und ob sie trinkt. Jede Karte darf \xFCbersprungen werden."),
      h("p", { class: "muted small" }, "Kein Echtgeld, keine K\xE4ufe, kein Konto. Alle Daten bleiben auf diesem Ger\xE4t."),
      btn(`Ich bin ${APP.minAge} oder \xE4lter`, () => {
        store.setSetting("ageConfirmed", true);
        app2.go("menu");
      }, { kind: "primary", iconName: "check" })
    )
  ));
}
function rulesSheet(app2) {
  sheet("Spielregeln", (body) => {
    body.append(
      h("p", {}, "Karte vorlesen, machen, weiter. Wer betroffen ist, trinkt die angezeigten Schl\xFCcke. Bei geheimen Entscheidungen wird das Handy verdeckt weitergegeben. Jede Karte darf \xFCbersprungen werden, ohne Folgen."),
      h("p", { class: "muted small" }, "Oben in der Spielansicht stehen aktive Sonderregeln (antippen = Versto\xDF melden) und der Bierdeckel der Offenen Rechnung (antippen = Besitzer wechseln). Mit \u201ER\xFCckg\xE4ngig\u201C wird die letzte Buchung zur\xFCckgenommen.")
    );
    for (const m of app2.modes.values()) {
      body.append(h(
        "div",
        { class: "panel" },
        h("h3", { style: { color: m.color } }, m.name),
        h("p", {}, m.description),
        h("ul", { class: "small muted" }, m.rules.map((r) => h("li", {}, r))),
        h("p", { class: "small muted" }, `${m.minPlayers}\u2013${m.maxPlayers} Spieler${m.teams === "required" ? " \xB7 Teams n\xF6tig" : ""}`)
      ));
    }
  }, { wide: true });
}

// js/ui/screens/lobby.js
var lobby_exports = {};
__export(lobby_exports, {
  addRemotePlayer: () => addRemotePlayer,
  advancedSettings: () => advancedSettings,
  draftPlayers: () => draftPlayers,
  parseDrinks: () => parseDrinks,
  render: () => render2,
  resetLobby: () => resetLobby
});
init_config();
init_dom();
init_kit();
init_store();

// js/ui/netPanel.js
init_dom();
init_host();
init_events();

// js/ui/qr.js
var EC_L = [
  null,
  // [Fehlerkorrektur-Bytes pro Block, Blöcke Gruppe 1, Datenbytes G1, Blöcke G2, Datenbytes G2]
  [7, 1, 19, 0, 0],
  [10, 1, 34, 0, 0],
  [15, 1, 55, 0, 0],
  [20, 1, 80, 0, 0],
  [26, 1, 108, 0, 0],
  [18, 2, 68, 0, 0],
  [20, 2, 78, 0, 0],
  [24, 2, 97, 0, 0],
  [30, 2, 116, 0, 0],
  [18, 2, 68, 2, 69]
];
var ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];
var EXP = new Array(512);
var LOG = new Array(256);
for (let i = 0, x = 1; i < 255; i++) {
  EXP[i] = x;
  LOG[x] = i;
  x <<= 1;
  if (x & 256) x ^= 285;
}
for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
var mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
function rsEncode(data2, n) {
  let gen = [1];
  for (let i = 0; i < n; i++) {
    const next = new Array(gen.length + 1).fill(0);
    gen.forEach((g, j) => {
      next[j] ^= g;
      next[j + 1] ^= mul(g, EXP[i]);
    });
    gen = next;
  }
  const res = new Array(n).fill(0);
  for (const d of data2) {
    const f = d ^ res.shift();
    res.push(0);
    for (let j = 0; j < n; j++) res[j] ^= mul(gen[j + 1], f);
  }
  return res;
}
function utf8(text) {
  return [...new TextEncoder().encode(text)];
}
function capacity(v) {
  const e = EC_L[v];
  return e[1] * e[2] + e[3] * e[4];
}
function buildCodewords(bytes, v) {
  const bits = [];
  const put = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push(val >>> i & 1);
  };
  put(4, 4);
  put(bytes.length, v < 10 ? 8 : 16);
  bytes.forEach((b) => put(b, 8));
  const cap = capacity(v) * 8;
  put(0, Math.min(4, cap - bits.length));
  while (bits.length % 8) bits.push(0);
  const data2 = [];
  for (let i = 0; i < bits.length; i += 8) data2.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad2 = 236; data2.length < capacity(v); pad2 ^= 236 ^ 17) data2.push(pad2);
  const [ecn, b1, d1, b2, d2] = EC_L[v];
  const blocks = [];
  let off = 0;
  for (let i = 0; i < b1 + b2; i++) {
    const len = i < b1 ? d1 : d2;
    const d = data2.slice(off, off + len);
    off += len;
    blocks.push({ d, e: rsEncode(d, ecn) });
  }
  const out = [];
  for (let i = 0; i < Math.max(d1, d2); i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
  for (let i = 0; i < ecn; i++) for (const b of blocks) out.push(b.e[i]);
  return out;
}
function bch(value, poly, polyBits) {
  let v = value << polyBits - 1;
  for (let i = 31; i >= polyBits - 1; i--) if (v >>> i & 1) v ^= poly << i - (polyBits - 1);
  return value << polyBits - 1 | v;
}
var MASKS = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => r * c % 2 + r * c % 3 === 0,
  (r, c) => (r * c % 2 + r * c % 3) % 2 === 0,
  (r, c) => ((r + c) % 2 + r * c % 3) % 2 === 0
];
function baseMatrix(v) {
  const n = 17 + 4 * v;
  const m = Array.from({ length: n }, () => new Array(n).fill(false));
  const fixed = Array.from({ length: n }, () => new Array(n).fill(false));
  const set = (r, c, val) => {
    m[r][c] = val;
    fixed[r][c] = true;
  };
  const finder = (r0, c0) => {
    for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
      const rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue;
      const on2 = r >= 0 && r <= 6 && c >= 0 && c <= 6 && (r === 0 || r === 6 || c === 0 || c === 6 || r >= 2 && r <= 4 && c >= 2 && c <= 4);
      set(rr, cc, on2);
    }
  };
  finder(0, 0);
  finder(0, n - 7);
  finder(n - 7, 0);
  for (let i = 8; i < n - 8; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  const al = ALIGN[v];
  for (const r of al) for (const c of al) {
    if (r < 9 && c < 9 || r < 9 && c > n - 10 || r > n - 10 && c < 9) continue;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) set(r + dr, c + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
  }
  set(n - 8, 8, true);
  for (let i = 0; i < 9; i++) {
    if (!fixed[8][i]) set(8, i, false);
    if (!fixed[i][8]) set(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    set(8, n - 1 - i, false);
    set(n - 1 - i, 8, false);
  }
  if (v >= 7) {
    const info = bch(v, 7973, 13);
    for (let i = 0; i < 18; i++) {
      const bit = (info >>> i & 1) === 1;
      set(Math.floor(i / 3), n - 11 + i % 3, bit);
      set(n - 11 + i % 3, Math.floor(i / 3), bit);
    }
  }
  return { m, fixed, n };
}
function placeFormat(m, n, mask) {
  const info = bch(1 << 3 | mask, 1335, 11) ^ 21522;
  const bit = (i) => (info >>> i & 1) === 1;
  for (let i = 0; i < 6; i++) m[i][8] = bit(i);
  m[7][8] = bit(6);
  m[8][8] = bit(7);
  m[8][7] = bit(8);
  for (let i = 9; i < 15; i++) m[8][14 - i] = bit(i);
  for (let i = 0; i < 8; i++) m[8][n - 1 - i] = bit(i);
  for (let i = 8; i < 15; i++) m[n - 15 + i][8] = bit(i);
  m[n - 8][8] = true;
}
function penalty2(m, n) {
  let p = 0;
  for (let pass = 0; pass < 2; pass++) for (let a = 0; a < n; a++) {
    let run = 1;
    for (let b = 1; b < n; b++) {
      const cur = pass ? m[b][a] : m[a][b];
      const prev = pass ? m[b - 1][a] : m[a][b - 1];
      if (cur === prev) run++;
      else {
        if (run >= 5) p += run - 2;
        run = 1;
      }
    }
    if (run >= 5) p += run - 2;
  }
  for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) {
    const x = m[r][c];
    if (x === m[r][c + 1] && x === m[r + 1][c] && x === m[r + 1][c + 1]) p += 3;
  }
  const pat = [true, false, true, true, true, false, true];
  for (let r = 0; r < n; r++) for (let c = 0; c + 7 <= n; c++) for (const pass of [0, 1]) {
    if (!pat.every((v, k) => (pass ? m[c + k][r] : m[r][c + k]) === v)) continue;
    const light = (k) => k < 0 || k >= n || !(pass ? m[k][r] : m[r][k]);
    if ([1, 2, 3, 4].every((k) => light(c - k)) || [7, 8, 9, 10].every((k) => light(c + k))) p += 40;
  }
  let dark = 0;
  m.forEach((row) => row.forEach((x) => {
    if (x) dark++;
  }));
  p += Math.floor(Math.abs(dark * 100 / (n * n) - 50) / 5) * 10;
  return p;
}
function qrMatrix(text, forceMask = null) {
  const bytes = utf8(text);
  let v = 1;
  while (v <= 10 && capacity(v) < bytes.length + (v < 10 ? 2 : 3)) v++;
  if (v > 10) throw new Error("Text zu lang f\xFCr QR-Code");
  const words = buildCodewords(bytes, v);
  const bits = words.flatMap((w) => [7, 6, 5, 4, 3, 2, 1, 0].map((i) => (w >>> i & 1) === 1));
  let best = null;
  for (let mask = 0; mask < 8; mask++) {
    if (forceMask != null && mask !== forceMask) continue;
    const { m, fixed, n } = baseMatrix(v);
    let k = 0;
    let upward = true;
    for (let col = n - 1; col > 0; col -= 2, upward = !upward) {
      if (col === 6) col--;
      for (let i = 0; i < n; i++) {
        const r = upward ? n - 1 - i : i;
        for (const c of [col, col - 1]) {
          if (fixed[r][c]) continue;
          const b = k < bits.length ? bits[k] : false;
          k++;
          m[r][c] = b !== MASKS[mask](r, c);
        }
      }
    }
    placeFormat(m, n, mask);
    const score = penalty2(m, n);
    if (!best || score < best.score) best = { m, score };
  }
  return best.m;
}
function qrSvg(text, { quiet = 4 } = {}) {
  const m = qrMatrix(text);
  const n = m.length + quiet * 2;
  let d = "";
  m.forEach((row, r) => row.forEach((on2, c) => {
    if (on2) d += `M${c + quiet} ${r + quiet}h1v1h-1z`;
  }));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR-Code"><rect width="${n}" height="${n}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

// js/ui/netPanel.js
function devicePanel(players, { title = "Ger\xE4te" } = {}) {
  const panel = h("section", { class: "panel stack net-panel", id: "net-panel" });
  const draw2 = () => {
    clear(panel).append(h("h2", {}, title));
    if (!host.available) {
      panel.append(
        h("p", {}, "Aktiv: ", h("strong", {}, "Ein Handy f\xFCr alle."), " Geheimes wird verdeckt weitergegeben."),
        btn("Mehrere Handys und Fernseher verbinden", null, { kind: "secondary", iconName: "phone", disabled: true, title: "Nur mit eigenem Spielserver" }),
        h("p", { class: "muted small" }, "Eigene Handys und Fernseheransicht funktionieren nur, wenn die App \xFCber den eigenen Spielserver l\xE4uft (auf einem PC im WLAN \u201Enpm start\u201C, siehe README). Hier ist kein Server erreichbar.")
      );
      return;
    }
    if (host.state === "off") {
      panel.append(
        h("p", {}, "Jeder kann mit dem eigenen Handy beitreten. Geheime Eingaben (Abstimmungen, Frieden oder Verrat, Rollen, Begriffe) landen dann direkt auf dem richtigen Handy. Ein Fernseher zeigt die aktuelle Karte und den Bierdeckel."),
        btn("Raum f\xFCr Handys und Fernseher \xF6ffnen", () => host.open(), { kind: "primary", iconName: "phone" }),
        h("p", { class: "muted small" }, "Wer kein eigenes Handy verbindet, spielt wie gewohnt \xFCber dieses Ger\xE4t.")
      );
      return;
    }
    if (host.state === "connecting" || !host.code) {
      panel.append(h("p", { class: "muted" }, "Verbinde mit dem Spielserver \u2026"), btn("Abbrechen", () => host.close(), { kind: "ghost" }));
      return;
    }
    const join2 = host.joinUrl();
    const tv2 = host.tvUrl();
    const qr = h("div", { class: "qr" });
    qr.innerHTML = qrSvg(join2);
    panel.append(
      h(
        "div",
        { class: "net-room" },
        qr,
        h(
          "div",
          { class: "stack" },
          h("div", { class: "tv-code" }, h("span", { class: "muted small" }, "Raumcode"), h("strong", { id: "room-code" }, host.code)),
          h("p", { class: "small" }, "Handys: QR-Code scannen oder ", h("span", { class: "break" }, join2), " \xF6ffnen."),
          copyBtn("Link f\xFCr Handys kopieren", join2)
        )
      ),
      h(
        "div",
        { class: "stack tight" },
        h("p", { class: "small" }, "Fernseher: im Browser des Fernsehers oder eines angeschlossenen Laptops \xF6ffnen:"),
        h("p", { class: "small break mono" }, tv2),
        copyBtn("Link f\xFCr Fernseher kopieren", tv2)
      )
    );
    const devs = host.devices;
    const list = h("div", { class: "stack net-devices" });
    if (!devs.length) list.append(h("p", { class: "muted small" }, "Noch kein Ger\xE4t verbunden."));
    const ps = players();
    for (const d of devs) {
      const linked = new Set(host.playersOf(d.id));
      list.append(h(
        "div",
        { class: "net-dev" },
        h(
          "div",
          { class: "row" },
          h("span", { class: `dot ${d.online ? "on" : ""}`, title: d.online ? "verbunden" : "getrennt" }),
          h("strong", {}, d.name),
          h("span", { class: "chip" }, d.role === "tv" ? "Fernseher" : "Handy"),
          h("span", { class: "grow" }),
          btn("", async () => {
            if (await confirmDialog(`${d.name} entfernen?`, "Das Ger\xE4t wird aus dem Raum geworfen.", { ok: "Entfernen", danger: true })) host.kick(d.id);
          }, { kind: "ghost", iconName: "x", title: "Ger\xE4t entfernen" })
        ),
        d.role === "player" && ps.length ? h(
          "div",
          { class: "row" },
          h("span", { class: "muted small" }, "Spielt f\xFCr:"),
          ps.map((p) => h("button", {
            type: "button",
            class: `chip pick ${linked.has(p.id) ? "on" : ""}`,
            "aria-pressed": String(linked.has(p.id)),
            onclick: () => host.link(d.id, p.id, !linked.has(p.id))
          }, p.name))
        ) : null
      ));
    }
    panel.append(
      h("h3", {}, `Verbunden (${devs.filter((d) => d.online).length})`),
      list,
      h("p", { class: "muted small" }, "Ein Handy pro Team: ein Ger\xE4t beitreten lassen und hier mehrere Spieler zuordnen. Spieler ohne eigenes Ger\xE4t geben weiter verdeckt am Gastgeber-Handy ein."),
      btn("Raum schlie\xDFen", async () => {
        if (await confirmDialog("Raum schlie\xDFen?", "Alle verbundenen Ger\xE4te werden getrennt. Das Spiel l\xE4uft auf diesem Ger\xE4t weiter.", { ok: "Schlie\xDFen", danger: true })) host.close();
      }, { kind: "ghost" })
    );
  };
  const off = on("net:changed", () => {
    if (!panel.isConnected) return off();
    draw2();
  });
  draw2();
  return panel;
}
function copyBtn(label, text) {
  return btn(label, async () => {
    try {
      await navigator.clipboard.writeText(text);
      toast("Kopiert");
    } catch {
      toast("Kopieren nicht m\xF6glich, bitte Adresse abtippen.", "error");
    }
  }, { kind: "ghost", iconName: "copy" });
}

// js/ui/screens/lobby.js
var draft = null;
var currentRedraw = null;
function draftPlayers() {
  if (!draft) initDraft();
  return draft.players;
}
function addRemotePlayer(name) {
  if (!draft) initDraft();
  try {
    draft.players = addPlayer(draft.players, name);
    if (draft.teamMode === "teams") rebalanceNewPlayer();
  } catch {
    return null;
  }
  currentRedraw?.();
  return draft.players[draft.players.length - 1];
}
function initDraft() {
  const last = store.data.lastSetup;
  draft = {
    players: (last?.players || []).map((p) => ({ ...p, photo: null })),
    teams: last?.teams?.length ? last.teams : createTeams(),
    teamMode: last?.teamMode || "solo",
    modeId: last?.modeId || "vorgluehen"
  };
}
function render2(root2, params, app2) {
  if (!draft || params.fresh) initDraft();
  if (params.keepPlayers === false) draft.players = [];
  const screen = h("div", { class: "screen" });
  root2.append(screen);
  const draw2 = () => {
    const y = window.scrollY;
    clear(screen);
    screen.append(
      h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Neues Spiel")),
      playersPanel(draw2),
      teamsPanel(draw2),
      modesPanel(app2, draw2),
      devicePanel(() => draft.players),
      durationPanel(draw2),
      advancedPanel(draw2),
      startBar(app2)
    );
    window.scrollTo(0, y);
  };
  currentRedraw = () => {
    if (screen.isConnected) draw2();
  };
  draw2();
}
function playersPanel(redraw2) {
  const input = h("input", { class: "input", id: "new-player", placeholder: "Name eingeben", maxlength: PLAYERS.nameMaxLength, autocomplete: "off", enterkeyhint: "done" });
  const add = () => {
    try {
      draft.players = addPlayer(draft.players, input.value);
      if (draft.teamMode === "teams") rebalanceNewPlayer();
      input.value = "";
      redraw2();
      document.getElementById("new-player")?.focus();
    } catch (e) {
      toast(e instanceof GameError ? e.message : "Fehler", "error");
    }
  };
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  });
  const list = h("div", { class: "player-list" });
  draft.players.forEach((p) => {
    const team2 = draft.teams.find((t) => t.id === p.teamId);
    const av = avatar(p);
    if (p.photo) Object.assign(av.style, { backgroundImage: `url(${p.photo})` }), av.textContent = "";
    list.append(h(
      "div",
      { class: "player-row fade-in", style: { "--pc": p.color } },
      av,
      h("span", { class: "name" }, p.name),
      draft.teamMode === "teams" ? h("button", { type: "button", class: "team-badge", style: { "--tc": team2?.color }, title: "Team wechseln", onclick: () => {
        toggleTeam(p.id);
        redraw2();
      } }, team2?.name || "Kein Team") : null,
      btn("", () => editPlayer(p, redraw2), { kind: "ghost", iconName: "edit", title: `${p.name} bearbeiten` }),
      btn("", () => {
        draft.players = removePlayer(draft.players, p.id);
        redraw2();
      }, { kind: "ghost", iconName: "trash", title: `${p.name} entfernen` })
    ));
  });
  return h(
    "section",
    { class: "panel stack" },
    h("h2", {}, `Spieler (${draft.players.length}/${PLAYERS.max})`),
    draft.players.length ? list : h("p", { class: "muted small" }, `Mindestens ${PLAYERS.min} Namen eintragen.`),
    draft.players.length < PLAYERS.max ? h("div", { class: "add-row" }, input, btn("", add, { kind: "primary", iconName: "plus", title: "Spieler hinzuf\xFCgen" })) : null
  );
}
function editPlayer(p, redraw2) {
  sheet(`${p.name} bearbeiten`, (body, close) => {
    const name = h("input", { class: "input", value: p.name, maxlength: PLAYERS.nameMaxLength, id: "edit-name" });
    const colors = h("div", { class: "color-row" }, PLAYERS.colors.map((c) => h("button", { type: "button", class: `color-dot ${c === p.color ? "on" : ""}`, style: { background: c }, "aria-label": `Farbe ${c}`, onclick: (e) => {
      p.color = c;
      colors.querySelectorAll(".color-dot").forEach((x) => x.classList.remove("on"));
      e.currentTarget.classList.add("on");
    } })));
    const fileInput = h("input", { type: "file", accept: "image/*", class: "sr-only", id: "photo-input" });
    const photoState = h("span", { class: "muted small" }, p.photo ? "Foto gesetzt" : "Kein Foto");
    fileInput.addEventListener("change", async () => {
      try {
        p.photo = await readImageFile(fileInput.files[0], 512);
        photoState.textContent = "Foto gesetzt";
      } catch (e) {
        toast(e.message, "error");
      }
    });
    body.append(
      field("Name", name),
      field("Farbe", colors),
      field(
        "Profilbild (optional)",
        h("div", { class: "row" }, h("label", { class: "btn btn-secondary", for: "photo-input" }, fileInput, icon("image", 20), "Bild w\xE4hlen"), p.photo ? btn("Entfernen", () => {
          p.photo = null;
          photoState.textContent = "Kein Foto";
        }, { kind: "ghost" }) : null, photoState),
        "Bleibt nur auf diesem Ger\xE4t und wird nach der Partie verworfen. Wird f\xFCr Zeichenaufgaben genutzt."
      ),
      btn("Speichern", () => {
        try {
          draft.players = renamePlayer(draft.players, p.id, name.value);
          draft.players = updatePlayer(draft.players, p.id, { color: p.color, photo: p.photo });
          close();
          redraw2();
        } catch (e) {
          toast(e.message, "error");
        }
      }, { kind: "primary" })
    );
  });
}
function rebalanceNewPlayer() {
  const p = draft.players[draft.players.length - 1];
  const sizes = draft.teams.map((t) => draft.players.filter((x) => x.teamId === t.id).length);
  p.teamId = draft.teams[sizes[0] <= sizes[1] ? 0 : 1].id;
}
function toggleTeam(pid) {
  draft.players = draft.players.map((p) => p.id === pid ? { ...p, teamId: p.teamId === draft.teams[0].id ? draft.teams[1].id : draft.teams[0].id } : p);
}
function teamsPanel(redraw2) {
  const panel = h(
    "section",
    { class: "panel stack" },
    h("h2", {}, "Spielweise"),
    segmented([{ value: "solo", label: "Jeder f\xFCr sich" }, { value: "teams", label: "Zwei Teams" }], draft.teamMode, (v) => {
      draft.teamMode = v;
      if (v === "teams" && draft.players.some((p) => !draft.teams.some((t) => t.id === p.teamId))) draft.players = autoAssignTeams(draft.players, draft.teams, createRng());
      redraw2();
    })
  );
  if (draft.teamMode === "teams") {
    draft.teams.forEach((t, i) => {
      const input = h("input", { class: "input", value: t.name, maxlength: 20, id: `team-name-${i}`, onchange: (e) => {
        t.name = e.target.value.trim().slice(0, 20) || TEAMS.defaultNames[i];
      } });
      const members = draft.players.filter((p) => p.teamId === t.id).map((p) => p.name).join(", ") || "noch niemand";
      panel.append(field(`Team ${i + 1}`, input, `Mitglieder: ${members}`));
    });
    const v = validateTeams(draft.players, draft.teams);
    panel.append(
      h("div", { class: "row" }, btn("Teams auslosen", () => {
        draft.players = autoAssignTeams(draft.players, draft.teams, createRng());
        redraw2();
      }, { kind: "secondary", iconName: "shuffle" })),
      h("p", { class: v.ok ? "muted small" : "small", style: { color: v.ok ? null : "var(--c-orange)" } }, v.ok ? "Teams passen. Zum manuellen Tauschen das Team-Schild beim Spieler antippen." : v.reason)
    );
  }
  return panel;
}
function availabilityFor(mode) {
  const teamsValid = draft.teamMode === "teams" && validateTeams(draft.players, draft.teams).ok;
  return modeAvailability(mode, { playerCount: draft.players.length, settings: store.settings, teamsValid });
}
function modesPanel(app2, redraw2) {
  const grid = h("div", { class: "mode-grid" });
  for (const m of app2.modes.values()) {
    const av = availabilityFor(m);
    const on2 = draft.modeId === m.id;
    const card = h(
      "button",
      { type: "button", class: `mode-card ${on2 ? "on" : ""} ${av.ok ? "" : "off"}`, style: { "--mc": m.color.startsWith("var(--c-multi") ? "var(--c-pink)" : m.color }, "aria-pressed": String(on2) },
      icon(m.icon, 26),
      h("strong", {}, m.name),
      h("small", {}, m.description),
      av.ok ? null : h("span", { class: "why" }, av.reason)
    );
    card.addEventListener("click", () => {
      draft.modeId = m.id;
      if (!av.ok && av.fixable === "adult") {
        sheet("Inhalte f\xFCr Erwachsene", (body, close) => {
          body.append(
            h("p", {}, "\u201ENach Mitternacht\u201C enth\xE4lt frechere, sexuelle und provokante Inhalte. Alle am Tisch sollten damit einverstanden sein."),
            btn("Aktivieren", () => {
              store.setSetting("adult", true);
              close();
              redraw2();
            }, { kind: "primary" }),
            btn("Abbrechen", () => close(), { kind: "ghost" })
          );
        });
      }
      if (!av.ok && av.fixable === "teams" && draft.teamMode !== "teams") {
        draft.teamMode = "teams";
        draft.players = autoAssignTeams(draft.players, draft.teams, createRng());
      }
      redraw2();
    });
    grid.append(card);
  }
  return h("section", { class: "panel stack" }, h("h2", {}, "Spielmodus"), grid);
}
function durationPanel(redraw2) {
  const s = store.settings;
  const panel = h(
    "section",
    { class: "panel stack" },
    h("h2", {}, "Spieldauer"),
    segmented(DURATIONS.map((d) => ({ value: d.id, label: d.label })), s.duration, (v) => {
      store.setSetting("duration", v);
      redraw2();
    })
  );
  if (s.duration === "cards") {
    panel.append(field("Anzahl Karten", h("input", { class: "input", type: "number", min: 5, max: 500, value: s.cardLimit, id: "card-limit", onchange: (e) => store.setSetting("cardLimit", clampInt(e.target.value, 5, 500, 50)) })));
  }
  if (draft.modeId === "resthirn") {
    panel.append(field("Fragen pro Spieler (Resthirn)", h("input", { class: "input", type: "number", min: 1, max: 30, value: s.quizQuestionsPerPlayer, id: "quiz-per-player", onchange: (e) => store.setSetting("quizQuestionsPerPlayer", clampInt(e.target.value, 1, 30, 5)) })));
  }
  return panel;
}
function clampInt(v, min, max, dflt) {
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : dflt;
}
function advancedSettings(redraw2) {
  const s = store.settings;
  const set = (k) => (v) => store.setSetting(k, v);
  const freq = h("div", { class: "stack" });
  for (const [cat, def] of Object.entries(CATEGORIES)) {
    if (cat === "couple") continue;
    freq.append(h(
      "div",
      { class: "freq-row" },
      h("span", { class: "small" }, def.label),
      segmented(FREQUENCY_LEVELS.map((f) => ({ value: f.id, label: f.label })), s.frequencies?.[cat] || "normal", (v) => store.update((d) => d.settings.frequencies = { ...d.settings.frequencies, [cat]: v }))
    ));
  }
  const presets = store.data.presets;
  return h(
    "div",
    { class: "stack" },
    toggle("Zeitdruck bei Quizfragen", s.timePressure, set("timePressure")),
    field("Zeitlimit Quiz", segmented(TIME_LIMITS.filter((t) => t).map((t) => ({ value: t, label: `${t} s` })), s.quizTimeLimit, (v) => store.setSetting("quizTimeLimit", Number(v)))),
    field("Schwierigkeit Quiz", segmented(DIFFICULTIES.map((d) => ({ value: d.id, label: d.label })), s.difficulty, (v) => store.setSetting("difficulty", Number(v)))),
    field("Schluckst\xE4rke", segmented(SIP_STRENGTHS.map((x) => ({ value: x.id, label: x.label })), sipStrengthOf(s).id, (v) => store.update((d) => {
      d.settings.sipStrength = v;
      delete d.settings.sipMultiplier;
    })), "Leicht = halbe Schl\xFCcke, Stark = doppelte. Gemischt w\xFCrfelt pro Karte neu (halb, normal, anderthalb oder doppelt) und zeigt es auf der Karte an."),
    drinksBlock(),
    toggle("Gl\xFCcksrad", s.wheel, set("wheel"), "Bei 2-Schluck-Strafen darf gedreht werden."),
    toggle("Extrem-Rad", s.extremeWheel, set("extremeWheel"), "Idioten-Frage falsch = Pflicht-Dreh: \xD72, \xD73, EX \u2026 kein Freispruch."),
    field("\u201EAlle gegen die Frage\u201C ohne eigenes Handy", segmented([{ value: "skip", label: "Aussetzen" }, { value: "host", label: "Am Gastgeber-Handy" }], s.allquizNoDevice || "skip", set("allquizNoDevice")), "Nur mit mehreren Handys: Wer kein eigenes Handy verbunden hat, setzt aus oder antwortet nacheinander verdeckt am Gastgeber-Handy."),
    toggle("EX-Hausregel", s.exHouseRule, set("exHouseRule"), "Nur f\xFCr einen kleinen alkoholfreien Rest. Aus = Feld z\xE4hlt 2 Schl\xFCcke."),
    toggle("Pers\xF6nliche Fragen", s.personal, set("personal")),
    toggle("Inhalte f\xFCr Erwachsene", s.adult, (v) => {
      store.setSetting("adult", v);
      redraw2?.();
    }),
    toggle("Schwarzer Humor", s.darkHumor, set("darkHumor")),
    toggle("Eigene Bilder (Zeichnen mit Fotos)", s.ownImages, set("ownImages")),
    toggle("Leichte Bewegungsaufgaben", s.movement, set("movement")),
    toggle("Geheime Karten einschleusen", s.injectCards, set("injectCards")),
    toggle("Eingeschleuste Karten erst freigeben", s.injectApproval, set("injectApproval")),
    toggle("Trinkcounter anzeigen", s.showCounter, set("showCounter")),
    h("h3", {}, "H\xE4ufigkeit der Kategorien"),
    h("p", { class: "muted small" }, "Wird automatisch auf 100 % normalisiert. \u201EAus\u201C schlie\xDFt die Kategorie komplett aus, auch bei Zufallsereignissen."),
    freq,
    h(
      "div",
      { class: "row" },
      btn("Als Zusammenstellung speichern", () => savePreset(redraw2), { kind: "secondary", iconName: "download" }),
      presets.length ? btn("Zusammenstellung laden", () => loadPreset(redraw2), { kind: "secondary", iconName: "upload" }) : null,
      btn("Alles auf Normal", () => {
        store.update((d) => d.settings.frequencies = {});
        redraw2?.();
      }, { kind: "ghost" })
    )
  );
}
function advancedPanel(redraw2) {
  const d = h("details", { class: "adv" }, h("summary", {}, "Erweiterte Einstellungen"));
  d.append(advancedSettings(redraw2));
  return d;
}
function savePreset(redraw2) {
  sheet("Zusammenstellung speichern", (body, close) => {
    const name = h("input", { class: "input", id: "preset-name", placeholder: "z. B. Nur Quatsch", maxlength: 30 });
    body.append(name, btn("Speichern", () => {
      const n = name.value.trim();
      if (!n) return;
      store.update((d) => d.presets.push({ id: `pr${Date.now().toString(36)}`, name: n, frequencies: { ...d.settings.frequencies } }));
      toast("Gespeichert");
      close();
      redraw2?.();
    }, { kind: "primary" }));
  });
}
function loadPreset(redraw2) {
  sheet("Zusammenstellungen", (body, close) => {
    const list = h("div", { class: "list" });
    const draw2 = () => {
      clear(list);
      for (const p of store.data.presets) {
        list.append(h(
          "div",
          { class: "list-row" },
          h("div", { class: "grow" }, h("strong", {}, p.name)),
          btn("Laden", () => {
            store.update((d) => d.settings.frequencies = { ...p.frequencies });
            close();
            redraw2?.();
          }, { kind: "primary" }),
          btn("", () => {
            store.update((d) => d.presets.push({ ...p, id: `pr${Date.now().toString(36)}`, name: `${p.name} (Kopie)` }));
            draw2();
          }, { kind: "ghost", iconName: "copy", title: "Duplizieren" }),
          btn("", () => renamePreset(p, draw2), { kind: "ghost", iconName: "edit", title: "Umbenennen" }),
          btn("", () => {
            store.update((d) => d.presets = d.presets.filter((x) => x.id !== p.id));
            draw2();
          }, { kind: "ghost", iconName: "trash", title: "L\xF6schen" })
        ));
      }
      if (!store.data.presets.length) list.append(h("p", { class: "empty" }, "Keine Zusammenstellungen."));
    };
    draw2();
    body.append(list);
  });
}
function renamePreset(p, redraw2) {
  sheet("Umbenennen", (body, close) => {
    const name = h("input", { class: "input", value: p.name, maxlength: 30, id: "preset-rename" });
    body.append(name, btn("Speichern", () => {
      store.update((d) => {
        const x = d.presets.find((y) => y.id === p.id);
        if (x) x.name = name.value.trim() || x.name;
      });
      close();
      redraw2();
    }, { kind: "primary" }));
  });
}
function drinksBlock() {
  const s = store.settings;
  const input = h("input", {
    class: "input",
    id: "drinks-input",
    maxlength: 240,
    autocomplete: "off",
    placeholder: "z. B. Bier, Weinschorle, J\xE4germeister, Wasser",
    value: (s.drinks || []).join(", "),
    onchange: (e) => store.update((d) => {
      d.settings.drinks = parseDrinks(e.target.value);
    })
  });
  return h(
    "div",
    { class: "stack drinks-block" },
    toggle("Getr\xE4nke-Schicksal", !!s.drinkFate, (v) => store.setSetting("drinkFate", v), "Wer falsch antwortet oder verliert, bekommt selten das n\xE4chste Getr\xE4nk vorgegeben. F\xE4llig, wenn das Glas leer ist. Einmal weitergeben ist erlaubt."),
    field("Getr\xE4nke, die da sind (mit Komma trennen)", input),
    toggle("Shot-Karten", !!s.shots, (v) => store.setSetting("shots", v), `Ab und zu wird eine Karte zur Shot-Karte: Wer ${SHOTS.minSips} oder mehr Schl\xFCcke trinken m\xFCsste, trinkt stattdessen einen Shot.`)
  );
}
function parseDrinks(text) {
  return [...new Set(String(text || "").split(/[,;\n]/).map((x) => x.replace(/[<>]/g, "").trim().slice(0, 30)).filter(Boolean))].slice(0, FATE.maxDrinks);
}
function startBar(app2) {
  const mode = app2.modes.get(draft.modeId) || app2.modes.get("vorgluehen");
  const av = availabilityFor(mode);
  const enough = draft.players.length >= PLAYERS.min;
  const reason = !enough ? `Noch ${PLAYERS.min - draft.players.length} Spieler eintragen` : !av.ok ? av.reason : null;
  return h(
    "div",
    { class: "sticky-start" },
    btn(reason ? reason : `${mode.name} starten`, () => {
      try {
        const teams = draft.teamMode === "teams" ? draft.teams : [];
        if (mode.teams === "required" || draft.teamMode === "teams") {
          const v = validateTeams(draft.players, draft.teams);
          if (!v.ok && mode.teams === "required") throw new GameError(v.reason);
        }
        const players = draft.teamMode === "teams" ? draft.players : draft.players.map((p) => ({ ...p, teamId: null }));
        const state = createGameState({ players, teams: draft.teamMode === "teams" && validateTeams(draft.players, draft.teams).ok ? teams : [], mode, settings: { ...store.settings } });
        store.update((d) => d.lastSetup = { players: draft.players.map((p) => ({ ...p, photo: null })), teams: draft.teams, teamMode: draft.teamMode, modeId: draft.modeId });
        app2.startGame(state);
      } catch (e) {
        reportError(e);
      }
    }, { kind: "primary", cls: "btn-hero", iconName: reason ? null : "play", disabled: !!reason })
  );
}
function resetLobby() {
  draft = null;
}

// js/ui/screens/game.js
var game_exports = {};
__export(game_exports, {
  pauseMenu: () => pauseMenu,
  render: () => render4
});
init_dom();
init_kit();
init_feedback();
init_config();
init_store();

// js/ui/screens/stats.js
var stats_exports = {};
__export(stats_exports, {
  coasterSheet: () => coasterSheet,
  render: () => render3
});
init_dom();
init_kit();
init_store();

// js/ui/fate.js
init_dom();
init_kit();
init_feedback();
var batch = [];
var batchTimer = null;
function announceFate(app2, f) {
  batch.push(f);
  clearTimeout(batchTimer);
  batchTimer = setTimeout(() => {
    const list = batch.filter((x) => app2.game?.player(x.pid));
    batch = [];
    if (!list.length || app2.screen !== "game") return;
    sound("reveal");
    vibrate([60, 40, 60]);
    sheet("Getr\xE4nke-Schicksal", (body, close) => {
      for (const x of list) {
        const p = app2.game.player(x.pid);
        body.append(h("div", { class: "fate-hero" }, avatar(p, list.length > 1 ? "" : "xl"), h("p", { class: "muted" }, `${p.name}, dein n\xE4chstes Getr\xE4nk ist`), h("strong", { class: "fate-drink" }, x.drink)));
      }
      body.append(
        h("p", { class: "muted small" }, "F\xE4llig, sobald das Glas leer ist. Wer es nicht trinken will, gibt es dann einmal weiter. Bis dahin steht es oben in der Leiste und im Bierdeckel am Namen."),
        btn("Alles klar", () => close(), { kind: "primary" })
      );
    }, { pub: true });
  }, 200);
}
function fateSheet(app2, pid = null) {
  const game = app2.game;
  return sheet(pid ? `Getr\xE4nke f\xFCr ${game.player(pid)?.name}` : "Vorgegebene Getr\xE4nke", (body, close) => {
    const list = h("div", { class: "stack fate-list" });
    const draw2 = () => {
      clear(list);
      const open = game.pendingFates(pid);
      if (!open.length) {
        list.append(h("p", { class: "empty" }, "Keine offenen Getr\xE4nke."));
        return;
      }
      if (open.length > 1) list.append(h("p", { class: "muted small" }, "Der Reihe nach abarbeiten: oben zuerst."));
      open.forEach((f, i) => {
        const p = game.player(f.pid);
        const from = f.passedFrom ? game.player(f.passedFrom)?.name : null;
        list.append(h(
          "div",
          { class: "fate-row" },
          h("span", { class: "fate-num" }, String(i + 1)),
          h(
            "div",
            { class: "grow" },
            h("strong", {}, f.drink),
            h("div", { class: "muted small" }, pid ? from ? `Weitergegeben von ${from}` : "Wenn das Glas leer ist" : `${p?.name}${from ? ` (von ${from})` : ""}`)
          ),
          h(
            "div",
            { class: "row tight fate-actions" },
            !f.passedFrom ? btn("Weitergeben", async () => {
              const to = await pickPlayer(game.players.filter((x) => x.id !== f.pid), `${f.drink} geht an \u2026`);
              if (!to) return;
              game.fatePass(f.id, to);
              app2.saveGame();
              toast(`${f.drink} geht an ${game.player(to).name}`);
              draw2();
            }, { kind: "ghost" }) : null,
            btn("Getrunken", () => {
              game.fateDone(f.id);
              app2.saveGame();
              draw2();
            }, { kind: "primary", iconName: "check" })
          )
        ));
      });
    };
    draw2();
    body.append(list, btn("Schlie\xDFen", () => close(), { kind: "ghost" }));
  });
}

// js/ui/screens/stats.js
init_config();
function pct(v) {
  return v == null ? "\u2013" : `${Math.round(v * 100)} %`;
}
function secs(ms) {
  return ms == null ? "\u2013" : `${(ms / 1e3).toFixed(1)} s`;
}
function coasterSheet(app2) {
  const game = app2.game;
  if (!game) return;
  sheet("Bierdeckel", (body) => {
    const stats = game.stats();
    const view = h("div", { class: "stack" });
    const tabs = segmented([{ value: "players", label: "Spieler" }, { value: "log", label: "Verlauf" }], "players", (v) => draw2(v));
    const draw2 = (tab) => {
      clear(view);
      if (tab === "log") {
        const rows = game.s.log.slice().reverse();
        view.append(rows.length ? h("div", { class: "history" }, rows.map((e) => h("div", { class: "history-row" }, h("span", {}, e.label || "Buchung"), h("b", {}, e.sips.map((s) => `${game.player(s.pid)?.name ?? "?"} ${s.n}`).join(", ") || "\u2013")))) : h("p", { class: "empty" }, "Noch nichts gebucht."));
        return;
      }
      for (const p of game.players) view.append(coaster(p, stats[p.id], game, app2));
    };
    body.append(tabs, view);
    draw2("players");
  }, { wide: true });
}
function coaster(p, s, game, app2) {
  const shots = game.s.log.reduce((a, e) => a + e.sips.filter((x) => x.pid === p.id && x.shot).length, 0);
  const fates = game.pendingFates ? game.pendingFates(p.id) : [];
  const nem = s.nemesis ? game.player(s.nemesis.pid)?.name : null;
  const items = [
    ["Verteilt", s.given],
    ["Durch Gl\xFCcksspiel gespart", s.gambleSaved],
    ["Durch Gl\xFCcksspiel extra", s.gambleExtra],
    ["Quiz richtig", s.quizRight],
    ["Quiz falsch", s.quizWrong],
    ["Antwortquote", pct(s.quizRate)],
    ["\xD8 Antwortzeit", secs(s.avgMs)],
    ["Duelle gewonnen", s.duelsWon],
    ["Duelle verloren", s.duelsLost],
    ["Abstimmungen \u201Egewonnen\u201C", s.votesWon],
    ["Regelverst\xF6\xDFe", s.violations],
    ["H\xE4ufigster Gegenspieler", nem || "\u2013"],
    ["Beste Kategorie", s.bestCategory ? CATEGORIES[s.bestCategory]?.label : "\u2013"]
  ];
  if (shots) items.unshift(["Davon Shots", `${shots} (je ${SHOTS.sipEquivalent} Schl\xFCcke)`]);
  return h(
    "div",
    { class: "coaster" },
    h(
      "div",
      { class: "coaster-head" },
      avatar(p),
      h("h3", {}, fates.length ? h("button", { type: "button", class: "name-link", title: "Vorgegebene Getr\xE4nke ansehen", onclick: () => fateSheet(app2, p.id) }, p.name, h("span", { class: "fate-dot" }, String(fates.length))) : p.name),
      h("span", { class: "sips-big" }, String(s.received)),
      h("small", { class: "muted" }, "Schl\xFCcke")
    ),
    fates.length ? h("p", { class: "small fate-line" }, `Als N\xE4chstes: ${fates.map((f) => f.drink).join(", dann ")}`) : null,
    h("div", { class: "statgrid" }, items.map(([k, v]) => h("div", { class: "stat" }, h("small", {}, k), h("b", {}, String(v)))))
  );
}
function render3(root2, params, app2) {
  var _a;
  const screen = h("div", { class: "screen" });
  root2.append(screen);
  screen.append(h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Statistiken")));
  const saved = store.data.savedGame;
  if (saved && app2.modes.get(saved.modeId)) {
    if (!app2.game) app2.resumeGameSilently?.();
    screen.append(h(
      "section",
      { class: "panel stack" },
      h("h2", {}, saved.finished ? "Letzte Partie" : "Laufende Partie"),
      h("p", { class: "muted small" }, `${app2.modes.get(saved.modeId).name} \xB7 ${saved.round} Karten \xB7 ${saved.players.length} Spieler`),
      app2.game ? btn("Bierdeckel ansehen", () => coasterSheet(app2), { kind: "secondary", iconName: "coaster" }) : null
    ));
  }
  const hist = store.data.history.slice().reverse();
  if (!hist.length) {
    screen.append(h("p", { class: "empty" }, "Noch keine beendeten Partien. Nach dem Spiel erscheinen sie hier."));
    return;
  }
  const per = {};
  for (const g of hist) for (const p of g.players) per[_a = p.name] || (per[_a] = { sips: 0, games: 0 }), per[p.name].sips += p.sips, per[p.name].games++;
  const rows = Object.entries(per).sort((a, b) => b[1].sips - a[1].sips);
  const max = Math.max(1, ...rows.map(([, v]) => v.sips));
  screen.append(h(
    "section",
    { class: "panel stack" },
    h("h2", {}, "Schl\xFCcke \xFCber alle Partien"),
    h("div", { class: "bars" }, rows.map(([name, v]) => h("div", { class: "bar-row" }, h("span", {}, name), h("span", { class: "track" }, h("i", { style: { width: `${v.sips / max * 100}%` } })), h("b", {}, String(v.sips)))))
  ));
  screen.append(h(
    "section",
    { class: "panel stack" },
    h("h2", {}, "Verlauf"),
    h("div", { class: "history" }, hist.map((g) => h(
      "div",
      { class: "history-row" },
      h("span", {}, `${new Date(g.at).toLocaleDateString("de-DE")} \xB7 ${app2.modes.get(g.modeId)?.name ?? g.modeId}`),
      h("b", {}, g.players.slice().sort((a, b) => a.sips - b.sips).map((p) => `${p.name} ${p.sips}`).join(", "))
    ))),
    btn("Verlauf l\xF6schen", () => {
      store.update((d) => d.history = []);
      app2.go("stats");
    }, { kind: "ghost", iconName: "trash" })
  ));
}

// js/ui/screens/game.js
init_host();
init_events();
var fateListener = null;
var ledgerListener = null;
function listenFate(app2) {
  fateListener?.();
  fateListener = on("fate:assigned", (f) => {
    if (app2.screen === "game") announceFate(app2, f);
  });
  ledgerListener?.();
  ledgerListener = on("ledger:changed", () => {
    const b = document.querySelector(".gfoot .undo-btn");
    if (b && app2.game) b.disabled = !app2.game.s.log.length;
  });
}
var clock = null;
var SWIPEABLE = /* @__PURE__ */ new Set(["drink", "ruleEnd"]);
function render4(root2, params, app2) {
  const game = app2.game;
  if (!game) return app2.go("menu");
  listenFate(app2);
  if (clock) clearInterval(clock);
  const wrap = h("div", { class: "game" });
  root2.append(wrap);
  document.body.style.setProperty("--mode", modeColor(game.mode));
  if (!game.s.current) {
    try {
      const c = game.next();
      app2.saveGame();
      if (!c) return app2.go("end");
    } catch (e) {
      reportError(e);
      return noCards(wrap, app2);
    }
  }
  game.resume();
  drawCard2(wrap, app2);
  clock = setInterval(() => updateMeta(wrap, game), 1e3);
}
function modeColor(mode) {
  return mode.color.includes("multi") ? "var(--c-pink)" : mode.color;
}
function noCards(wrap, app2) {
  clear(wrap).append(h(
    "div",
    { class: "gcard" },
    h("h2", {}, "Keine passenden Karten"),
    h("p", {}, "Mit diesen Einstellungen und dieser Spielerzahl gibt es keine spielbaren Karten mehr. \xC4ndere die Kategorien in den Einstellungen oder beende die Partie."),
    btn("Einstellungen \xE4ndern", () => pauseMenu(app2), { kind: "secondary" }),
    btn("Partie beenden", () => {
      app2.game.finish();
      app2.saveGame();
      app2.go("end");
    }, { kind: "primary" })
  ));
}
function timeText(game) {
  const ms = game.remainingMs();
  if (ms == null) return game.s.settings.duration === "cards" ? `${game.s.round} / ${game.s.settings.cardLimit}` : "";
  const m = Math.floor(ms / 6e4);
  const s = Math.floor(ms % 6e4 / 1e3);
  return `${m}:${String(s).padStart(2, "0")} \xFCbrig`;
}
function updateMeta(wrap, game) {
  const meta = wrap.querySelector(".meta");
  if (meta) meta.textContent = `Karte ${game.s.round}${timeText(game) ? ` \xB7 ${timeText(game)}` : ""}`;
}
function drawCard2(wrap, app2) {
  stopTimers();
  const game = app2.game;
  if (!game.s.current) {
    try {
      if (!game.next()) return app2.go("end");
      app2.saveGame();
    } catch (e) {
      reportError(e);
      return noCards(wrap, app2);
    }
  }
  const inst = game.s.current;
  clear(wrap);
  const chips = h("div", { class: "chips" });
  for (const r of game.s.rules) {
    chips.append(h("button", { type: "button", class: "chip rule", title: "Versto\xDF melden", onclick: () => reportViolation(app2, r) }, icon("bolt", 14), r.name, h("b", {}, String(r.remaining))));
  }
  if (game.s.openTab) {
    const holder = game.player(game.s.openTab.holder);
    chips.append(h("button", { type: "button", class: "chip tab", title: "Bierdeckel weitergeben", onclick: () => transferTab(app2) }, icon("coaster", 14), "Deckel: ", h("b", {}, holder?.name ?? "?")));
  }
  const pending = game.s.injects.filter((i) => i.approved === false).length;
  for (const p of game.players) {
    const n = game.pendingFates(p.id).length;
    if (n) chips.append(h("button", { type: "button", class: "chip fate", title: "Vorgegebene Getr\xE4nke ansehen", onclick: () => fateSheet(app2, p.id).then(() => redraw(app2)) }, icon("glass", 14), p.name, h("b", {}, String(n))));
  }
  if (pending) chips.append(h("button", { type: "button", class: "chip", onclick: () => approveInjects(app2) }, icon("lock", 14), `${pending} Karte${pending > 1 ? "n" : ""} freigeben`));
  wrap.append(
    h(
      "div",
      { class: "gbar" },
      btn("", () => pauseMenu(app2), { kind: "ghost", iconName: "pause", title: "Pause" }),
      h("span", { class: "mode-name" }, icon(game.mode.icon, 20), game.mode.name),
      h("span", { class: "meta" }, `Karte ${game.s.round}${timeText(game) ? ` \xB7 ${timeText(game)}` : ""}`)
    ),
    chips
  );
  const catLabel = CATEGORIES[inst.cat]?.label || "";
  const textEl = h("p", { class: "card-text" }, inst.text || inst.card?.text || "");
  const body = h("div", { class: "card-body" });
  const actions = h("div", { class: "gactions" });
  const names = h("div", { class: "row names-in" }, (inst.players || []).map((id) => game.player(id)).filter(Boolean).map(playerTag));
  const strength = inst.multLabel || (inst.mult === 0.5 ? "Halbe Schl\xFCcke" : inst.mult === 2 ? "Doppelte Schl\xFCcke" : null);
  const card = h("article", { class: "gcard card-in", "aria-live": "polite" }, h("span", { class: "cat" }, catLabel), inst.shot ? h("p", { class: "shot-note" }, `Shot-Karte: Wer hier ${SHOTS.minSips} oder mehr Schl\xFCcke trinken m\xFCsste, trinkt stattdessen einen Shot.`) : null, strength || inst.shot ? h("div", { class: "mult-badges" }, strength ? h("span", { class: `mult-badge ${inst.mult < 1 ? "low" : "high"}` }, strength) : null, inst.shot ? h("span", { class: "mult-badge shot", title: `Wer hier ${SHOTS.minSips} oder mehr Schl\xFCcke trinken m\xFCsste, trinkt stattdessen einen Shot.` }, "Shot-Karte") : null) : null, names.childNodes.length ? names : null, textEl, body);
  wrap.append(card, actions);
  const lastEntry = game.s.log[game.s.log.length - 1];
  wrap.append(h(
    "div",
    { class: "gfoot" },
    btn("R\xFCckg\xE4ngig", async () => {
      const e = game.s.log[game.s.log.length - 1];
      if (!e) return;
      if (!await confirmDialog("Letzte Buchung zur\xFCcknehmen?", e.label || "Ohne Beschreibung", { ok: "Zur\xFCcknehmen" })) return;
      game.undo();
      app2.saveGame();
      toast("Zur\xFCckgenommen");
      drawCard2(wrap, app2);
    }, { kind: "ghost", iconName: "undo", disabled: !lastEntry, title: "Letzte Buchung r\xFCckg\xE4ngig machen", cls: "undo-btn" }),
    game.s.settings.showCounter ? btn("Bierdeckel", () => coasterSheet(app2), { kind: "ghost", iconName: "coaster", title: "Bierdeckel und Spielstand" }) : null,
    game.s.settings.injectCards ? btn("", () => injectSheet(app2), { kind: "ghost", iconName: "mask", title: "Geheime Karte einschleusen" }) : null,
    btn("\xDCberspringen", () => done(), { kind: "ghost", iconName: "skip", title: "Karte \xFCberspringen" })
  ));
  let finished = false;
  const done = () => {
    if (finished) return;
    if (inst.card?.phase2?.text && !inst.data.phase2Shown) {
      inst.data.phase2Shown = true;
      app2.saveGame();
      stopTimers();
      clear(body);
      clear(actions);
      textEl.textContent = inst.card.phase2.text;
      body.append(h("p", { class: "badge" }, "Aufl\xF6sung"));
      animate(card, "flip");
      sound("reveal");
      actions.append(btn("Weiter", done, { kind: "primary", iconName: "check" }));
      return;
    }
    finished = true;
    sound("tap");
    try {
      const next = game.next();
      app2.saveGame();
      if (!next) return app2.go("end");
      drawCard2(wrap, app2);
    } catch (e) {
      reportError(e);
      app2.saveGame();
      noCards(wrap, app2);
    }
  };
  const ctx2 = {
    game,
    inst,
    body,
    actions,
    save: () => app2.saveGame(),
    done,
    render: () => {
      stopTimers();
      clear(body);
      clear(actions);
      textEl.textContent = inst.text || inst.card?.text || "";
      run();
      app2.saveGame();
    },
    hideText: (msg) => {
      textEl.textContent = msg || "Bereit?";
    }
  };
  const run = () => {
    const mech = game.mechanics[inst.type];
    if (!mech) {
      body.append(h("p", {}, "Unbekannter Kartentyp."));
      actions.append(btn("Weiter", done, { kind: "primary" }));
      return;
    }
    try {
      mech.view(ctx2);
    } catch (e) {
      reportError(e);
      clear(actions).append(btn("Karte \xFCberspringen", done, { kind: "primary" }));
    }
  };
  if (inst.data?.phase2Shown && inst.card?.phase2?.text) {
    textEl.textContent = inst.card.phase2.text;
    actions.append(btn("Weiter", done, { kind: "primary", iconName: "check" }));
  } else run();
  if (SWIPEABLE.has(inst.type)) enableSwipe(card, () => actions.querySelector(".btn-primary")?.click());
  animate(card, "card-in");
  vibrate(10);
}
function enableSwipe(el, onSwipe) {
  let x0 = null;
  let y0 = null;
  el.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button,input")) return;
    x0 = e.clientX;
    y0 = e.clientY;
  });
  el.addEventListener("pointerup", (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    const dy = Math.abs(e.clientY - y0);
    x0 = null;
    if (Math.abs(dx) > 70 && dy < 60) onSwipe();
  });
}
async function reportViolation(app2, rule2) {
  const game = app2.game;
  const pid = await pickPlayer(game.players, `Versto\xDF gegen \u201E${rule2.name}\u201C: Wer?`);
  if (!pid) return;
  game.violation(pid, rule2.name);
  app2.saveGame();
  toast(`${game.player(pid).name}: 1 Schluck`);
  sound("bad");
  redraw(app2);
}
async function transferTab(app2) {
  const game = app2.game;
  const pid = await pickPlayer(game.players.filter((p) => p.id !== game.s.openTab?.holder), `Bierdeckel geht an \u2026 (${game.s.openTab?.condition})`);
  if (!pid) return;
  game.transferTab(pid);
  app2.saveGame();
  sound("tap");
  redraw(app2);
}
function redraw(app2) {
  const wrap = document.querySelector(".game");
  if (wrap) drawCard2(wrap, app2);
}
function injectSheet(app2) {
  sheet("Geheime Karte einschleusen", (body, close) => {
    const ta = h("textarea", { class: "input", id: "inject-text", maxlength: INJECT.maxLength, placeholder: "z. B. Wer heute schon einmal gelogen hat, trinkt einen Schluck." });
    body.append(
      h("p", { class: "muted small" }, "Deine Karte erscheint nach ein paar regul\xE4ren Karten. Niemand erf\xE4hrt, von wem sie stammt. Nur Text, keine Links oder Befehle."),
      ta,
      btn("Einschleusen", () => {
        try {
          app2.game.inject(ta.value);
          app2.saveGame();
          close();
          toast(app2.game.s.settings.injectApproval ? "Wartet auf Freigabe durch den Gastgeber" : "Eingeschleust");
          redraw(app2);
        } catch (e) {
          reportError(e);
        }
      }, { kind: "primary", iconName: "mask" })
    );
  });
}
function approveInjects(app2) {
  sheet("Eingeschleuste Karten freigeben", (body, close) => {
    const list = h("div", { class: "list" });
    const draw2 = () => {
      clear(list);
      const pending = app2.game.s.injects.filter((i) => i.approved === false);
      if (!pending.length) {
        close();
        redraw(app2);
        return;
      }
      pending.forEach((i) => list.append(h(
        "div",
        { class: "list-row" },
        h("div", { class: "grow" }, h("strong", {}, i.text)),
        btn("", () => {
          app2.game.approveInject(i.id, false);
          app2.saveGame();
          draw2();
        }, { kind: "ghost", iconName: "trash", title: "Ablehnen" }),
        btn("", () => {
          app2.game.approveInject(i.id, true);
          app2.saveGame();
          draw2();
        }, { kind: "primary", iconName: "check", title: "Freigeben" })
      )));
    };
    draw2();
    body.append(list);
  });
}
function pauseMenu(app2) {
  const game = app2.game;
  game.pause();
  app2.saveGame();
  stopTimers();
  sheet("Pause", (body, close) => {
    const resume = () => {
      close();
    };
    body.append(
      btn("Spiel fortsetzen", resume, { kind: "primary", iconName: "play" }),
      btn("Einstellungen \xE4ndern", () => sheet("Einstellungen der Partie", (b2) => b2.append(advancedSettings(null))).then(() => {
        game.s.settings = { ...game.s.settings, ...store.settings, duration: game.s.settings.duration };
        app2.saveGame();
      }), { kind: "secondary", iconName: "settings" }),
      btn("Spieler hinzuf\xFCgen oder entfernen", () => playersSheet(app2), { kind: "secondary", iconName: "users" }),
      btn("Spielstand anzeigen", () => coasterSheet(app2), { kind: "secondary", iconName: "chart" }),
      host.available ? btn(host.active ? `Handys und Fernseher (${host.devices.filter((d) => d.online).length})` : "Handys und Fernseher verbinden", () => sheet("Ger\xE4te", (b2) => b2.append(devicePanel(() => game.players, { title: "Verbundene Ger\xE4te" })), { wide: true }), { kind: "secondary", iconName: "phone" }) : null,
      btn(`Aktive Sonderregeln (${game.s.rules.length})`, () => rulesSheet2(app2), { kind: "secondary", iconName: "bolt" }),
      btn("Spiel beenden", async () => {
        if (!await confirmDialog("Spiel beenden?", "Die Preisverleihung wird angezeigt.", { ok: "Beenden", danger: true })) return;
        close("end");
      }, { kind: "danger", iconName: "x" })
    );
  }).then((v) => {
    game.resume();
    if (v === "end") {
      game.finish();
      app2.saveGame();
      return app2.go("end");
    }
    app2.saveGame();
    if (app2.screen === "game") redraw(app2);
  });
}
function rulesSheet2(app2) {
  sheet("Aktive Sonderregeln", (body) => {
    if (!app2.game.s.rules.length) body.append(h("p", { class: "empty" }, "Gerade gilt keine Sonderregel."));
    for (const r of app2.game.s.rules) body.append(h("div", { class: "panel" }, h("h3", {}, r.name), h("p", {}, r.text), h("p", { class: "muted small" }, `Noch ${r.remaining} Karten`)));
    if (app2.game.s.openTab) body.append(h("div", { class: "panel" }, h("h3", {}, "Offene Rechnung"), h("p", {}, `Bierdeckel bei ${app2.game.player(app2.game.s.openTab.holder)?.name}. Wechsel: ${app2.game.s.openTab.condition}.`)));
  });
}
function playersSheet(app2) {
  const game = app2.game;
  sheet("Spieler", (body) => {
    const list = h("div", { class: "list" });
    const draw2 = () => {
      clear(list);
      for (const p of game.players) {
        list.append(h(
          "div",
          { class: "list-row" },
          avatar(p, "sm"),
          h("div", { class: "grow" }, h("strong", {}, p.name)),
          btn("", async () => {
            if (!await confirmDialog(`${p.name} entfernen?`, "Bisherige Buchungen bleiben im Verlauf.", { ok: "Entfernen", danger: true })) return;
            try {
              game.removePlayer(p.id);
              app2.saveGame();
              draw2();
            } catch (e) {
              reportError(e);
            }
          }, { kind: "ghost", iconName: "trash", title: `${p.name} entfernen` })
        ));
      }
    };
    draw2();
    const input = h("input", { class: "input", id: "ingame-add", placeholder: "Neuer Name", maxlength: 24 });
    body.append(list, h("div", { class: "add-row" }, input, btn("", () => {
      try {
        game.addPlayer(input.value);
        input.value = "";
        app2.saveGame();
        draw2();
      } catch (e) {
        reportError(e);
      }
    }, { kind: "primary", iconName: "plus", title: "Hinzuf\xFCgen" })));
  });
}

// js/ui/screens/end.js
var end_exports = {};
__export(end_exports, {
  render: () => render5
});
init_dom();
init_kit();
init_feedback();
init_store();
function render5(root2, params, app2) {
  const game = app2.game;
  if (!game) return app2.go("menu");
  if (!game.s.finished) game.finish();
  game.s.players.forEach((p) => p.photo = null);
  const res = game.results();
  if (!game.s.historySaved) {
    game.s.historySaved = true;
    store.update((d) => {
      d.history.push({ at: Date.now(), modeId: game.s.modeId, cards: game.s.round, players: game.players.map((p) => ({ name: p.name, color: p.color, sips: res.ranking.find((r) => r.player.id === p.id)?.score ?? 0 })) });
      d.history = d.history.slice(-50);
    });
  }
  app2.saveGame();
  document.body.style.setProperty("--mode", "var(--c-gold)");
  sound("win");
  const screen = h("div", { class: "screen" });
  root2.append(screen);
  const tb = game.s.tiebreak;
  screen.append(...[
    h("div", { class: "winner pop" }, h("p", { class: "muted" }, `${game.mode.name} \xB7 ${game.s.round} Karten`), h("h1", {}, tb?.winner ? `${game.player(tb.winner)?.name} gewinnt das Stechen` : res.winnerText)),
    res.tiebreak && !tb ? btn("Stechen mit Sch\xE4tzfrage", () => tiebreak(app2, res.tie), { kind: "primary", iconName: "swords" }) : null,
    res.teams ? h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "Teamwertung"),
      h("p", { class: "muted small" }, "Durchschnittliche Schl\xFCcke pro Spieler (weniger ist besser)."),
      h("div", { class: "podium" }, res.teams.map((t, i) => h("div", { class: `rank-row ${i === 0 ? "first" : ""}` }, h("span", { class: "place" }, String(i + 1)), h("span", { class: "who" }, h("span", { style: { color: t.team.color } }, t.team.name)), h("span", { class: "score" }, `${t.average.toFixed(1)} \xD8`))))
    ) : null,
    h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "Platzierung"),
      h("p", { class: "muted small" }, "Zugeteilte Schl\xFCcke, weniger ist besser."),
      h("div", { class: "podium" }, res.ranking.map((r) => h("div", { class: `rank-row ${r.place === 1 ? "first" : ""}` }, h("span", { class: "place" }, String(r.place)), h("span", { class: "who" }, avatar(r.player, "sm"), h("span", {}, r.player.name)), h("span", { class: "score" }, String(r.score)))))
    ),
    res.awards.length ? h("section", { class: "stack" }, h("h2", {}, "Auszeichnungen"), h("div", { class: "awards" }, res.awards.map((a) => h("div", { class: "award pop" }, h("strong", {}, a.award.title), h("span", { class: "who" }, a.pid2 ? `${game.player(a.pid)?.name} & ${game.player(a.pid2)?.name}` : game.player(a.pid)?.name), h("small", {}, `${a.award.text}${a.award.format ? `: ${a.award.format(a.value)}` : a.value != null && !a.pid2 ? ` (${a.value})` : ""}`))))) : h("p", { class: "muted small center" }, "F\xFCr Auszeichnungen wurde zu wenig erfasst."),
    h(
      "div",
      { class: "stack" },
      btn("Noch einmal spielen", () => replay(app2, game.s.modeId), { kind: "primary", iconName: "refresh" }),
      btn("Gleiche Spieler, anderer Modus", () => {
        app2.clearGame();
        app2.go("lobby");
      }, { kind: "secondary", iconName: "shuffle" }),
      btn("Statistiken ansehen", () => coasterSheet(app2), { kind: "secondary", iconName: "chart" }),
      btn("Zur\xFCck zum Hauptmen\xFC", () => {
        app2.clearGame();
        app2.go("menu");
      }, { kind: "ghost", iconName: "back" })
    )
  ].filter(Boolean));
}
function replay(app2, modeId) {
  try {
    const old = app2.game.s;
    const mode = app2.modes.get(modeId);
    const state = createGameState({ players: old.players.map((p) => ({ ...p, photo: null })), teams: old.teams, mode, settings: { ...store.settings } });
    app2.startGame(state);
  } catch (e) {
    reportError(e);
    app2.go("lobby");
  }
}
async function tiebreak(app2, tiedIds) {
  const game = app2.game;
  const pool = app2.content.cards.filter((c) => c.type === "quiz" && c.sub === "estimate" && c.enabled);
  if (!pool.length) return toast("Keine Sch\xE4tzfragen vorhanden.", "error");
  const card = game.rng.pick(pool);
  const guesses = {};
  for (const pid of tiedIds) {
    const p = game.player(pid);
    await secret(p, "Sch\xE4tzfrage", (box, close) => {
      const input = h("input", { class: "input big", inputmode: "decimal", id: `tb-${pid}`, autocomplete: "off" });
      box.append(h("h2", {}, card.text), input, btn("Abgeben", () => {
        const v = Number(String(input.value).replace(",", "."));
        if (!Number.isFinite(v)) return toast("Bitte eine Zahl eingeben.", "error");
        guesses[pid] = v;
        close();
      }, { kind: "primary" }));
    });
  }
  const diffs = tiedIds.map((pid) => ({ pid, d: Math.abs(guesses[pid] - card.answer) })).sort((a, b) => a.d - b.d);
  const winner = diffs.length > 1 && diffs[0].d === diffs[1].d ? null : diffs[0].pid;
  await sheet("Aufl\xF6sung", (body, close) => {
    body.append(
      h("p", {}, card.text),
      h("div", { class: "solution" }, h("small", {}, "L\xF6sung"), h("strong", {}, `${card.answer} ${card.unit || ""}`), card.explain ? h("p", {}, card.explain) : null),
      h("div", { class: "tally" }, tiedIds.map((pid) => h("div", { class: `tally-row ${pid === winner ? "top" : ""}` }, h("span", {}, game.player(pid).name), h("b", {}, String(guesses[pid]))))),
      h("p", { class: "center" }, winner ? `${game.player(winner).name} ist am n\xE4chsten dran!` : "Wieder gleich nah dran. Ihr teilt euch den Sieg."),
      btn("Weiter", () => close(), { kind: "primary" })
    );
  });
  game.s.tiebreak = { winner, cardId: card.id };
  app2.saveGame();
  app2.go("end");
}

// js/ui/screens/settings.js
var settings_exports = {};
__export(settings_exports, {
  render: () => render6
});
init_config();
init_dom();
init_store();
init_feedback();
init_storage();
init_config();

// js/core/importExport.js
init_config();
var EDITOR_TYPES = [
  { id: "drink", label: "Wer schon einmal \u2026 (alle)" },
  { id: "task", label: "Aufgabe f\xFCr einen Spieler" },
  { id: "give", label: "Spieler verteilt Schl\xFCcke" },
  { id: "vote", label: "Abstimmung" },
  { id: "duel", label: "Duell zweier Spieler" },
  { id: "quiz", label: "Quizfrage" },
  { id: "rule", label: "Sonderregel" }
];
var ALLOWED_KEYS = ["id", "cat", "type", "sub", "title", "name", "text", "options", "answer", "explain", "sips", "give", "timer", "minPlayers", "maxPlayers", "difficulty", "age", "phase2", "enabled", "personal"];
var strip = (s, max = 300) => String(s ?? "").replace(/[<>]/g, "").replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max);
function cleanCustomCard(raw) {
  if (!raw || typeof raw !== "object") return { card: null, errors: ["Kein g\xFCltiges Kartenobjekt."] };
  const c = {};
  for (const k of ALLOWED_KEYS) if (k in raw) c[k] = raw[k];
  c.id = strip(c.id, 40) || `u${Date.now().toString(36)}`;
  if (!c.id.startsWith("u")) c.id = `u${c.id}`;
  c.text = strip(c.text);
  c.title = strip(c.title, 60);
  c.type = EDITOR_TYPES.some((t) => t.id === c.type) ? c.type : "drink";
  c.cat = CATEGORIES[c.cat] ? c.cat : "general";
  c.sips = clampNum(c.sips, 0, 10, 1);
  c.timer = clampNum(c.timer, 0, 300, 0);
  c.minPlayers = clampNum(c.minPlayers, PLAYERS.min, PLAYERS.max, c.type === "vote" ? 3 : PLAYERS.min);
  c.maxPlayers = clampNum(c.maxPlayers, c.minPlayers, PLAYERS.max, PLAYERS.max);
  c.difficulty = clampNum(c.difficulty, 1, 5, 3);
  c.enabled = c.enabled !== false;
  c.give = !!c.give;
  c.age = c.age === "adult" ? "adult" : "18";
  if (c.type === "rule") c.name = strip(c.name || c.title || "Eigene Regel", 40);
  if (c.type === "quiz") {
    if (Array.isArray(c.options) && c.options.filter((o) => strip(o)).length >= 2) {
      c.options = c.options.map((o) => strip(o, 80)).filter(Boolean).slice(0, 4);
      c.sub = "mc";
      c.answer = clampNum(c.answer, 0, c.options.length - 1, 0);
    } else {
      c.sub = "free";
      c.options = null;
      c.answer = strip(c.answer, 120);
    }
    c.explain = strip(c.explain, 200);
  } else {
    delete c.options;
    delete c.answer;
    delete c.sub;
  }
  c.phase2 = c.phase2?.text ? { text: strip(c.phase2.text) } : null;
  const n = normalizeCard({ ...c, custom: true });
  const { errors } = validateCards([n]);
  return { card: c, errors };
}
function cleanCustomCards(list) {
  if (!Array.isArray(list)) return { cards: [], errors: ["Keine Kartenliste gefunden."] };
  const cards = [];
  const errors = [];
  const ids = /* @__PURE__ */ new Set();
  for (const raw of list.slice(0, 2e3)) {
    const { card, errors: e } = cleanCustomCard(raw);
    if (!card) {
      errors.push(...e);
      continue;
    }
    if (ids.has(card.id)) card.id = `${card.id}x${ids.size}`;
    ids.add(card.id);
    if (e.length) errors.push(...e);
    else cards.push(card);
  }
  return { cards, errors };
}
function cleanCustomMode(raw) {
  if (!raw || typeof raw !== "object") return { mode: null, errors: ["Kein g\xFCltiger Spielmodus."] };
  const weights2 = {};
  for (const [k, v] of Object.entries(raw.weights || {})) {
    if (CATEGORIES[k] && FREQUENCY_LEVELS.some((f) => f.id === v)) weights2[k] = v;
  }
  const mode = {
    id: strip(raw.id, 30).replace(/[^a-z0-9-]/gi, "") || `m${Date.now().toString(36)}`,
    name: strip(raw.name, 30) || "Eigene Mischung",
    description: strip(raw.description, 120),
    color: /^#[0-9a-f]{6}$/i.test(raw.color) ? raw.color : "#35E0C1",
    icon: strip(raw.icon, 20) || "shuffle",
    weights: weights2,
    teams: !!raw.teams,
    wheel: raw.wheel !== false,
    onlyCustomCards: !!raw.onlyCustomCards
  };
  const errors = Object.values(weights2).some((v) => v !== "off") ? [] : ["Mindestens eine Kategorie muss aktiv sein."];
  return { mode, errors };
}
function parseExport(text) {
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return { ok: false, errors: ["Die Datei ist kein g\xFCltiges JSON."] };
  }
  if (raw?.app !== "geht-auf-dich") return { ok: false, errors: ["Die Datei stammt nicht aus \u201EGeht auf dich!\u201C."] };
  const { cards, errors: ce } = cleanCustomCards(raw.cards || []);
  const modes = [];
  const me = [];
  for (const m of raw.modes || []) {
    const r = cleanCustomMode(m);
    if (r.errors.length) me.push(...r.errors);
    else modes.push(r.mode);
  }
  return { ok: ce.length + me.length === 0, cards, modes, errors: [...ce, ...me] };
}
function clampNum(v, min, max, dflt) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(max, Math.max(min, Math.round(n))) : dflt;
}

// js/ui/screens/settings.js
function render6(root2, params, app2) {
  const s = store.settings;
  const set = (k) => (v) => {
    store.setSetting(k, v);
    if (k === "animations") applyMotionSetting();
  };
  const sum = contentSummary(app2.content.cards);
  const screen = h(
    "div",
    { class: "screen" },
    h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Einstellungen")),
    h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "Ger\xE4t"),
      toggle("Soundeffekte", s.sound, set("sound")),
      toggle("Vibration", s.vibration, set("vibration")),
      toggle("Animationen", s.animations, set("animations")),
      toggle("Trinkcounter sichtbar", s.showCounter, set("showCounter"))
    ),
    h("section", { class: "panel stack" }, h("h2", {}, "Inhalte & Standardwerte"), advancedSettings(() => app2.go("settings"))),
    h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "Daten"),
      h("p", { class: "muted small" }, "Alles wird nur auf diesem Ger\xE4t gespeichert. Mit der Sicherung kannst du Einstellungen, eigene Karten und Modi auf ein anderes Ger\xE4t \xFCbertragen."),
      btn("Sicherung kopieren", () => exportAll(), { kind: "secondary", iconName: "copy" }),
      btn("Sicherung einspielen", () => importAll(app2), { kind: "secondary", iconName: "upload" }),
      store.hasBackup() ? btn("Stand vor letzter Migration wiederherstellen", async () => {
        if (!await confirmDialog("Wiederherstellen?", "Der aktuelle Stand wird durch die automatische Sicherung ersetzt.", { ok: "Wiederherstellen", danger: true })) return;
        store.restoreBackup();
        await app2.reloadContent();
        toast("Wiederhergestellt");
        app2.go("settings");
      }, { kind: "ghost", iconName: "refresh" }) : null,
      btn("Alle Daten l\xF6schen", async () => {
        if (!await confirmDialog("Alles l\xF6schen?", "Einstellungen, eigene Karten, Modi, Verlauf und laufende Partie werden gel\xF6scht.", { ok: "L\xF6schen", danger: true })) return;
        store.update((d) => Object.assign(d, sanitize({ settings: { ageConfirmed: true } })));
        await app2.reloadContent();
        app2.game = null;
        toast("Gel\xF6scht");
        app2.go("menu");
      }, { kind: "ghost", iconName: "trash" })
    ),
    h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "\xDCber"),
      h("p", {}, `${APP.name} \xB7 Version ${APP.version} \xB7 Datenformat ${APP.schemaVersion}`),
      h("p", { class: "muted small" }, `${sum.total} Karten geladen (${Object.entries(sum.byCat).map(([k, v]) => `${CATEGORIES[k]?.label ?? k}: ${v}`).join(", ")}).`),
      app2.content.report.errors.length ? h("p", { class: "small", style: { color: "var(--c-orange)" } }, `${app2.content.report.errors.length} fehlerhafte Karten wurden aussortiert.`) : null,
      h("p", { class: "muted small" }, "Kein Echtgeld, keine K\xE4ufe, keine Konten, keine Werbung. Jede Person entscheidet selbst, ob und was sie trinkt.")
    )
  );
  root2.append(screen);
}
function exportAll() {
  const data2 = { app: "geht-auf-dich", kind: "backup", schemaVersion: APP.schemaVersion, settings: store.settings, customCards: store.data.customCards, customModes: store.data.customModes, presets: store.data.presets };
  const text = JSON.stringify(data2);
  sheet("Sicherung", (body) => {
    const ta = h("textarea", { class: "input", readonly: true, id: "backup-out" }, text);
    body.append(h("p", { class: "muted small" }, "Text kopieren und z. B. in einer Notiz aufbewahren."), ta, btn("Kopieren", async () => {
      try {
        await navigator.clipboard.writeText(text);
        toast("Kopiert");
      } catch {
        ta.select();
        toast("Bitte manuell kopieren");
      }
    }, { kind: "primary", iconName: "copy" }));
  });
}
function importAll(app2) {
  sheet("Sicherung einspielen", (body, close) => {
    const ta = h("textarea", { class: "input", id: "backup-in", placeholder: "Sicherung hier einf\xFCgen" });
    const file = h("input", { type: "file", accept: "application/json,.json,.txt", class: "sr-only", id: "backup-file" });
    file.addEventListener("change", async () => {
      ta.value = await file.files[0]?.text();
    });
    body.append(ta, h("label", { class: "btn btn-secondary", for: "backup-file" }, file, "Datei w\xE4hlen"), btn("Pr\xFCfen und einspielen", async () => {
      try {
        const raw = JSON.parse(ta.value);
        if (raw?.app !== "geht-auf-dich" || raw.kind !== "backup") throw new Error("Keine g\xFCltige Sicherung von \u201EGeht auf dich!\u201C.");
        const clean = migrate({ ...raw, schemaVersion: raw.schemaVersion || 1 });
        const cards = cleanCustomCards(clean.customCards);
        const modes = clean.customModes.map(cleanCustomMode);
        const errs = [...cards.errors, ...modes.flatMap((m) => m.errors)];
        if (errs.length) throw new Error(errs.slice(0, 3).join(" "));
        store.update((d) => {
          d.settings = { ...clean.settings, ageConfirmed: true };
          d.customCards = cards.cards;
          d.customModes = modes.map((m) => m.mode);
          d.presets = clean.presets.filter((p) => p && typeof p.name === "string");
        });
        await app2.reloadContent();
        toast("Sicherung eingespielt");
        close();
        app2.go("settings");
      } catch (e) {
        toast(`Nicht eingespielt: ${e.message}`, "error");
      }
    }, { kind: "primary" }));
  });
}

// js/ui/screens/cards.js
var cards_exports = {};
__export(cards_exports, {
  importSheet: () => importSheet,
  render: () => render7
});
init_config();
init_dom();
init_store();
var PLACEHOLDERS = [["{spieler1}", "Spieler 1"], ["{spieler2}", "Spieler 2"], ["{zufallsspieler}", "Zufallsspieler"], ["{team1}", "Team 1"], ["{team2}", "Team 2"]];
var SAMPLE = { players: [{ name: "Alex" }, { name: "Sam" }], random: { name: "Kim" }, teams: [{ name: "Team Hopfen" }, { name: "Team Malz" }] };
function render7(root2, params, app2) {
  const screen = h("div", { class: "screen" });
  root2.append(screen);
  const list = h("div", { class: "list" });
  const draw2 = () => {
    clear(list);
    const cards = store.data.customCards;
    if (!cards.length) list.append(h("p", { class: "empty" }, "Noch keine eigenen Karten. Sie erscheinen im Spiel automatisch in ihrer Kategorie."));
    for (const c of cards) {
      list.append(h(
        "div",
        { class: `list-row ${c.enabled === false ? "disabled" : ""}` },
        h("div", { class: "grow" }, h("strong", {}, c.title || c.text), h("small", {}, `${EDITOR_TYPES.find((t) => t.id === c.type)?.label} \xB7 ${CATEGORIES[c.cat]?.label}`)),
        h("label", { class: "toggle", title: "Aktiv" }, h("input", { type: "checkbox", checked: c.enabled !== false, "aria-label": "Aktiv", onchange: async (e) => {
          store.update((d) => d.customCards.find((x) => x.id === c.id).enabled = e.target.checked);
          await app2.reloadContent();
          draw2();
        } }), h("span", { class: "switch" })),
        btn("", () => editCard(app2, c, draw2), { kind: "ghost", iconName: "edit", title: "Bearbeiten" }),
        btn("", async () => {
          store.update((d) => d.customCards.push({ ...structuredClone(c), id: `u${Date.now().toString(36)}`, title: `${c.title || ""} (Kopie)`.trim() }));
          await app2.reloadContent();
          draw2();
        }, { kind: "ghost", iconName: "copy", title: "Duplizieren" }),
        btn("", async () => {
          if (!await confirmDialog("Karte l\xF6schen?", c.text, { ok: "L\xF6schen", danger: true })) return;
          store.update((d) => d.customCards = d.customCards.filter((x) => x.id !== c.id));
          await app2.reloadContent();
          draw2();
        }, { kind: "ghost", iconName: "trash", title: "L\xF6schen" })
      ));
    }
  };
  screen.append(
    h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Eigene Karten")),
    btn("Neue Karte", () => editCard(app2, null, draw2), { kind: "primary", iconName: "plus" }),
    list,
    h("div", { class: "row" }, btn("Exportieren", () => exportCards(), { kind: "secondary", iconName: "copy" }), btn("Importieren", () => importSheet(app2, draw2), { kind: "secondary", iconName: "upload" }))
  );
  draw2();
}
function editCard(app2, existing, redraw2) {
  const c = existing ? structuredClone(existing) : { type: "drink", cat: "general", text: "", sips: 1, enabled: true, minPlayers: 2 };
  sheet(existing ? "Karte bearbeiten" : "Neue Karte", (body, close) => {
    const form = h("div", { class: "stack" });
    const preview = h("div", { class: "gcard preview", style: { "--mode": "var(--c-accent)" } });
    const errs = h("ul", { class: "errors" });
    const upd = () => {
      clear(preview);
      const n = normalizeCard({ ...c, custom: true });
      preview.append(h("span", { class: "cat" }, CATEGORIES[c.cat]?.label), c.type === "rule" ? h("h3", { class: "rule-name" }, c.name || c.title || "Eigene Regel") : null, h("p", { class: "card-text" }, fillPlaceholders(c.text || "Dein Kartentext \u2026", SAMPLE)));
      if (c.type === "quiz" && c.options?.filter(Boolean).length >= 2) preview.append(h("div", { class: "answers" }, c.options.filter(Boolean).map((o, i) => h("div", { class: `btn btn-answer a${i}` }, o))));
      preview.append(h("div", { class: "consequence" }, h("span", { class: "drop" }), h("span", {}, `${c.sips || 0} Schl${c.sips === 1 ? "uck" : "\xFCcke"}${c.give ? " verteilen" : ""} \xB7 braucht ${n.needs} ausgew\xE4hlte Spieler`)));
      if (c.phase2?.text) preview.append(h("p", { class: "muted small" }, `Danach: ${fillPlaceholders(c.phase2.text, SAMPLE)}`));
    };
    const text = h("textarea", { class: "input", id: "card-text", maxlength: 300, oninput: (e) => {
      c.text = e.target.value;
      upd();
    } }, c.text || "");
    const insert = (ph) => {
      const s = text.selectionStart ?? text.value.length;
      text.value = text.value.slice(0, s) + ph + text.value.slice(text.selectionEnd ?? s);
      c.text = text.value;
      text.focus();
      upd();
    };
    const typeSel = h("select", { id: "card-type", onchange: (e) => {
      c.type = e.target.value;
      drawForm();
    } }, EDITOR_TYPES.map((t) => h("option", { value: t.id, selected: t.id === c.type }, t.label)));
    const catSel = h("select", { id: "card-cat", onchange: (e) => {
      c.cat = e.target.value;
      upd();
    } }, Object.entries(CATEGORIES).map(([k, v]) => h("option", { value: k, selected: k === c.cat }, v.label)));
    const typeFields = h("div", { class: "stack" });
    const drawForm = () => {
      clear(typeFields);
      if (c.type === "quiz") {
        c.options || (c.options = ["", "", "", ""]);
        typeFields.append(h("p", { class: "muted small" }, "Antworten eintragen (mindestens zwei). Leer lassen f\xFCr eine freie, m\xFCndliche Antwort."));
        c.options.forEach((o, i) => typeFields.append(h(
          "div",
          { class: "add-row" },
          h("input", { class: "input", value: o, maxlength: 80, id: `opt-${i}`, placeholder: `Antwort ${i + 1}`, oninput: (e) => {
            c.options[i] = e.target.value;
            upd();
          } }),
          h("label", { class: "toggle", title: "Richtig" }, h("input", { type: "radio", name: "correct", checked: c.answer === i, onchange: () => {
            c.answer = i;
          } }), h("span", { class: "switch" }))
        )));
        typeFields.append(
          field("L\xF6sung (bei freier Antwort)", h("input", { class: "input", id: "free-answer", value: typeof c.answer === "string" ? c.answer : "", oninput: (e) => {
            if (!c.options.filter(Boolean).length) c.answer = e.target.value;
          } })),
          field("Erkl\xE4rung (optional)", h("input", { class: "input", id: "explain", value: c.explain || "", oninput: (e) => c.explain = e.target.value }))
        );
      }
      if (c.type === "rule") typeFields.append(field("Name der Regel", h("input", { class: "input", id: "rule-name", value: c.name || "", maxlength: 40, oninput: (e) => {
        c.name = e.target.value;
        upd();
      } })));
      if (c.type === "drink") typeFields.append(toggle("Schl\xFCcke werden verteilt statt getrunken", !!c.give, (v) => {
        c.give = v;
        upd();
      }));
      upd();
    };
    form.append(
      field("Titel (nur f\xFCr dich)", h("input", { class: "input", id: "card-title", value: c.title || "", maxlength: 60, oninput: (e) => c.title = e.target.value })),
      field("Kartentyp", typeSel),
      field("Kategorie", catSel),
      field("Kartentext", text),
      h("div", { class: "ph-row" }, PLACEHOLDERS.map(([ph, label]) => btn(label, () => insert(ph), { kind: "secondary", lock: 50 }))),
      typeFields,
      field("Schl\xFCcke", h("input", { class: "input", type: "number", min: 0, max: 10, value: c.sips ?? 1, id: "card-sips", oninput: (e) => {
        c.sips = Number(e.target.value);
        upd();
      } })),
      field("Zeitlimit in Sekunden (0 = keins)", h("input", { class: "input", type: "number", min: 0, max: 300, value: c.timer || 0, id: "card-timer", oninput: (e) => c.timer = Number(e.target.value) })),
      field("Mindestens Spieler", h("input", { class: "input", type: "number", min: PLAYERS.min, max: PLAYERS.max, value: c.minPlayers || 2, id: "card-min", oninput: (e) => c.minPlayers = Number(e.target.value) })),
      field("Zweite Kartenphase (optional)", h("textarea", { class: "input", id: "card-phase2", maxlength: 300, oninput: (e) => {
        c.phase2 = e.target.value.trim() ? { text: e.target.value } : null;
        upd();
      } }, c.phase2?.text || ""), "Wird nach \u201EWeiter\u201C als Aufl\xF6sung gezeigt."),
      toggle("Nur bei Inhalten f\xFCr Erwachsene", c.age === "adult", (v) => c.age = v ? "adult" : "18"),
      toggle("Aktiviert", c.enabled !== false, (v) => c.enabled = v)
    );
    drawForm();
    body.append(form, h("h3", {}, "Vorschau"), preview, errs, btn("Speichern", async () => {
      if (c.type === "quiz" && !c.options?.filter(Boolean).length) c.options = null;
      if (c.type === "quiz" && c.options) c.options = c.options.filter(Boolean);
      const { card, errors } = cleanCustomCard({ ...c, id: existing?.id });
      clear(errs);
      if (errors.length) {
        errors.forEach((e) => errs.append(h("li", {}, e.replace(/^Karte \S+: /, ""))));
        if (c.type === "quiz" && Array.isArray(c.options)) c.options = [...c.options, "", "", ""].slice(0, 4);
        return;
      }
      store.update((d) => {
        const i = d.customCards.findIndex((x) => x.id === card.id);
        if (i >= 0) d.customCards[i] = card;
        else d.customCards.push(card);
      });
      await app2.reloadContent();
      toast("Gespeichert");
      close();
      redraw2();
    }, { kind: "primary", iconName: "check" }));
  }, { wide: true });
}
function exportCards() {
  const text = JSON.stringify({ app: "geht-auf-dich", kind: "export", version: 1, cards: store.data.customCards, modes: [] }, null, 1);
  sheet("Karten exportieren", (body) => {
    const ta = h("textarea", { class: "input", readonly: true, id: "export-out" }, text);
    body.append(ta, btn("Kopieren", async () => {
      try {
        await navigator.clipboard.writeText(text);
        toast("Kopiert");
      } catch {
        ta.select();
        toast("Bitte manuell kopieren");
      }
    }, { kind: "primary", iconName: "copy" }));
  });
}
function importSheet(app2, redraw2, { modes = false } = {}) {
  sheet(modes ? "Spielmodi importieren" : "Karten importieren", (body, close) => {
    const ta = h("textarea", { class: "input", id: "import-in", placeholder: "Export hier einf\xFCgen" });
    const file = h("input", { type: "file", accept: "application/json,.json,.txt", class: "sr-only", id: "import-file" });
    const errs = h("ul", { class: "errors" });
    file.addEventListener("change", async () => {
      ta.value = await file.files[0]?.text() || "";
    });
    body.append(ta, h("label", { class: "btn btn-secondary", for: "import-file" }, file, "Datei w\xE4hlen"), errs, btn("Pr\xFCfen und importieren", async () => {
      clear(errs);
      const r = parseExport(ta.value);
      if (!r.ok) {
        r.errors.slice(0, 8).forEach((e) => errs.append(h("li", {}, e)));
        return;
      }
      store.update((d) => {
        const ids = new Set(d.customCards.map((c) => c.id));
        for (const c of r.cards) {
          if (ids.has(c.id)) c.id = `${c.id}i${Date.now().toString(36)}`;
          d.customCards.push(c);
        }
        const mids = new Set(d.customModes.map((m) => m.id));
        for (const m of r.modes) {
          if (mids.has(m.id)) m.id = `${m.id}i${Date.now().toString(36)}`;
          d.customModes.push(m);
        }
      });
      await app2.reloadContent();
      toast(`${r.cards.length} Karten, ${r.modes.length} Modi importiert`);
      close();
      redraw2();
    }, { kind: "primary" }));
  });
}

// js/ui/screens/modes.js
var modes_exports = {};
__export(modes_exports, {
  render: () => render8
});
init_config();
init_dom();
init_store();
var COLORS = ["#B6FF45", "#9B6BFF", "#FF4F9A", "#FF8A3D", "#FF4757", "#4DA3FF", "#FFD166", "#35E0C1"];
var ICONS2 = ["shuffle", "beer", "cocktail", "wine", "shot", "star", "bolt", "flame", "heart", "skull", "crown", "dice", "brain", "mask"];
function render8(root2, params, app2) {
  const screen = h("div", { class: "screen" });
  root2.append(screen);
  const list = h("div", { class: "list" });
  const draw2 = () => {
    clear(list);
    const modes = store.data.customModes;
    if (!modes.length) list.append(h("p", { class: "empty" }, "Noch keine eigenen Modi. Bis dahin gibt es die Standard-\u201EEigene Mischung\u201C in der Lobby."));
    for (const m of modes) {
      list.append(h(
        "div",
        { class: "list-row" },
        h("span", { style: { color: m.color } }, icon(m.icon, 24)),
        h("div", { class: "grow" }, h("strong", {}, m.name), h("small", {}, Object.entries(m.weights).filter(([, v]) => v !== "off").map(([k]) => CATEGORIES[k]?.label).join(", "))),
        btn("", () => editMode(app2, m, draw2), { kind: "ghost", iconName: "edit", title: "Bearbeiten" }),
        btn("", async () => {
          store.update((d) => d.customModes.push({ ...structuredClone(m), id: `m${Date.now().toString(36)}`, name: `${m.name} (Kopie)` }));
          await app2.reloadContent();
          draw2();
        }, { kind: "ghost", iconName: "copy", title: "Duplizieren" }),
        btn("", () => exportMode(m), { kind: "ghost", iconName: "download", title: "Exportieren" }),
        btn("", async () => {
          if (!await confirmDialog(`\u201E${m.name}\u201C l\xF6schen?`, null, { ok: "L\xF6schen", danger: true })) return;
          store.update((d) => d.customModes = d.customModes.filter((x) => x.id !== m.id));
          await app2.reloadContent();
          draw2();
        }, { kind: "ghost", iconName: "trash", title: "L\xF6schen" })
      ));
    }
  };
  screen.append(
    h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Eigene Spielmodi")),
    btn("Neuer Spielmodus", () => editMode(app2, null, draw2), { kind: "primary", iconName: "plus" }),
    list,
    btn("Importieren", () => importSheet(app2, draw2, { modes: true }), { kind: "secondary", iconName: "upload" })
  );
  draw2();
}
function editMode(app2, existing, redraw2) {
  const m = existing ? structuredClone(existing) : { ...structuredClone(DEFAULT_CUSTOM), id: `m${Date.now().toString(36)}`, name: "" };
  sheet(existing ? "Modus bearbeiten" : "Neuer Modus", (body, close) => {
    const colors = h("div", { class: "color-row" }, COLORS.map((c) => h("button", { type: "button", class: `color-dot ${c === m.color ? "on" : ""}`, style: { background: c }, "aria-label": `Farbe ${c}`, onclick: (e) => {
      m.color = c;
      colors.querySelectorAll(".color-dot").forEach((x) => x.classList.remove("on"));
      e.currentTarget.classList.add("on");
    } })));
    const icons = h("div", { class: "row" }, ICONS2.map((i) => {
      const b = btn("", () => {
        m.icon = i;
        icons.querySelectorAll(".btn").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
      }, { kind: "ghost", iconName: i, title: i, lock: 50 });
      if (i === m.icon) b.classList.add("on");
      return b;
    }));
    const weights2 = h("div", { class: "stack" });
    for (const [cat, def] of Object.entries(CATEGORIES)) {
      weights2.append(h("div", { class: "freq-row" }, h("span", { class: "small" }, def.label), segmented(FREQUENCY_LEVELS.map((f) => ({ value: f.id, label: f.label })), m.weights[cat] || "off", (v) => m.weights[cat] = v)));
    }
    const errs = h("ul", { class: "errors" });
    body.append(
      field("Name", h("input", { class: "input", id: "mode-name", value: m.name, maxlength: 30, placeholder: "z. B. Nur Quatsch", oninput: (e) => m.name = e.target.value })),
      field("Beschreibung", h("input", { class: "input", id: "mode-desc", value: m.description || "", maxlength: 120, oninput: (e) => m.description = e.target.value })),
      field("Farbe", colors),
      field("Symbol", icons),
      h("h3", {}, "Kategorien und H\xE4ufigkeit"),
      weights2,
      toggle("Sonderregeln erlaubt", m.weights.rule && m.weights.rule !== "off", (v) => m.weights.rule = v ? "normal" : "off"),
      toggle("Gl\xFCcksrad bei 2-Schluck-Strafen", m.wheel !== false, (v) => m.wheel = v),
      toggle("Teams m\xF6glich", !!m.teams, (v) => m.teams = v),
      toggle("Nur eigene Karten verwenden", !!m.onlyCustomCards, (v) => m.onlyCustomCards = v),
      errs,
      btn("Speichern", async () => {
        const { mode, errors } = cleanCustomMode(m);
        clear(errs);
        if (!m.name.trim()) errors.push("Bitte einen Namen eingeben.");
        if (errors.length) return errors.forEach((e) => errs.append(h("li", {}, e)));
        store.update((d) => {
          const i = d.customModes.findIndex((x) => x.id === mode.id);
          if (i >= 0) d.customModes[i] = mode;
          else d.customModes.push(mode);
        });
        await app2.reloadContent();
        toast("Gespeichert");
        close();
        redraw2();
      }, { kind: "primary", iconName: "check" })
    );
  }, { wide: true });
}
function exportMode(m) {
  const cards = m.onlyCustomCards ? store.data.customCards : [];
  const text = JSON.stringify({ app: "geht-auf-dich", kind: "export", version: 1, cards, modes: [m] }, null, 1);
  sheet(`\u201E${m.name}\u201C exportieren`, (body) => {
    const ta = h("textarea", { class: "input", readonly: true, id: "mode-export" }, text);
    body.append(ta, btn("Kopieren", async () => {
      try {
        await navigator.clipboard.writeText(text);
        toast("Kopiert");
      } catch {
        ta.select();
        toast("Bitte manuell kopieren");
      }
    }, { kind: "primary", iconName: "copy" }));
  });
}

// js/ui/screens/device.js
init_dom();
init_socket();
init_serialize();
init_config();
init_feedback();
init_kit();
var KEY2 = "gad.device";
var session = null;
function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(KEY2) || "null");
  } catch {
    return null;
  }
}
function saveDevice(v) {
  try {
    v ? localStorage.setItem(KEY2, JSON.stringify(v)) : localStorage.removeItem(KEY2);
  } catch {
  }
}
function leaveDevice() {
  keepAwake(false);
  clearTimeout(session?.retryTimer);
  session?.sock.send({ t: "leave" });
  session?.sock.close();
  session = null;
}
function render9(root2, params, app2) {
  const role = params.role === "tv" ? "tv" : "player";
  const screen = h("div", { class: role === "tv" ? "tv-screen" : "screen device-screen" });
  root2.append(screen);
  screen.append(h("p", { class: "muted center" }, "Suche Spielserver \u2026"));
  serverInfo().then((info) => {
    if (!info) return noServer(screen, app2);
    const saved = loadSaved();
    const code = (params.code || "").toUpperCase();
    if (session && session.role === role && (!code || code === session.code)) return showConnected(screen, app2);
    if (session) leaveDevice();
    if (role === "tv" && code) return connect(screen, app2, { role, code, name: "Fernseher" });
    if (saved && saved.role === role && (!code || saved.code === code)) return connect(screen, app2, saved);
    joinForm(screen, app2, role, code, saved?.name || "");
  });
}
function noServer(screen, app2) {
  clear(screen).append(
    h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, "Spiel beitreten")),
    h(
      "section",
      { class: "panel stack" },
      h("h2", {}, "Daf\xFCr braucht es den Spielserver"),
      h("p", {}, "Mit eigenen Handys und dem Fernseher spielt ihr, wenn die App \xFCber den eigenen Spielserver l\xE4uft: auf einem PC im selben WLAN \u201Enpm start\u201C ausf\xFChren (Anleitung in der README) und die angezeigte Adresse \xF6ffnen."),
      h("p", {}, "Hier l\xE4uft die App ohne Server. Ihr k\xF6nnt trotzdem alles auf einem gemeinsamen Handy spielen: Geheimes wird verdeckt weitergegeben."),
      h("p", { class: "muted small" }, "Bildschirmspiegelung (AirPlay, Chromecast) geht immer, zeigt aber auch geheime Eingaben. Bei geheimen Karten die Spiegelung kurz pausieren.")
    ),
    btn("Lokales Spiel starten", () => app2.go("lobby"), { kind: "primary", iconName: "play" })
  );
}
function joinForm(screen, app2, role, code, name) {
  screen.className = "screen device-screen";
  document.documentElement.classList.remove("tv-mode");
  const codeIn = h("input", { class: "input code-input", id: "join-code", maxlength: 4, autocomplete: "off", autocapitalize: "characters", placeholder: "ABCD", value: code, enterkeyhint: "go" });
  const nameIn = h("input", { class: "input", id: "join-name", maxlength: PLAYERS.nameMaxLength, autocomplete: "nickname", placeholder: "Dein Name", value: name, enterkeyhint: "go" });
  const go = () => {
    const c = codeIn.value.trim().toUpperCase();
    const n = nameIn.value.trim();
    if (!/^[A-Z]{4}$/.test(c)) return toast("Der Raumcode hat 4 Buchstaben.", "error");
    if (role === "player" && !n) return toast("Bitte deinen Namen eingeben.", "error");
    connect(screen, app2, { role, code: c, name: role === "tv" ? "Fernseher" : n });
  };
  for (const i of [codeIn, nameIn]) i.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      go();
    }
  });
  const roleSwitch = segmented([{ value: "player", label: "Mitspieler" }, { value: "tv", label: "Fernseher" }], role, (v) => {
    if (v === role) return;
    joinForm(screen, app2, v, codeIn.value.trim().toUpperCase(), nameIn.value);
  }, { name: "join-role" });
  roleSwitch.id = "join-role";
  clear(screen).append(
    h("div", { class: "topnav" }, btn("", () => app2.go("menu"), { kind: "ghost", iconName: "back", title: "Zur\xFCck" }), h("h1", {}, role === "tv" ? "Fernseher verbinden" : "Spiel beitreten")),
    h(
      "section",
      { class: "panel stack" },
      field("Dieses Ger\xE4t ist \u2026", roleSwitch, role === "tv" ? "Fernseher: zeigt Karten, Rad, Zeichnungen und Ergebnisse f\xFCr alle. Keine Kn\xF6pfe, keine geheimen Infos." : "Mitspieler: dein eigenes Handy f\xFCr geheime Antworten, Abstimmungen und Rollen."),
      h("p", { class: "muted" }, role === "tv" ? "Den Raumcode zeigt das Gastgeber-Handy unter \u201ENeues Spiel \u2192 Ger\xE4te\u201C." : "Den Raumcode zeigt das Gastgeber-Handy oder der Fernseher. Mit dem QR-Code geht es ohne Tippen."),
      field("Raumcode", codeIn),
      role === "player" ? field("Dein Name", nameIn, "So wirst du im Spiel angezeigt. Gleicher Name wie in der Spielerliste = automatische Zuordnung.") : null
    ),
    btn("Beitreten", go, { kind: "primary", iconName: "phone" })
  );
  (code ? nameIn : codeIn).focus?.();
}
function connect(screen, app2, { role, code, name, deviceId, secret: secret2 }) {
  screen.className = role === "tv" ? "tv-screen" : "screen device-screen";
  session = {
    role,
    code,
    name,
    deviceId,
    secret: secret2,
    status: "connecting",
    hostOnline: true,
    me: [],
    view: null,
    secretMsg: null,
    done: false,
    sock: null,
    rerender: null
  };
  const s = session;
  keepAwake(true);
  s.sock = openSocket({
    onOpen: () => s.sock.send({ t: "join", code: s.code, role: s.role, name: s.name, deviceId: s.deviceId, secret: s.secret }),
    onState: (st) => {
      s.status = st;
      if (st !== "open") {
        if (s.joined) s.everJoined = true;
        s.joined = false;
      }
      s.rerender?.();
    },
    onMessage: (m) => onMessage(s, m, screen, app2)
  });
  showConnected(screen, app2);
}
function onMessage(s, m, screen, app2) {
  switch (m.t) {
    case "joined":
      Object.assign(s, { code: m.code, deviceId: m.deviceId, secret: m.secret, name: m.name, hostOnline: m.hostOnline, joined: true });
      saveDevice({ role: s.role, code: s.code, name: s.name, deviceId: s.deviceId, secret: s.secret });
      s.sock.send({ t: "up", msg: { t: "need" } });
      break;
    case "error":
      if (m.code === "wait") {
        s.everJoined = true;
        clearTimeout(s.retryTimer);
        s.retryTimer = setTimeout(() => s.sock?.send({ t: "join", code: s.code, role: s.role, name: s.name, deviceId: s.deviceId, secret: s.secret }), 2e3);
        break;
      }
      if (m.code === "noroom" || m.code === "full" || m.code === "name") {
        saveDevice(null);
        s.sock.close();
        session = null;
        toast(m.msg, "error");
        joinForm(screen, app2, s.role, m.code === "noroom" ? "" : s.code, s.name);
        return;
      }
      toast(m.msg || "Fehler", "error");
      break;
    case "kicked":
      saveDevice(null);
      s.sock.close();
      session = null;
      toast("Der Gastgeber hat dieses Ger\xE4t entfernt.", "error");
      return app2.go("menu");
    case "host":
      s.hostOnline = m.online;
      break;
    case "me":
      s.me = m.players || [];
      break;
    case "view":
      s.view = m;
      break;
    case "secret":
      if (s.secretMsg?.sid !== m.sid) {
        vibrate([80, 60, 80]);
        sound("reveal");
      }
      s.secretMsg = m;
      s.done = false;
      break;
    case "draw":
      onDrawMsg(s, m);
      return;
    case "drawpad":
      openDrawpad(s, m);
      return;
    case "drawpad:end":
      closeDrawpad(m.id);
      return;
    case "secret:end":
      if (s.secretMsg?.sid === m.sid) {
        s.secretMsg = null;
        s.done = !m.aborted;
        setTimeout(() => {
          s.done = false;
          s.rerender?.();
        }, 1400);
      }
      break;
    default:
      return;
  }
  s.rerender?.(m.t);
}
function showConnected(screen, app2) {
  const s = session;
  clear(screen);
  if (s.role === "tv") return tvLayout(screen, app2, s);
  return playerLayout(screen, app2, s);
}
function statusLine(s) {
  if (s.status !== "open" || !s.joined) return { cls: "warn", text: s.everJoined ? "Verbindung wird wiederhergestellt \u2026 einfach kurz warten." : "Verbindung wird hergestellt \u2026" };
  if (!s.hostOnline) return { cls: "warn", text: "Gastgeber-Ger\xE4t verbindet sich gerade neu \u2026 einfach kurz warten." };
  return { cls: "ok", text: `Verbunden \xB7 Raum ${s.code}` };
}
function playerLayout(screen, app2, s) {
  const head = h("div", { class: "dev-head" });
  const status = h("p", { class: "dev-status small" });
  const secretBox = h("section", { class: "dev-secret" });
  const frame = h("div", { class: "mirror-frame phone" });
  const foot = h("div", { class: "dev-foot" });
  screen.append(head, status, secretBox, frame, foot);
  let lastHtml = null;
  let lastSid = null;
  s.rerender = (what) => {
    const st = statusLine(s);
    status.className = `dev-status small ${st.cls}`;
    status.textContent = st.text;
    clear(head).append(
      h(
        "div",
        { class: "row" },
        s.me.length ? s.me.map((p) => h("span", { class: "avatar", style: { background: p.color } }, p.name.slice(0, 2).toUpperCase())) : h("span", { class: "avatar" }, (s.name || "?").slice(0, 2).toUpperCase()),
        h(
          "div",
          {},
          h("strong", {}, s.me.length ? s.me.map((p) => p.name).join(", ") : s.name),
          h("div", { class: "muted small" }, s.me.length ? "Dein Handy" : "Noch keinem Spieler zugeordnet. Der Gastgeber kann dich unter \u201EGer\xE4te\u201C zuordnen.")
        )
      )
    );
    if (s.secretMsg) {
      secretBox.hidden = false;
      frame.hidden = true;
      if (lastSid !== s.secretMsg.sid) {
        lastSid = s.secretMsg.sid;
        clear(secretBox).append(
          h("p", { class: "secret-for" }, "Nur f\xFCr ", h("strong", {}, s.secretMsg.name)),
          h("p", { class: "muted small center" }, s.secretMsg.title),
          h("div", { class: "secret-body", id: "remote-secret" })
        );
        bindSecret(secretBox.querySelector("#remote-secret"), s);
      }
      applySecretHtml(secretBox.querySelector("#remote-secret"), s.secretMsg.html);
    } else {
      lastSid = null;
      frame.hidden = false;
      secretBox.hidden = !s.done;
      if (s.done) clear(secretBox).append(h("div", { class: "dev-done pop" }, h("span", { class: "big-check" }, "\u2713"), h("p", {}, "Erledigt. Schau wieder auf den gemeinsamen Bildschirm.")));
      else clear(secretBox);
    }
    const v = s.view;
    if (!s.secretMsg) {
      const html = v?.html ? v.html + v.overlay : "";
      if (html !== lastHtml) {
        lastHtml = html;
        renderMirror(frame, v, "Warte auf den Spielstart \u2026");
      }
    }
    const mine = (v?.board || []).filter((b) => s.me.some((p) => p.id === b.id));
    clear(foot).append(
      mine.length ? h("div", { class: "row" }, mine.map((b) => h("span", { class: "chip" }, `${b.name}: ${b.sips} ${b.sips === 1 ? "Schluck" : "Schl\xFCcke"}`))) : h("span"),
      btn("Raum verlassen", () => {
        leaveDevice();
        saveDevice(null);
        app2.go("menu");
      }, { kind: "ghost" })
    );
  };
  s.rerender();
}
function renderMirror(frame, v, emptyText) {
  const oldWheel = frame.querySelector(".mirror-overlay .wheel[data-wheel]");
  const keep = [...frame.querySelectorAll(":scope > .live-draw")];
  clear(frame);
  if (!v?.html) {
    frame.append(h("div", { class: "mirror-empty" }, h("p", { class: "muted" }, emptyText)));
    frame.append(...keep);
    return;
  }
  const inner = h("div", { class: "mirror-app", inert: true, style: v.style || "" });
  setSafeHtml(inner, v.html);
  frame.append(inner);
  if (v.overlay) {
    const ov = h("div", { class: "overlay mirror-overlay", inert: true });
    setSafeHtml(ov, v.overlay);
    frame.append(ov);
    const wheel = ov.querySelector(".wheel[data-wheel]");
    if (wheel) {
      if (oldWheel && oldWheel.dataset.wheel === wheel.dataset.wheel) wheel.replaceWith(oldWheel);
      else replayWheel(wheel);
    }
  }
  frame.append(...keep);
  fit(frame, inner);
}
function replayWheel(wheel) {
  const g = wheel.querySelector(".wheel-rot");
  const target = Number(wheel.dataset.rotation);
  if (!g || !Number.isFinite(target)) return;
  const dur = Number(wheel.dataset.duration) || 2600;
  g.style.transformOrigin = "100px 100px";
  g.style.transition = "none";
  g.style.transform = "rotate(0deg)";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    g.style.transition = `transform ${dur}ms cubic-bezier(.17,.67,.21,1)`;
    g.style.transform = `rotate(${target}deg)`;
  }));
  if (tvSound) sound("tick");
}
var liveDraw = null;
var pad = null;
function onDrawMsg(s, m) {
  if (pad && pad.id === m.id) return;
  const frame = document.querySelector(".mirror-frame");
  if (m.op === "start") {
    if (liveDraw?.id === m.id) return;
    liveDraw?.el.remove();
    const viewer = createCanvas({ cover: m.cover === "right" ? "right" : null, readOnly: true });
    const el = h("div", { class: "live-draw" }, h("p", { class: "live-title" }, h("span", { class: "dot-pulse" }), "Live gezeichnet \u2013 ratet mit!"), viewer.el);
    liveDraw = { id: m.id, viewer, el };
    frame?.append(el);
  } else if (m.op === "ops" && liveDraw?.id === m.id) {
    for (const op of m.ops || []) liveDraw.viewer.apply(op);
  } else if (m.op === "end" && liveDraw?.id === m.id) {
    const el = liveDraw.el;
    liveDraw = null;
    setTimeout(() => el.remove(), 1500);
  }
}
function openDrawpad(s, m) {
  if (pad?.id === m.id) return;
  closeDrawpad();
  vibrate([80, 60, 80]);
  sound("reveal");
  const send = (msg) => s.sock.send({ t: "up", msg: { ...msg, id: m.id } });
  const cv = createCanvas({ cover: m.cover === "right" ? "right" : null, onOp: (op) => send({ t: "draw:ops", ops: [op] }) });
  for (const op of m.ops || []) cv.apply(op);
  const peek = h("button", { type: "button", class: "peek" }, "Begriff gedr\xFCckt halten");
  const showTerm = (on2) => peek.textContent = on2 ? m.term : "Begriff gedr\xFCckt halten";
  peek.addEventListener("pointerdown", () => showTerm(true));
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => peek.addEventListener(ev, () => showTerm(false)));
  const finish2 = (guessed) => {
    cv.flush();
    send({ t: "draw:done", guessed, image: cv.toDataURL() });
    closeDrawpad();
  };
  const seconds = Math.max(5, Math.round((m.deadline - Date.now()) / 1e3));
  const timer2 = countdown(Date.now() + seconds * 1e3, () => finish2(false), { total: m.seconds || seconds });
  const wrap = h(
    "div",
    { class: "overlay draw-overlay", role: "dialog", "aria-modal": "true" },
    h("div", { class: "draw-head" }, h("strong", {}, m.title || "Zeichnen"), peek, timer2),
    cv.el,
    h(
      "div",
      { class: "row" },
      m.guessable !== false ? btn("Nicht erraten", () => finish2(false), { kind: "secondary" }) : null,
      btn(m.guessable !== false ? "Erraten!" : "Fertig", () => finish2(true), { kind: "primary", iconName: "check" })
    )
  );
  document.body.append(wrap);
  pad = { id: m.id, wrap };
}
function closeDrawpad(id) {
  if (!pad || id && pad.id !== id) return;
  stopTimers();
  pad.wrap.remove();
  pad = null;
}
function fit(frame, inner) {
  requestAnimationFrame(() => {
    inner.style.zoom = "1";
    const tv2 = !frame.classList.contains("phone");
    const zx = frame.clientWidth / inner.offsetWidth;
    const zy = tv2 ? frame.clientHeight / Math.max(inner.scrollHeight, 1) : Infinity;
    const z = Math.max(0.45, Math.min(tv2 ? 2.6 : 1, zx, zy));
    inner.style.zoom = String(z);
    const ov = frame.querySelector(".mirror-overlay .sheet");
    if (ov) {
      ov.style.zoom = "1";
      const ox = frame.clientWidth / Math.max(ov.offsetWidth, 1);
      const oy = (frame.clientHeight - 24) / Math.max(ov.scrollHeight, 1);
      ov.style.zoom = String(Math.max(0.4, Math.min(tv2 ? 2 : 1, ox, tv2 ? oy : Infinity)));
    }
  });
}
function bindSecret(box, s) {
  const send = (msg) => s.sock.send({ t: "up", msg: { t: "ev", sid: s.secretMsg?.sid, ...msg } });
  box.addEventListener("click", (e) => {
    const el = e.target.closest('button, [role="button"], a, summary');
    if (!el || !box.contains(el) || el.disabled || !el.dataset.rid) return;
    e.preventDefault();
    send({ kind: "click", rid: el.dataset.rid });
  });
  box.addEventListener("input", (e) => {
    const el = e.target;
    if (!el.dataset.rid || el.type === "checkbox" || el.type === "radio") return;
    send({ kind: "input", rid: el.dataset.rid, value: el.value });
  });
  box.addEventListener("change", (e) => {
    const el = e.target;
    if (!el.dataset.rid) return;
    if (el.type === "checkbox" || el.type === "radio") send({ kind: "check", rid: el.dataset.rid, value: el.checked });
    else if (el.tagName === "SELECT") send({ kind: "input", rid: el.dataset.rid, value: el.value });
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.dataset?.rid && e.target.tagName === "INPUT") {
      e.preventDefault();
      send({ kind: "input", rid: e.target.dataset.rid, value: e.target.value });
      send({ kind: "enter", rid: e.target.dataset.rid });
    }
  });
}
function applySecretHtml(box, html) {
  const act = document.activeElement;
  const focusRid = box.contains(act) ? act.dataset.rid : null;
  const keep = focusRid && "value" in act ? { value: act.value, start: act.selectionStart, end: act.selectionEnd } : null;
  setSafeHtml(box, html);
  if (focusRid) {
    const el = box.querySelector(`[data-rid="${CSS.escape(focusRid)}"]`);
    if (el) {
      if (keep && el.tagName === "INPUT" && el.type !== "checkbox") {
        el.value = keep.value;
        try {
          el.setSelectionRange(keep.start, keep.end);
        } catch {
        }
      }
      el.focus();
    }
  }
}
var TV_SOUND_KEY = "gad.tv.sound";
var tvSound = false;
try {
  tvSound = localStorage.getItem(TV_SOUND_KEY) === "1";
} catch {
}
function tvLayout(screen, app2, s) {
  document.documentElement.classList.add("tv-mode");
  const frame = h("div", { class: "mirror-frame tv" });
  const hint = h("div", { class: "tv-hint", hidden: true });
  const main = h("main", { class: "tv-main" }, frame, hint);
  const side = h("aside", { class: "tv-side" });
  const fsBtn = btn("", () => toggleFullscreen(), { kind: "ghost", iconName: "expand", title: "Vollbild", cls: "tv-ctl" });
  const sndBtn = btn("", () => {
    tvSound = !tvSound;
    try {
      localStorage.setItem(TV_SOUND_KEY, tvSound ? "1" : "0");
    } catch {
    }
    sndBtn.classList.toggle("on", tvSound);
    if (tvSound) sound("tap");
  }, { kind: "ghost", iconName: "sound", title: "Ton am Fernseher an/aus", cls: `tv-ctl ${tvSound ? "on" : ""}` });
  const ctls = h("div", { class: "tv-ctls" }, fsBtn, sndBtn);
  screen.append(main, side, ctls);
  let lastHtml = null;
  let lastSide = null;
  let lastRound = null;
  const ro = new ResizeObserver(() => {
    const inner = frame.querySelector(".mirror-app");
    if (inner) fit(frame, inner);
  });
  ro.observe(frame);
  s.rerender = () => {
    const v = s.view;
    const st = statusLine(s);
    const inGame = !!v?.html;
    const sideKey = JSON.stringify([st, v?.board, v?.mode, v?.turn, v?.rules, v?.tab, inGame, s.code, v?.joinUrl]);
    if (sideKey !== lastSide) {
      lastSide = sideKey;
      clear(side).append(...[
        h("div", { class: "tv-logo" }, "Geht auf dich!"),
        v?.mode ? h("p", { class: "tv-mode", style: v.modeColor ? { color: v.modeColor } : {} }, v.mode, v.round ? h("small", {}, ` \xB7 Karte ${v.round}`) : null) : null,
        v?.turn ? h("div", { class: "tv-turn" }, h("span", { class: "muted" }, "Dran: "), h("i", { style: { background: v.turn.color } }), h("strong", {}, v.turn.name)) : null,
        v?.board?.length ? h("div", { class: "tv-block" }, h("h3", {}, "Trinkcounter"), h("ol", { class: "tv-board" }, v.board.map((b) => h("li", {}, h("i", { style: { background: b.color } }), h("span", {}, b.name), h("b", {}, String(b.sips)))))) : null,
        v?.rules?.length ? h("div", { class: "tv-block" }, h("h3", {}, "Sonderregeln"), h("ul", { class: "tv-rules" }, v.rules.map((r) => h("li", {}, h("span", {}, r.name), h("b", {}, `noch ${r.remaining}`))))) : null,
        v?.tab ? h("div", { class: "tv-block" }, h("h3", {}, "Offene Rechnung"), h("p", { class: "tv-tab" }, "Deckel bei ", h("strong", {}, v.tab.holder))) : null,
        inGame ? h("div", { class: "tv-code small-code" }, h("span", { class: "muted small" }, "Raumcode"), h("strong", {}, s.code || "\xB7\xB7\xB7\xB7")) : null,
        inGame && v?.joinUrl ? qrBox(v.joinUrl, true) : null,
        h("p", { class: `dev-status small ${st.cls}` }, st.text)
      ].filter(Boolean));
    }
    hint.hidden = !v?.hint;
    if (v?.hint) clear(hint).append(h("div", { class: "tv-hint-box pop" }, h("span", { class: "dot-pulse" }), h("p", {}, v.hint)));
    if (v?.round && v.round !== lastRound) {
      if (lastRound != null && tvSound) sound("reveal");
      lastRound = v.round;
    }
    const html = inGame ? v.html + v.overlay : `welcome:${JSON.stringify([v?.joined || [], s.code, v?.joinUrl])}`;
    if (html !== lastHtml) {
      lastHtml = html;
      if (inGame) renderMirror(frame, v, "");
      else {
        const keep = [...frame.querySelectorAll(":scope > .live-draw")];
        clear(frame).append(h(
          "div",
          { class: "tv-welcome" },
          h(
            "div",
            { class: "tv-welcome-text" },
            h("h1", {}, "Geht auf dich!"),
            h("p", {}, "Mit dem Handy den QR-Code scannen oder die Adresse \xF6ffnen und den Raumcode eingeben."),
            h("div", { class: "tv-bigcode" }, s.code || "\xB7\xB7\xB7\xB7"),
            v?.joined?.length ? h("div", { class: "row wrap center tv-joined" }, v.joined.map((j) => h("span", { class: `chip ${j.online ? "" : "off"}` }, j.name))) : h("p", { class: "muted" }, "Noch niemand beigetreten.")
          ),
          v?.joinUrl ? qrBox(v.joinUrl) : null
        ), ...keep);
      }
    }
  };
  s.rerender();
}
function toggleFullscreen() {
  try {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.({ navigationUI: "hide" })?.catch?.(() => toast("Vollbild wird von diesem Browser nicht unterst\xFCtzt.", "error"));
  } catch {
    toast("Vollbild wird von diesem Browser nicht unterst\xFCtzt.", "error");
  }
}
function qrBox(url, small = false) {
  const box = h("div", { class: "qr" });
  box.innerHTML = qrSvg(url);
  return h("div", { class: `qr-wrap ${small ? "small" : "big"}` }, box, h("p", { class: "small muted break" }, url));
}

// js/app/main.js
init_host();

// js/net/mirror.js
init_host();
init_public();
init_events();
var obs = null;
var timer = null;
var lastSent = 0;
var lastJson = "";
var appRef = null;
var MIN_GAP = 250;
function startMirror(app2) {
  appRef = app2;
  const root2 = document.getElementById("app");
  obs = new MutationObserver(schedule);
  obs.observe(root2, { subtree: true, childList: true, attributes: true, characterData: true });
  obs.observe(document.body, { childList: true });
  on("net:changed", schedule);
  on("net:hello", () => {
    lastJson = "";
    schedule();
  });
  on("ledger:changed", schedule);
}
function schedule() {
  if (!obs || host.state !== "open" || timer) return;
  const wait = Math.max(0, MIN_GAP - (Date.now() - lastSent));
  timer = setTimeout(() => {
    timer = null;
    publish();
  }, wait);
}
function buildView(app2 = appRef) {
  return publicState(app2, {
    code: host.code,
    joinUrl: host.code ? host.joinUrl() : null,
    joined: host.devices.filter((d) => d.role === "player")
  });
}
function publish() {
  if (host.state !== "open") return;
  let view;
  try {
    view = buildView();
  } catch (e) {
    console.warn("[Spiegel]", e.message);
    return;
  }
  const json = JSON.stringify(view);
  if (json === lastJson) return;
  lastJson = json;
  lastSent = Date.now();
  host.send("all", view);
}

// js/app/main.js
var join = { render: (root2, params, app2) => render9(root2, { ...params, role: "player" }, app2) };
var tv = { render: (root2, params, app2) => render9(root2, { ...params, role: "tv" }, app2) };
var SCREENS = { menu: menu_exports, lobby: lobby_exports, game: game_exports, end: end_exports, settings: settings_exports, cards: cards_exports, modes: modes_exports, stats: stats_exports, join, tv };
var root = document.getElementById("app");
var app = {
  content: null,
  builtinContent: null,
  modes: null,
  game: null,
  screen: "menu",
  params: {},
  go(name, params = {}) {
    stopTimers();
    document.querySelectorAll(".overlay").forEach((o) => o.remove());
    this.screen = name;
    this.params = params;
    const screen = SCREENS[name] || SCREENS.menu;
    keepAwake(name === "game" || name === "end" || name === "join" || name === "tv");
    clear(root);
    document.body.style.removeProperty("--mode");
    try {
      screen.render(root, params, this);
    } catch (e) {
      reportError(e);
      if (name !== "menu") this.go("menu");
    }
    window.scrollTo(0, 0);
    const hash = name === "menu" ? "" : `#${name}`;
    if (location.hash !== hash) history.replaceState(null, "", hash || location.pathname + location.search);
  },
  /** Inhalte + eigene Karten neu zusammenstellen (nach Änderungen im Editor). */
  async reloadContent() {
    this.content = await loadContent(fetchJson, store.data.customCards);
    this.modes = createModeRegistry(store.data.customModes);
    if (this.content.report.errors.length) console.warn("Fehlerhafte Karten aussortiert:", this.content.report.errors);
  },
  /** Neues Game-Objekt mit Anbindung an den Mehrgerätemodus. */
  makeGame(state) {
    const g = new Game(state, this.content, this.modes, MECHANICS);
    g.devicePlayerIds = () => host.playersWithDevice();
    return g;
  },
  startGame(state) {
    this.game = this.makeGame(state);
    this.saveGame();
    this.go("game");
  },
  resumeGame() {
    const s = store.data.savedGame;
    if (!s) return false;
    try {
      this.game = this.makeGame(s);
      if (this.game.s.finished) this.go("end");
      else this.go("game");
      return true;
    } catch (e) {
      reportError(e);
      store.update((d) => d.savedGame = null);
      return false;
    }
  },
  resumeGameSilently() {
    const s = store.data.savedGame;
    if (!s || this.game) return;
    try {
      this.game = this.makeGame(s);
    } catch {
    }
  },
  saveGame() {
    if (!this.game) return;
    store.update((d) => d.savedGame = this.game.s);
  },
  clearGame() {
    this.game = null;
    store.update((d) => d.savedGame = null);
  }
};
var cardBundle = null;
async function fetchJson(name) {
  const flat = document.querySelector('meta[name="gad-cards"]')?.getAttribute("content");
  if (flat) {
    cardBundle ?? (cardBundle = fetch(flat).then((r) => {
      if (!r.ok) throw new Error(`Kartendatei ${flat} fehlt (${r.status}).`);
      return r.json();
    }));
    const all = await cardBundle;
    if (!all[name]) throw new Error(`Inhalt ${name} fehlt in ${flat}.`);
    return all[name];
  }
  const res = await fetch(`data/${name}.json`);
  if (!res.ok) throw new Error(`Inhaltsdatei ${name} fehlt (${res.status}).`);
  return res.json();
}
function trackVisualViewport() {
  const vv = window.visualViewport;
  if (!vv) return;
  const set = () => {
    document.documentElement.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
    document.documentElement.style.setProperty("--vvt", `${Math.round(vv.offsetTop)}px`);
  };
  vv.addEventListener("resize", set);
  vv.addEventListener("scroll", set);
  set();
  document.addEventListener("focusin", (e) => {
    if (e.target.closest?.(".overlay") && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) {
      setTimeout(() => e.target.scrollIntoView({ block: "center", behavior: "smooth" }), 300);
    }
  });
}
async function boot() {
  trackVisualViewport();
  document.title = APP.name;
  applyMotionSetting();
  onError((msg) => toast(msg, "error"));
  on("settings:changed", applyMotionSetting);
  window.addEventListener("error", (e) => reportError(e.error || e.message));
  window.addEventListener("unhandledrejection", (e) => reportError(e.reason));
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") app.saveGame();
  });
  try {
    await app.reloadContent();
  } catch (e) {
    clear(root).append(h("div", { class: "screen" }, h("h1", {}, APP.name), h("p", {}, "Die Spielinhalte konnten nicht geladen werden. Bitte Seite neu laden."), h("p", { class: "muted small" }, String(e.message))));
    return;
  }
  if (store.storageError) toast(store.storageError, "error");
  setupMultiDevice();
  const [start, code] = parseHash();
  if (start === "game" && store.data.savedGame) app.resumeGame();
  else app.go(SCREENS[start] && start !== "game" && start !== "end" ? start : "menu", code ? { code } : {});
}
function parseHash() {
  const raw = location.hash.slice(1);
  const m = raw.match(/^(join|tv)-([A-Za-z]{4})$/);
  return m ? [m[1], m[2].toUpperCase()] : [raw, null];
}
function setupMultiDevice() {
  host.playerLookup = (id) => app.game?.players.find((p) => p.id === id) || draftPlayers().find((p) => p.id === id) || null;
  host.onHello = (d) => {
    if (d.role !== "player" || host.playersOf(d.id).length) return;
    const inLobby = app.screen === "lobby" || !app.game;
    const list = inLobby ? draftPlayers() : app.game.players;
    let p = list.find((x) => x.name.toLowerCase() === d.name.toLowerCase());
    if (!p && app.screen === "lobby") p = addRemotePlayer(d.name);
    if (p) {
      host.link(d.id, p.id);
      toast(`${d.name} spielt mit eigenem Handy`);
    } else {
      toast(`${d.name} ist beigetreten. Unter Pause \u2192 Handys zuordnen.`);
    }
  };
  host.init().catch(() => {
  });
  startMirror(app);
  const banner = h("div", { class: "net-banner", role: "status", hidden: true }, h("span", { class: "dot-pulse" }), "Verbindung zu den Handys wird wiederhergestellt \u2026 ihr k\xF6nnt einfach weiterspielen.");
  document.body.append(banner);
  let bannerTimer = null;
  on("net:changed", () => {
    clearTimeout(bannerTimer);
    if (!host.reconnecting) {
      banner.hidden = true;
      return;
    }
    bannerTimer = setTimeout(() => {
      banner.hidden = !host.reconnecting;
    }, 1500);
  });
}
window.addEventListener("hashchange", () => {
  if (!app.modes || !app.content) return;
  const [name, code] = parseHash();
  const target = name || "menu";
  if ((target !== app.screen || code) && SCREENS[target] && target !== "game" && target !== "end") app.go(target, code ? { code } : {});
});
boot();
export {
  app
};
