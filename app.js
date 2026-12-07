"use strict";
const KEY = "b2-trainer-v1";
const DAY = 864e5;
const main = document.getElementById("main");
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Material icons (24px paths)
const ICONS = {
  book: "M18 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 4h5v8l-2.5-1.5L6 12V4z",
  add: "M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",
  mic: "M12 14c1.66 0 2.99-1.34 2.99-3L15 5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z",
  calendar: "M20 3h-1V1h-2v2H7V1H5v2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 18H4V8h16v13z",
  tune: "M3 17v2h6v-2H3zM3 5v2h10V5H3zm10 16v-2h8v-2h-8v-2h-2v6h2zM7 9v2H3v2h4v2h2V9H7zm14 4v-2H11v2h10zm-6-4h2V7h4V5h-4V3h-2v6z",
  close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  volume: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z",
  trash: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z",
  copy: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z",
  check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
  chevron: "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z",
  back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z",
};
const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

// ---------- state ----------
const defaults = () => ({ cards: {}, custom: [], log: {}, settings: { newPerDay: 20, dir: "de", dirByDeck: {}, exam: "2027-02-19", lastDeck: "K1", autoSpeak: false } });
// Exam-production topics start with the meaning in front; the rest follow the global setting
const DIR_DEFAULT = { RM: "en", VP: "en" };
const DIRS = [["de", "Deutsch → Bedeutung"], ["en", "Bedeutung → Deutsch"], ["mix", "Gemischt"]];
const dirFor = deckId => (S.settings.dirByDeck || {})[deckId] || DIR_DEFAULT[deckId] || S.settings.dir;
let S = load();
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s) return migrate({ ...defaults(), ...s, settings: { ...defaults().settings, ...s.settings } });
  } catch (e) { /* corrupted storage: start fresh */ }
  return defaults();
}
// Cards that moved to another topic keep their progress; own words of a removed topic go to K1
function migrate(s) {
  Object.entries(typeof MOVED === "object" ? MOVED : {}).forEach(([to, from]) => {
    if (s.cards[from] && !s.cards[to]) { s.cards[to] = s.cards[from]; delete s.cards[from]; }
  });
  const ids = new Set(DECKS.map(d => d.id));
  s.custom.forEach(c => { if (!ids.has(c.deck)) c.deck = "K1"; });
  if (!ids.has(s.settings.lastDeck)) s.settings.lastDeck = "K1";
  return s;
}
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }

const pad = n => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const midnight = () => new Date().setHours(0, 0, 0, 0);
const todayLog = () => (S.log[today()] ||= { new: 0, done: 0 });
const newLeftToday = () => Math.max(0, S.settings.newPerDay + (todayLog().extra || 0) - todayLog().new);
const deckTitle = id => (DECKS.find(d => d.id === id) || {}).title || id;

const OWN = "own"; // virtual subtopic for words added in the "Wort" tab
function allCards() {
  const out = [];
  DECKS.forEach(d => d.subs.forEach((s, si) => s.cards.forEach(c =>
    out.push({ id: d.id + ":" + c[0], deck: d.id, sub: String(si), de: c[0], en: c[1], ex: c[2] || "" }))));
  return out.concat(S.custom.map(c => ({ ...c, sub: OWN })));
}
const subTitle = (deckId, sub) => sub === OWN ? "Meine Wörter" : ((DECKS.find(d => d.id === deckId) || {}).subs || [])[sub]?.t || "";
const inScope = (c, deckId, sub) => (deckId === "all" || c.deck === deckId) && (sub == null || sub === "" || c.sub === sub);

function stats(deckId, sub) {
  const now = Date.now();
  let due = 0, fresh = 0, total = 0;
  allCards().forEach(c => {
    if (!inScope(c, deckId, sub)) return;
    total++;
    const s = S.cards[c.id];
    if (!s) fresh++; else if (s.d <= now) due++;
  });
  return { due, fresh, total };
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- spaced repetition (simplified SM-2) ----------
let Q = [], cur = null, shown = false, qDeck = "all", qSub = "", practice = false;

function buildQueue(deckId, sub) {
  const now = Date.now();
  const cards = allCards().filter(c => inScope(c, deckId, sub));
  const due = shuffle(cards.filter(c => S.cards[c.id] && S.cards[c.id].d <= now));
  const left = newLeftToday();
  // your own words (from the books) come before the starter cards
  const fresh = cards.filter(c => !S.cards[c.id]).sort((a, b) => (b.own ? 1 : 0) - (a.own ? 1 : 0)).slice(0, left);
  return due.concat(fresh);
}

function grade(g) {
  if (practice) { if (g === 0) Q.splice(Math.min(3, Q.length), 0, cur); next(); return; }
  const isNew = !S.cards[cur.id];
  const s = S.cards[cur.id] || { r: 0, i: 0, e: 2.5, d: 0 };
  if (g === 0) {
    s.r = 0; s.i = 0; s.e = Math.max(1.3, s.e - 0.2); s.d = Date.now() + 10 * 60e3;
    Q.splice(Math.min(3, Q.length), 0, cur); // see it again in this session
  } else {
    if (g === 1) { s.i = Math.max(1, Math.round(s.i * 1.2)); s.e = Math.max(1.3, s.e - 0.15); }
    else if (g === 2) s.i = s.r === 0 ? 1 : s.r === 1 ? 3 : Math.round(s.i * s.e);
    else { s.i = s.r === 0 ? 4 : Math.round(Math.max(s.i, 1) * s.e * 1.3); s.e += 0.15; }
    s.r++; s.d = midnight() + s.i * DAY;
  }
  S.cards[cur.id] = s;
  const L = todayLog(); if (isNew) L.new++; L.done++;
  save(); next();
}

function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "de-DE"; u.rate = 0.95;
  speechSynthesis.speak(u);
}
// "die Kaution, -en (Pl.)" -> "die Kaution"; for VB cards read the forms + sentence
const spoken = c => [c.de.replace(/,\s*-.*$/, "").replace(/\(.*?\)|\+ (Akk|Dat)\./g, ""), c.ex.replace(/·/g, ",").replace(/—/g, ".")].join(". ");

// ---------- views ----------
const views = { home, deck, review, practise, add, sprechen, plan, settings };
function render() {
  const [v, a = "", b = ""] = (location.hash.slice(1) || "home").split("/").map(decodeURIComponent);
  const name = views[v] ? v : "home";
  document.body.classList.toggle("reviewing", name === "review" || name === "practise");
  views[name](a, b);
  const tab = ["deck", "review", "practise"].includes(name) ? "home" : name;
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + tab));
  window.scrollTo(0, 0);
}
const pct = s => s.total ? Math.round((s.total - s.fresh) / s.total * 100) : 0;

function home() {
  const days = Math.max(0, Math.ceil((new Date(S.settings.exam + "T08:00") - Date.now()) / DAY));
  const all = stats("all"), L = todayLog();
  const newLeft = Math.min(newLeftToday(), all.fresh);
  main.innerHTML = `
    <header class="page-head"><h1>B2 Trainer</h1><span class="label">Goethe-Zertifikat B2</span></header>
    <section class="stats" aria-label="Tagesübersicht">
      <article class="panel stat"><b class="num">${days}</b><span class="label">Tage bis zur Prüfung</span></article>
      <article class="panel stat"><b class="num">${all.due}</b><span class="label">fällig</span></article>
      <article class="panel stat"><b class="num">${L.done}</b><span class="label">heute gelernt</span></article>
    </section>
    <a class="btn primary block num" href="#review/all">Lernen · ${all.due} fällig · ${newLeft} neu</a>
    <section aria-label="Stapel"><h2>Stapel</h2><ul class="decks">${DECKS.map(deckRow).join("")}</ul></section>`;
}
function deckRow(d) {
  const s = stats(d.id), n = d.subs.length + (S.custom.some(c => c.deck === d.id) ? 1 : 0);
  return `<li><a class="panel deck" href="#deck/${d.id}">
    <div class="deck-top"><span class="chip">${d.id}</span><h3>${esc(d.title)}</h3>${s.due ? `<span class="pill num">${s.due}</span>` : ""}</div>
    <div class="bar"><i style="width:${pct(s)}%"></i></div>
    <span class="small muted num">${n} Themen · ${s.total - s.fresh}/${s.total} gesehen</span></a></li>`;
}

const LEVELS = ["A1", "A2", "B1", "B2", "Eigene"];
const LEVEL_NAMES = { A1: "Menschen · Grundlagen", A2: "Begegnungen A2", B1: "Begegnungen B1", B2: "Erkundungen B2", Eigene: "Meine Wörter" };
// Grand topic: subtopics grouped by level (A1 → B2), each studied or practised on its own
function deck(deckId) {
  const d = DECKS.find(x => x.id === deckId);
  if (!d) { location.hash = "#home"; return; }
  const s = stats(d.id);
  const subs = d.subs.map((x, i) => [String(i), x.t]);
  if (S.custom.some(c => c.deck === d.id)) subs.push([OWN, subTitle(d.id, OWN)]);
  main.innerHTML = `
    <header class="rv-head"><a class="round" href="#home" aria-label="Zurück">${icon("back")}</a><span class="chip">${d.id}</span><span class="spacer"></span></header>
    <header class="page-head"><h1>${esc(d.title)}</h1></header>
    <div class="bar"><i style="width:${pct(s)}%"></i></div>
    <a class="btn primary block num" href="#review/${d.id}">Alle Themen lernen · ${s.due} fällig</a>
    <div class="seg" role="radiogroup" aria-label="Kartenseite vorne">
      <span class="label">Vorne:</span>${DIRS.map(([v, t]) => `<button role="radio" aria-checked="${dirFor(d.id) === v}" data-dir="${v}">${{ de: "Deutsch", en: "Englisch", mix: "Gemischt" }[v]}</button>`).join("")}
    </div>
    ${LEVELS.map(lv => {
      const rows = subs.filter(([si]) => (si === OWN ? "Eigene" : d.subs[si].lv) === lv);
      if (!rows.length) return "";
      return `<section aria-label="${lv}"><h2><span class="lv lv-${lv}">${lv}</span> ${LEVEL_NAMES[lv]}</h2><ul class="decks">${rows.map(([si, t]) => {
        const x = stats(d.id, si), src = si === OWN ? "" : d.subs[si].src;
        return `<li class="sub-row"><a class="panel deck sub" href="#review/${d.id}/${si}">
          <div class="deck-top"><h3>${esc(t)}</h3>${x.due ? `<span class="pill num">${x.due}</span>` : ""}<span class="small muted num">${x.total - x.fresh}/${x.total}</span></div>
          <div class="bar"><i style="width:${pct(x)}%"></i></div></a>
          <a class="practise" href="#practise/${d.id}/${si}" aria-label="${esc(t)} üben">Üben</a></li>`;
      }).join("")}</ul></section>`;
    }).join("")}`;
  main.querySelectorAll(".seg button").forEach(b => b.addEventListener("click", () => {
    S.settings.dirByDeck = { ...S.settings.dirByDeck, [d.id]: b.dataset.dir }; save();
    main.querySelectorAll(".seg button").forEach(x => x.setAttribute("aria-checked", x === b));
    toast("Vorne: " + DIRS.find(([v]) => v === b.dataset.dir)[1]);
  }));
}

// Explain why the session ended: daily new-card limit, nothing due yet, or topic finished
function doneScreen() {
  document.body.classList.remove("reviewing");
  const back = qDeck === "all" ? ["#home", "Zur Übersicht"] : ["#deck/" + qDeck, "Zurück zum Thema"];
  const practiseHref = qDeck === "all" ? "" : `#practise/${qDeck}${qSub ? "/" + qSub : ""}`;
  if (practice) {
    main.innerHTML = `<section class="empty"><div class="check">${icon("check")}</div><h1>Runde fertig</h1>
      <p class="muted">Üben ändert deinen Wiederholungsplan nicht.</p>
      <button class="btn primary block" id="again">Noch eine Runde</button>
      <a class="btn block" href="${back[0]}">${back[1]}</a></section>`;
    $("#again").addEventListener("click", () => practise(qDeck, qSub));
    return;
  }
  const scope = allCards().filter(c => inScope(c, qDeck, qSub));
  const fresh = scope.filter(c => !S.cards[c.id]).length, L = todayLog();
  const nextDue = Math.min(...scope.map(c => S.cards[c.id]?.d).filter(Boolean));
  const when = !isFinite(nextDue) ? "" : nextDue < midnight() + DAY
    ? "heute um " + new Date(nextDue).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })
    : new Date(nextDue).toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "short" });
  const limit = fresh > 0 && newLeftToday() === 0;
  main.innerHTML = `<section class="empty">
    <div class="check">${icon("check")}</div>
    <h1>${limit ? "Tageslimit erreicht" : "Fertig für jetzt"}</h1>
    <p class="muted">${limit
      ? `Du hast heute <b>${L.new} neue Karten</b> gelernt (Limit ${S.settings.newPerDay + (L.extra || 0)}). Hier warten noch ${fresh} neue Karten.`
      : fresh ? "" : "Alle Karten in diesem Stapel sind gelernt."}
      ${when ? `<br>Nächste Wiederholung: <b>${when}</b>.` : ""}</p>
    ${limit ? `<button class="btn primary block" id="more">10 weitere neue Karten</button>` : ""}
    ${practiseHref ? `<a class="btn ${limit ? "" : "primary "}block" href="${practiseHref}">Trotzdem üben</a>` : ""}
    <a class="btn block" href="${back[0]}">${back[1]}</a></section>`;
  $("#more")?.addEventListener("click", () => { L.extra = (L.extra || 0) + 10; save(); review(qDeck, qSub); });
}

function review(deckId, sub) { practice = false; qDeck = deckId || "all"; qSub = sub || ""; Q = buildQueue(qDeck, qSub); next(); }
// Practise a subtopic again at any time (all cards you've seen there; all cards if none seen yet). Doesn't change the schedule.
function practise(deckId, sub) {
  practice = true; qDeck = deckId; qSub = sub || "";
  const scope = allCards().filter(c => inScope(c, qDeck, qSub));
  const seen = scope.filter(c => S.cards[c.id]);
  Q = shuffle((seen.length ? seen : scope).slice()); next();
}
function next() {
  cur = Q.shift(); shown = false;
  if (!cur) { doneScreen(); return; }
  const dir = dirFor(cur.deck);
  cur.face = dir === "mix" ? (Math.random() < 0.5 ? "de" : "en") : dir;
  drawCard();
}
function drawCard() {
  const de = cur.face === "de";
  main.innerHTML = `<section class="review" style="gap:16px">
    <header class="rv-head">
      <a class="round" href="${qDeck === "all" ? "#home" : "#deck/" + qDeck}" aria-label="Lernen beenden">${icon("close")}</a>
      <span class="small muted num">${practice ? "Üben · " : ""}${esc(deckTitle(cur.deck))} · ${esc(subTitle(cur.deck, cur.sub))} · noch ${Q.length + 1}</span>
      <span class="spacer"></span>
    </header>
    <article class="panel card" id="card">
      <div class="word ${de ? "" : "en"}">${esc(de ? cur.de : cur.en)}</div>
      ${shown ? `<div class="answer">
          <hr>
          <div class="meaning ${de ? "" : "de"}">${esc(de ? cur.en : cur.de)}</div>
          ${cur.ex ? `<p class="ex">${esc(cur.ex)}</p>` : ""}
          <button class="round" id="say" aria-label="Vorlesen">${icon("volume")}</button>
        </div>` : `<p class="small muted">Antwort laut sagen, dann aufdecken</p>`}
    </article>
    <footer class="controls">
      ${shown
        ? `<div class="grade" role="group" aria-label="Bewertung">${["Nochmal", "Schwer", "Gut", "Leicht"].map((t, g) => `<button class="g${g}" data-g="${g}">${t}</button>`).join("")}</div>`
        : `<button class="btn primary block" id="show">Aufdecken</button>`}
    </footer></section>`;
  $("#show")?.addEventListener("click", reveal);
  $("#card").addEventListener("click", e => { if (!shown && !e.target.closest("#say")) reveal(); });
  $("#say")?.addEventListener("click", () => speak(spoken(cur)));
  main.querySelectorAll(".grade button").forEach(b => b.addEventListener("click", () => grade(+b.dataset.g)));
}
function reveal() { shown = true; drawCard(); if (S.settings.autoSpeak) speak(spoken(cur)); }

document.addEventListener("keydown", e => {
  if (!location.hash.startsWith("#review") || !cur || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (!shown && (e.key === " " || e.key === "Enter")) { e.preventDefault(); reveal(); }
  else if (shown && "1234".includes(e.key)) grade(+e.key - 1);
});

function add() {
  main.innerHTML = `
    <header class="page-head"><h1>Neues Wort</h1></header>
    <p class="small muted" style="margin:-12px 0 0">Nur was du in der Lektion nicht kanntest (gelb/rot), max. ~10 pro Lektion. Immer mit Artikel, Plural, Präposition + Kasus.</p>
    <form id="f" class="panel form">
      <label>Stapel<select name="deck">${DECKS.map(d => `<option value="${d.id}" ${d.id === S.settings.lastDeck ? "selected" : ""}>${d.id} – ${esc(d.title)}</option>`).join("")}</select></label>
      <label>Deutsch<input name="de" required autocomplete="off" placeholder="die Kaution, -en"></label>
      <label>Bedeutung<input name="en" required autocomplete="off" placeholder="deposit"></label>
      <label>Beispielsatz<textarea name="ex" rows="2" placeholder="Ich habe drei Monatsmieten Kaution bezahlt."></textarea></label>
      <button class="btn primary block">Speichern</button>
    </form>
    <section><h2>Meine Wörter (${S.custom.length})</h2>
    <ul class="list">${S.custom.slice().reverse().map(c => `<li class="panel"><span class="txt"><b>${esc(c.de)}</b> <span class="muted">– ${esc(c.en)}</span></span><span class="chip">${c.deck}</span><button class="icon-btn" data-del="${esc(c.id)}" aria-label="Löschen">${icon("trash")}</button></li>`).join("") || `<li class="small muted">Noch keine eigenen Wörter.</li>`}</ul></section>`;
  $("#f").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target), de = f.get("de").trim();
    S.settings.lastDeck = f.get("deck");
    S.custom.push({ id: "C" + Date.now(), deck: f.get("deck"), de, en: f.get("en").trim(), ex: f.get("ex").trim(), own: true });
    save(); add(); toast("Gespeichert: " + de); $("input[name=de]").focus();
  });
  main.querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    if (!confirm("Wort löschen?")) return;
    S.custom = S.custom.filter(c => c.id !== b.dataset.del); delete S.cards[b.dataset.del]; save(); add();
  }));
}

function sprechen() {
  main.innerHTML = `
    <header class="page-head"><h1>Sprechen & Schreiben</h1></header>
    <ol class="steps small">
      <li>Claude-App → <b>Projekte</b> → neues Projekt „Goethe B2“.</li>
      <li>Projekt-Anweisung unten kopieren und einfügen (einmalig).</li>
      <li>Im Projekt neuen Chat starten, Befehl kopieren und senden.</li>
      <li>Mit dem <b>Diktier-Mikrofon</b> antworten, nicht tippen. Timer: Vortrag 4 Min.</li>
    </ol>
    <section class="panel">
      <div class="copyhead"><h2>Projekt-Anweisung</h2><button class="btn small" data-copy="master">${icon("copy")} Kopieren</button></div>
      <pre class="prompt">${esc(MASTER)}</pre>
    </section>
    <section><h2>Befehle</h2>
    ${TOPICS.map(t => `<details class="panel" ${t.deck === "Prüfung" ? "open" : ""}><summary><span class="chip">${t.deck === "Prüfung" ? "★" : t.deck}</span><h3>${esc(t.deck === "Prüfung" ? "Prüfungssimulation" : deckTitle(t.deck))}</h3><span class="chev">${icon("chevron")}</span></summary>
      ${t.items.map(x => `<div class="line"><span>${esc(x)}</span><button class="btn small" data-copy="${esc(x)}" aria-label="Kopieren">${icon("copy")}</button></div>`).join("")}</details>`).join("")}
    </section>`;
  main.querySelectorAll("[data-copy]").forEach(b => b.addEventListener("click", e => { e.preventDefault(); copy(b.dataset.copy === "master" ? MASTER : b.dataset.copy); }));
}

function plan() {
  const t = today();
  main.innerHTML = `<header class="page-head"><h1>Plan</h1><span class="label">bis ${fmt(S.settings.exam)}</span></header>
    <section class="panel routine"><h2>Jeden Werktag (~90 Min.)</h2><ul>${WEEKDAY.map(x => `<li>${esc(x)}</li>`).join("")}</ul></section>
    <section class="weeks" aria-label="Wochenplan">${PLAN.map((w, i) => {
      const now = t >= w.from && t <= w.to, past = t > w.to;
      return `<article class="panel week ${now ? "now" : ""} ${past ? "past" : ""}">
        <div class="top"><span class="label num">${i ? "Woche " + i : "Start"} · ${fmt(w.from)} – ${fmt(w.to)}</span>${now ? `<span class="pill">diese Woche</span>` : ""}</div>
        <h3>${esc(w.title)}</h3>
        ${w.grammar ? `<p>Grammatik: ${esc(w.grammar)}</p>` : ""}
        ${w.items ? `<ul>${w.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${w.weekend ? `<p class="wk">Wochenende: ${esc(w.weekend)}</p>` : ""}</article>`;
    }).join("")}</section>`;
  $(".week.now")?.scrollIntoView({ block: "center" });
}
const fmt = iso => new Date(iso + "T12:00").toLocaleDateString("de-DE", { day: "numeric", month: "short" });

function settings() {
  const st = S.settings;
  main.innerHTML = `<header class="page-head"><h1>Einstellungen</h1></header>
    <form id="s" class="panel form">
      <label>Prüfungsdatum<input type="date" name="exam" value="${st.exam}" required></label>
      <label>Neue Karten pro Tag<input type="number" name="newPerDay" min="0" max="100" value="${st.newPerDay}"></label>
      <label>Kartenseite vorne (Standard)<select name="dir">
        <option value="de" ${st.dir === "de" ? "selected" : ""}>Deutsch → Bedeutung (verstehen)</option>
        <option value="en" ${st.dir === "en" ? "selected" : ""}>Bedeutung → Deutsch (sprechen/schreiben)</option>
        <option value="mix" ${st.dir === "mix" ? "selected" : ""}>Gemischt</option></select></label>
      <label class="toggle">Automatisch vorlesen<input type="checkbox" name="autoSpeak" ${st.autoSpeak ? "checked" : ""}></label>
      <button class="btn primary block">Speichern</button>
    </form>
    <section class="panel"><h2>Backup</h2>
      <p class="small muted" style="margin:0 0 12px">Fortschritt liegt nur auf diesem Gerät. Wöchentlich exportieren; für ein anderes Gerät dort importieren.</p>
      <div class="row"><button class="btn" id="exp">Exportieren</button><label class="btn">Importieren<input type="file" id="imp" accept=".json,application/json" hidden></label></div>
    </section>
    <button class="btn text-danger" id="reset">Alles zurücksetzen</button>`;
  $("#s").addEventListener("submit", e => {
    e.preventDefault();
    const f = new FormData(e.target);
    Object.assign(st, { exam: f.get("exam"), newPerDay: Math.max(0, +f.get("newPerDay") || 0), dir: f.get("dir"), autoSpeak: f.get("autoSpeak") === "on" });
    save(); toast("Gespeichert");
  });
  $("#exp").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" }));
    a.download = `b2-backup-${today()}.json`; a.click();
  });
  $("#imp").addEventListener("change", async e => {
    try {
      const s = JSON.parse(await e.target.files[0].text());
      if (!s.cards || !s.settings) throw new Error("invalid");
      if (!confirm("Fortschritt auf diesem Gerät durch das Backup ersetzen?")) return;
      S = { ...defaults(), ...s, settings: { ...defaults().settings, ...s.settings } }; save(); toast("Importiert"); render();
    } catch { toast("Keine gültige Backup-Datei"); }
  });
  $("#reset").addEventListener("click", () => {
    if (confirm("Wirklich ALLES löschen (Fortschritt + eigene Wörter)?")) { S = defaults(); save(); location.hash = "#home"; render(); }
  });
}

// ---------- helpers ----------
function copy(text) {
  const done = () => toast("Kopiert – jetzt in Claude einfügen");
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
  function fallback() {
    const t = document.createElement("textarea"); t.value = text; document.body.appendChild(t); t.select();
    document.execCommand("copy"); t.remove(); done();
  }
}
let toastTimer;
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("on"), 1800);
}

window.addEventListener("hashchange", render);
render();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
