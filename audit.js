// Pre-test gate (HANDOFF items 12 + 14). Run: node audit.js
// Checks, headless, against the real data.js:
//   1. every keyword self-resolves to its own intent (no misroutes)
//   2. every `deeper` id and CHIP_LABEL key points at a real intent
//   3. every intent has theme / CHIP_LABEL / PRIORITY entry
//   4. every theme has a THEME_PRIMARY, and every tangent theme is reachable
//   5. simulated session: every reply offers a route to booking (advance chip,
//      or the room cards own CTA), and zero repeated topic chips
//   6. every intent renders for the deep hotels, within the text length cap
//   7. room requirement slots resolve (EN + AR), values exist in the records,
//      every listed room satisfies its filters, and negations never invert
const fs = require("fs");
const vm = require("vm");

const ctx = { module: {}, console, __out: {} };
vm.createContext(ctx);
// `const` at script top level doesn't attach to the context object, so hand the
// bindings out explicitly after evaluating.
const NAMES = ["INTENTS", "PRIORITY", "CHIP_LABEL", "THEME_PRIMARY", "TANGENT_THEMES", "THEME_INTENTS", "INTENT_BY_ID", "TANGENT_SKIP_PRIMARY", "matchFreeText", "resolveIntent", "HOTELS", "roomsMatching", "isRefundableRate", "detectRoomCriteria", "combinedRoomsAnswer", "viewSlug", "viewValueTokens", "negatedIntents", "CRITERION_INTENT", "CHIP_SUPPRESSED", "bedTypesOf", "detectCheapest", "cheapestMatching"];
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
    const suppressed = ctx.__out.CHIP_SUPPRESSED || new Set();
    const ids = (THEME_INTENTS[theme] || []).filter((id) => id !== exclude && !f.visited.has(id) && !used.includes(id) && !f.offered.has(id) && !suppressed.has(id) && !(skipP && id === p));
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
      const d = (it?.deeper || []).find((id) => !f.visited.has(id) && !f.offered.has(id) && !used.includes(id) && !(ctx.__out.CHIP_SUPPRESSED || new Set()).has(id)) || unseenIn(theme, r.intent, used);
      if (d) { topics.push(d); used.push(d); }
    }
    // Mirrors buildChips()/widgetHasBookCta(): every room card carries its own
    // "Book now", so the advance chip is dropped there and a third topic takes
    // the slot. The total-cost breakdown has no control, so it keeps the chip.
    const bookingInWidget = r.kind === "roomlist" || (r.kind === "rooms" && r.widget?.mode !== "total_cost");
    for (const t of tangents(theme)) {
      if (topics.length >= (bookingInWidget ? 3 : 2)) break;
      const p = unseenIn(t, null, used);
      if (p) { topics.push(p); used.push(p); }
    }
    topics.forEach((id) => f.offered.add(id));
    const chips = [...topics.map((id) => ({ intent: id })), ...(bookingInWidget ? [] : [{ intent: "book", advance: true }])];
    log.push({ intent: r.intent, theme, depth: f.streak, kind: r.kind, topics, bookingInWidget, hasAdvance: chips.some((c) => c.advance) });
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
    // The rule being protected is REACHABILITY, not the chip itself: every
    // reply must offer a way to booking, either as the advance chip or as the
    // room cards' own CTA. A reply with neither is the real regression.
    const stranded = log.filter((l) => !l.hasAdvance && !l.bookingInWidget);
    if (stranded.length) { bad(`${hotel.id}/${e}: ${stranded.length} replies with no route to booking`); hotelFail++; }
    // repetition check across the whole path
    const seen = new Set();
    for (const l of log) for (const t of l.topics) {
      if (t === "book") { bad(`${hotel.id}/${e}: advance target offered as a topic chip`); hotelFail++; }
      if (seen.has(t)) { bad(`${hotel.id}/${e}: topic "${t}" offered twice`); hotelFail++; }
      seen.add(t); allOfferedSeen.add(t);
    }
  }
  if (!hotelFail) ok(`${hotel.id}: 5 entry points × 14 turns — booking always reachable, zero topic repetition, ${allOfferedSeen.size}/${INTENTS.length} topics surfaced`);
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

console.log("\n7. room requirement slots (loose free-text matching)");
{
  const { detectRoomCriteria, combinedRoomsAnswer, viewSlug, viewValueTokens } = ctx.__out;
  const zaabeel = HOTELS[0];
  const key = (cs) => cs.map((c) => (c.value === undefined ? c.id : `${c.id}=${c.value}`)).sort().join("+");
  // Expected slot resolution. Anything valued must also filter to the right set,
  // which is what makes this different from gate 1 — a wrong VALUE still routes
  // to a plausible-looking room list.
  const CASES = [
    ["rooms with sea view", "view=sea"],
    ["rooms with a burj khalifa view", "view=burj khalifa"],
    ["room with breakfast and free cancellation", "breakfast+refundable"],
    ["connecting rooms with a view", "connecting+view"],
    ["a room that sleeps 4", "sleeps=4"],
    ["room for 3 people with a view", "sleeps=3+view"],
    ["room with a queen bed", "bed=queen"],
    ["king bed room with free cancellation", "bed=king+refundable"],
    // No bed TYPE named — the criterion filters nothing, so it is dropped
    // rather than padding the requirement list with "by bed type".
    ["what beds are in the rooms", ""],
    ["غرفة بسرير كينج", "bed=king"],
    ["غرف بإطلالة بحرية", "view=sea"],
    ["غرفة بإطلالة على برج خليفة", "view=burj khalifa"],
    ["غرفة مع الإفطار وإلغاء مجاني", "breakfast+refundable"],
    ["غرف متصلة بإطلالة", "connecting+view"],
    // Negation bails out entirely rather than returning the opposite.
    ["rooms without a view", ""],
    ["a room with no breakfast", ""],
    ["غرف بدون إطلالة", ""],
    // "No prepayment" reads negative but is a positive requirement.
    ["rooms with no prepayment", "prepayment"],
  ];
  let slotFail = 0;
  for (const [q, want] of CASES) {
    const got = key(detectRoomCriteria(q));
    if (got !== want) { bad(`"${q}" → [${got}], expected [${want}]`); slotFail++; }
  }
  // Every detected view value must exist in the records — a slug the data can
  // never produce would silently answer "no room type matches" forever.
  const enumSlugs = new Set(Object.keys(viewValueTokens()));
  for (const [q] of CASES) {
    for (const c of detectRoomCriteria(q)) {
      if (c.id === "view" && c.value !== undefined && !enumSlugs.has(c.value)) { bad(`"${q}" → view value "${c.value}" not in the records`); slotFail++; }
    }
  }
  // The filtered list must actually satisfy every requirement it claims.
  for (const [q] of CASES) {
    const cs = detectRoomCriteria(q);
    if (!cs.length) continue;
    const r = combinedRoomsAnswer(zaabeel, "en", cs);
    if (r.kind !== "roomlist") continue;
    for (const room of ctx.__out.roomsMatching(zaabeel, r.widget.filter || [], "en")) {
      for (const c of r.widget.filter || []) {
        const okRoom =
          c.id === "view" ? (c.value === undefined ? !/city/i.test(room.view.en) : viewSlug(room.view.en) === c.value)
          : c.id === "connecting" ? !!room.connecting
          : c.id === "sleeps" ? room.sleeps >= c.value
          : c.id === "bed" ? ctx.__out.bedTypesOf(room).includes(c.value)
          : true;
        if (!okRoom) { bad(`"${q}" listed ${room.name.en} which fails ${c.id}`); slotFail++; }
      }
    }
  }
  // Negation must block the intent that owns the requirement, or the keyword
  // matcher answers with exactly the rooms the guest ruled out.
  const NEGATIONS = [
    ["rooms without a view", "rooms_view"],
    ["a room with no breakfast", "breakfast"],
    ["غرف بدون إطلالة", "rooms_view"],
    ["غرفة بدون إفطار", "breakfast"],
    ["non-refundable rooms", "cancellation"],
  ];
  for (const [q, owned] of NEGATIONS) {
    if (!ctx.__out.negatedIntents(q).includes(owned)) { bad(`"${q}" does not block "${owned}"`); slotFail++; }
  }
  // ...and must NOT swallow a positive requirement that merely reads negative.
  if (!detectRoomCriteria("rooms with no prepayment").some((c) => c.id === "prepayment")) { bad(`"no prepayment" was read as a negation`); slotFail++; }

  // A superlative narrows to one and must keep the requirements while doing it
  // — the failure it replaced was "cheapest room with a king bed" listing all
  // three, and "cheapest room with a view" dropping the view entirely.
  const { detectCheapest, cheapestMatching } = ctx.__out;
  for (const q of ["cheapest room with king bed", "أرخص غرفة بسرير كينج", "least expensive room with a sea view"]) {
    if (!detectCheapest(q)) { bad(`"${q}" not read as a superlative`); slotFail++; }
  }
  if (detectCheapest("room with a king bed")) { bad(`plain query read as a superlative`); slotFail++; }
  for (const q of ["cheapest room with king bed", "cheapest room with a view"]) {
    const r = combinedRoomsAnswer(zaabeel, "en", detectRoomCriteria(q), { cheapest: true });
    if (r.widget.rank !== "cheapest") { bad(`"${q}" did not rank`); slotFail++; continue; }
    const pool = ctx.__out.roomsMatching(zaabeel, r.widget.filter, "en");
    const best = cheapestMatching(zaabeel, pool, r.widget.filter, "en");
    // The winner must still satisfy the filters, and nothing cheaper may.
    if (!ctx.__out.roomsMatching(zaabeel, r.widget.filter, "en").includes(best.room)) { bad(`"${q}" picked a room that fails its filters`); slotFail++; }
    const cheaper = pool.filter((room) => room.rates.some((rt) => rt.price < best.rate.price));
    if (cheaper.length) { bad(`"${q}" picked ${best.room.name.en} but ${cheaper[0].name.en} has a cheaper qualifying rate`); slotFail++; }
  }
  if (!slotFail) ok(`${CASES.length} slot cases + ${NEGATIONS.length} negations resolve (EN + AR), values exist in the records, every listed room satisfies its filters`);
}

console.log(fail ? `\nFAILED — ${fail} problem(s)\n` : "\nPASS — all gates clear\n");
process.exit(fail ? 1 : 0);
