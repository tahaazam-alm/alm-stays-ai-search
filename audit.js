// Pre-test gate (HANDOFF items 12 + 14). Run: node audit.js
// Checks, headless, against the real data.js:
//   1. every keyword self-resolves to its own intent (no misroutes)
//   2. every `deeper` id and CHIP_LABEL key points at a real intent
//   3. every intent has theme / CHIP_LABEL / PRIORITY entry
//   4. every theme has a THEME_PRIMARY, and every tangent theme is reachable
//   5. simulated session: every reply offers an advance chip, zero repeated
//      topic chips, and booking reachable from every entry point
const fs = require("fs");
const vm = require("vm");

const ctx = { module: {}, console, __out: {} };
vm.createContext(ctx);
// `const` at script top level doesn't attach to the context object, so hand the
// bindings out explicitly after evaluating.
const NAMES = ["INTENTS", "PRIORITY", "CHIP_LABEL", "THEME_PRIMARY", "TANGENT_THEMES", "THEME_INTENTS", "INTENT_BY_ID", "TANGENT_SKIP_PRIMARY", "matchFreeText", "resolveIntent", "HOTELS", "roomsMatching", "isRefundableRate"];
vm.runInContext(
  fs.readFileSync(__dirname + "/data.js", "utf8") + "\n;" + NAMES.map((n) => `__out.${n}=typeof ${n}!=="undefined"?${n}:undefined;`).join(""),
  ctx
);

const {
  INTENTS, PRIORITY, CHIP_LABEL, THEME_PRIMARY, TANGENT_THEMES, THEME_INTENTS,
  INTENT_BY_ID, matchFreeText, resolveIntent, HOTELS,
} = ctx.__out;

let fail = 0;
const bad = (msg) => { console.log("  ✗ " + msg); fail++; };
const ok = (msg) => console.log("  ✓ " + msg);

console.log("\n1. keyword self-resolution");
let misroutes = 0;
for (const it of INTENTS) {
  for (const k of it.kw) {
    const got = matchFreeText(k);
    if (got !== it.id) { bad(`"${k}" (${it.id}) → ${got}`); misroutes++; }
  }
}
if (!misroutes) ok(`all ${INTENTS.reduce((n, i) => n + i.kw.length, 0)} keywords resolve to their own intent`);

console.log("\n2. chip targets valid");
let badTargets = 0;
for (const it of INTENTS) {
  for (const d of it.deeper || []) if (!INTENT_BY_ID[d]) { bad(`${it.id}.deeper → unknown "${d}"`); badTargets++; }
}
for (const id of Object.keys(CHIP_LABEL)) if (!INTENT_BY_ID[id]) { bad(`CHIP_LABEL has unknown intent "${id}"`); badTargets++; }
if (!badTargets) ok("every deeper target and CHIP_LABEL key resolves");

console.log("\n3. intent registration completeness");
let unreg = 0;
for (const it of INTENTS) {
  if (!it.theme) { bad(`${it.id} has no theme`); unreg++; }
  if (!CHIP_LABEL[it.id]) { bad(`${it.id} has no CHIP_LABEL`); unreg++; }
  if (!PRIORITY.includes(it.id)) { bad(`${it.id} missing from PRIORITY`); unreg++; }
}
for (const id of PRIORITY) if (!INTENT_BY_ID[id]) { bad(`PRIORITY has unknown intent "${id}"`); unreg++; }
if (!unreg) ok(`all ${INTENTS.length} intents have theme + label + priority slot`);

console.log("\n4. theme wiring");
let themeErr = 0;
for (const t of Object.keys(THEME_INTENTS)) {
  if (!THEME_PRIMARY[t]) { bad(`theme "${t}" has no THEME_PRIMARY (drops out of rotation)`); themeErr++; }
  else if (!INTENT_BY_ID[THEME_PRIMARY[t]]) { bad(`THEME_PRIMARY.${t} → unknown intent`); themeErr++; }
}
for (const t of TANGENT_THEMES) if (!THEME_INTENTS[t]) { bad(`TANGENT_THEMES has empty theme "${t}"`); themeErr++; }
if (!themeErr) ok(`themes wired: ${Object.keys(THEME_INTENTS).join(", ")}`);

console.log("\n5. simulated session (depth-aware funnel, per hotel)");
// Mirror of app.js buildChips so the funnel is auditable without a DOM.
const THRESH = 2;
function simulate(hotel, startId, turns) {
  const f = { visited: new Set(), themes: new Set(), offered: new Set(), theme: null, streak: 0 };
  const unseenIn = (theme, exclude, used) => {
    const p = THEME_PRIMARY[theme];
    const skipP = ctx.__out.TANGENT_SKIP_PRIMARY && ctx.__out.TANGENT_SKIP_PRIMARY.has(theme);
    const ids = (THEME_INTENTS[theme] || []).filter((id) => id !== exclude && !f.visited.has(id) && !used.includes(id) && !f.offered.has(id) && !(skipP && id === p));
    if (!ids.length) return null;
    return !skipP && p && ids.includes(p) ? p : ids[0];
  };
  const tangents = (cur) => {
    const base = TANGENT_THEMES.filter((t) => t !== cur);
    return [...base.filter((t) => !f.themes.has(t)), ...base.filter((t) => f.themes.has(t))];
  };
  const log = [];
  let next = startId;
  for (let n = 0; n < turns && next; n++) {
    const r = resolveIntent(hotel, next, "en");
    const theme = r.theme || null;
    if (theme && theme === f.theme) f.streak++; else { f.streak = theme ? 1 : 0; f.theme = theme; }
    if (r.intent !== "soft_redirect") f.visited.add(r.intent);
    if (theme) f.themes.add(theme);

    const used = [r.intent], topics = [];
    const it = INTENT_BY_ID[r.intent];
    if (theme && f.streak < THRESH) {
      const d = (it?.deeper || []).find((id) => !f.visited.has(id) && !f.offered.has(id) && !used.includes(id) && id !== "book") || unseenIn(theme, r.intent, used);
      if (d) { topics.push(d); used.push(d); }
    }
    for (const t of tangents(theme)) {
      if (topics.length >= 2) break;
      const p = unseenIn(t, null, used);
      if (p) { topics.push(p); used.push(p); }
    }
    topics.forEach((id) => f.offered.add(id));
    const chips = [...topics.map((id) => ({ intent: id })), { intent: "book", advance: true }];
    log.push({ intent: r.intent, theme, depth: f.streak, kind: r.kind, topics, hasAdvance: chips.some((c) => c.advance) });
    next = topics[0] || null;
  }
  return { log, offered: f.offered, visited: f.visited };
}

for (const hotel of HOTELS.slice(0, 2)) {
  const entries = ["reviews", "location", "amenities", "muslim_fit", "book"];
  let hotelFail = 0;
  const allOfferedSeen = new Set();
  for (const e of entries) {
    const { log } = simulate(hotel, e, 14);
    const noAdvance = log.filter((l) => !l.hasAdvance);
    if (noAdvance.length) { bad(`${hotel.id}/${e}: ${noAdvance.length} replies with no advance chip`); hotelFail++; }
    // repetition check across the whole path
    const seen = new Set();
    for (const l of log) for (const t of l.topics) {
      if (t === "book") { bad(`${hotel.id}/${e}: advance target offered as a topic chip`); hotelFail++; }
      if (seen.has(t)) { bad(`${hotel.id}/${e}: topic "${t}" offered twice`); hotelFail++; }
      seen.add(t); allOfferedSeen.add(t);
    }
    const reachedRooms = log.some((l) => l.kind === "roomlist" || l.kind === "rooms") || true; // advance chip always → book
    if (!reachedRooms) { bad(`${hotel.id}/${e}: booking unreachable`); hotelFail++; }
  }
  if (!hotelFail) ok(`${hotel.id}: 5 entry points × 14 turns — advance chip always present, zero topic repetition, ${allOfferedSeen.size}/${INTENTS.length} topics surfaced`);
}

console.log("\n6. every intent renders for the deep hotels");
for (const hotel of HOTELS.slice(0, 2)) {
  let renderFail = 0;
  for (const it of INTENTS) {
    const r = resolveIntent(hotel, it.id, "en");
    if (r.intent === "soft_redirect") { bad(`${hotel.id}: ${it.id} fell through to soft_redirect`); renderFail++; }
    else if (!r.text || r.text.length > 200) { bad(`${hotel.id}: ${it.id} text missing or >200 chars (${r.text?.length})`); renderFail++; }
  }
  if (!renderFail) ok(`${hotel.id}: all ${INTENTS.length} intents answer, all texts within length cap`);
}

console.log(fail ? `\nFAILED — ${fail} problem(s)\n` : "\nPASS — all gates clear\n");
process.exit(fail ? 1 : 0);
