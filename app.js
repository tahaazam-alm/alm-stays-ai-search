// Almosafer clickable prototype
// Small hand-rolled "immediate mode" renderer: state changes -> render() rebuilds
// the #app innerHTML from scratch, then a single delegated click listener on
// #app dispatches data-action attributes. No build step, no framework.

// All paths below are copied verbatim from the Lucide icons rendered by the
// original deployed build (sampled via computed DOM inspection), so shapes
// match exactly. Default attrs mirror Lucide's: 24x24, stroke=currentColor,
// stroke-width=2, round caps/joins, fill=none unless noted.
// Moderator session-log button in the chat header. Hidden for now so it does
// not read as product UI to participants. The log itself keeps recording and is
// still exportable — see exportSessionLog() below, callable from the console.
// Flip this back to true to restore the header button.
const SHOW_SESSION_LOG_BUTTON = false;

const LUCIDE_DEFAULTS = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
function lucide(inner, viewBox = "0 0 24 24") {
  return `<svg viewBox="${viewBox}" ${LUCIDE_DEFAULTS}>${inner}</svg>`;
}

const ICONS = {
  pin: lucide('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
  heart: (filled) => `<svg viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  share: lucide('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/>'),
  back: lucide('<path d="m15 18-6-6 6-6"/>'),
  globe: lucide('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  sparkle: lucide('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>'),
  chevronRight: lucide('<path d="m9 18 6-6-6-6"/>'),
  chevronDown: lucide('<path d="m6 9 6 6 6-6"/>'),
  chevronUp: lucide('<path d="m18 15-6-6-6 6"/>'),
  star: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>`,
  starSmall: `<svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 1l1.53 4.71H13.4l-4.06 2.95 1.54 4.72L7 10.43l-3.88 2.95 1.54-4.72L.6 5.71h4.87z"/></svg>`,
  checkCircle: lucide('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),
  badgeCheck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  mapPin: lucide('<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
  bed: lucide('<path d="M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8"/><path d="M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M12 4v6"/><path d="M2 18h20"/>'),
  sliders: lucide('<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>'),
  sort: lucide('<path d="m21 16-4 4-4-4"/><path d="M17 20V4"/><path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>'),
  close: lucide('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  history: lucide('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/>'),
  send: lucide('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>'),
  wifi: lucide('<path d="M5 13a10 10 0 0 1 14 0"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.5a15 15 0 0 1 20 0"/><line x1="12" x2="12.01" y1="20" y2="20"/>'),
  coffee: lucide('<path d="M10 2v2"/><path d="M14 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/><path d="M6 2v2"/>'),
  droplet: lucide('<path d="M12 2.69 17.66 8.35a8 8 0 1 1-11.31 0z"/>'),
  navArrow: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 4 21l8-4.5L20 21 12 2Z"/></svg>`,
  bag: lucide('<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>'),
  car: lucide('<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>'),
  plane: lucide('<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.4 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>'),
  utensils: lucide('<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'),
  landmark: lucide('<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>'),
  bell: lucide('<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>'),
  expand: lucide('<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>'),
  calendar: lucide('<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>'),
  users: lucide('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
  dumbbell: lucide('<rect x="2" y="9" width="4" height="6" rx="1"/><rect x="18" y="9" width="4" height="6" rx="1"/><line x1="6" x2="18" y1="12" y2="12"/><rect x="6" y="7" width="2" height="10" rx="1"/><rect x="16" y="7" width="2" height="10" rx="1"/>'),
  waves: lucide('<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>'),
  shieldCheck: lucide('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>'),
  martini: lucide('<path d="M8 22h8"/><path d="M12 11v11"/><path d="m19 3-7 8-7-8Z"/>'),
  utensilsCrossed: lucide('<path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8"/><path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7"/><path d="M2.1 21.8 13 11"/>'),
  ban: lucide('<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>'),
};

const state = {
  screen: "splash", // splash | list | detail | gallery
  lang: localStorage.getItem("almosafer.lang") || null,
  theme: localStorage.getItem("almosafer.theme") || "light",
  currentHotelId: null,
  galleryCategory: "property",
  favorites: new Set(JSON.parse(localStorage.getItem("almosafer.favorites") || "[]")),
  showFavoritesOnly: false,
  expandedRooms: {},
  selectedRates: {},
  selectedDateIndex: {},
  chatOpen: false,
  chatHotelId: null,
  chatMessages: {}, // hotelId -> [{role:'user',text} | {role:'ai', response: <contract object>}]
  // hotelId -> { visited, themes, offered, theme, streak } for the
  // depth-aware, non-repeating chip funnel (see buildChips).
  chatFunnels: {},
  // True once the AI banner has scrolled out of view on the detail page, which
  // surfaces the nudge tooltip beside the floating chat button.
  fabTipVisible: false,
  // Hotel whose booking led to the end screen, so it can still be named there
  // and so "back to chat" returns to the right conversation.
  endHotelId: null,
  chatTyping: false,
  chatInputDraft: "",
  chatReviewExpanded: {},
  chatBookingMoreRooms: {},
  // Moderator instrumentation (BUILD-BRIEF §6): a flat session event log,
  // persisted so the history icon can export it as JSON at any point.
  sessionLog: JSON.parse(localStorage.getItem("almosafer.sessionLog") || "[]"),
  activeSheet: null, // 'filters' | 'sort' | 'locations'
  // Amenity photo viewer: { photos: [src], index, label } or null.
  photoViewer: null,
  // True only for the render that immediately follows a new turn being
  // pushed. Everything else — closing the photo viewer, reopening the chat,
  // toggling a room — re-renders the same transcript and must not replay it.
  revealPending: false,
  sheetSelections: { filters: new Set(), sort: 0, locations: new Set() },
  toast: null,
};

function t() {
  return STRINGS[state.lang || "en"];
}

function getHotel(id) {
  return HOTELS.find((h) => h.id === id);
}

function allHotelPhotos(hotel) {
  return Object.values(hotel.gallery).flat();
}

// Localized chat-widget chrome string (see CHAT_STRINGS in data.js).
function cs(key) {
  const v = CHAT_STRINGS[key];
  if (!v) return key;
  return v[state.lang || "en"] ?? v.en;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// A fast, CSS-only "typing" reveal: each word fades/lifts in with a tiny
// staggered delay instead of the whole sentence popping in at once. Kept to
// a small per-word step so even long replies finish revealing quickly.
// Claude-style write-out: a steady cadence rather than a burst.
// 18ms/word capped at 260ms meant every word in a reply started inside a
// quarter-second — the text effectively appeared at once. 45ms is roughly the
// pace a streaming model reads at (~22 words/sec). The cap is high enough that
// our longest answer (200 chars, ~32 words) writes out in full, and only exists
// so a future longer answer can't crawl.
const WORD_STEP_MS = 45;
const WORD_CAP_MS = 1400;

function wordDelay(i) {
  return Math.min(i * WORD_STEP_MS, WORD_CAP_MS);
}

function wrapWords(text) {
  return text
    .split(" ")
    .map((word, i) => `<span class="w" style="animation-delay:${wordDelay(i)}ms">${escapeHtml(word)}</span>`)
    .join(" ");
}

// Keeps the word currently being written in view, the way Claude's transcript
// follows its own output.
//
// Note the whole reply — text spans and widgets — is in the DOM and laid out
// from the first frame; only opacity animates. So there is no layout growth to
// chase, and "scroll to bottom" would jump straight past the writing. Instead
// this tracks which word is revealed at time t and nudges the scroller only
// when that word would otherwise sit below the fold.
// Tells the stylesheet when the newest reply's text finishes writing, so the
// widget sections can queue up behind it instead of guessing.
//
// This has to be measured rather than hardcoded: the text is revealed word by
// word at WORD_STEP_MS, so a three-word answer finishes in ~380ms and a
// thirty-word one in ~1.6s. A fixed CSS delay would either overlap the typing
// on long answers or leave a dead gap on short ones.
function publishRevealBase() {
  const overlay = document.querySelector(".chat-overlay");
  if (!overlay) return;
  const newest = document.querySelector(".chat-scroll .chat-msg:last-child");
  const words = newest ? newest.querySelectorAll(".ai-text .w") : [];
  // + the word's own fade duration, so the last word has fully landed.
  const base = words.length ? wordDelay(words.length - 1) + 240 : 0;
  overlay.style.setProperty("--reveal-base", `${base}ms`);

  // Everything after .ai-text is a section. Chips land one step after the last
  // one, so a single-section reply doesn't sit through four empty beats.
  const sections = newest && newest.classList.contains("ai-block") ? Math.max(0, newest.children.length - 1) : 0;
  const step = 150;
  overlay.style.setProperty("--reveal-chips", `${base + Math.min(sections, 5) * step}ms`);
}

// Follows a new reply as it reveals. Deliberately does NOT jump anywhere first:
// the previous version anchored the reply's top the instant it rendered, so the
// page moved before a single word had appeared. The view now stays exactly
// where the user left it and is pulled down only by content actually arriving.
function revealNewestReply() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // No chase without motion — just put the reply on screen.
    const sc = document.getElementById("chatScroll");
    const newest = sc && sc.lastElementChild;
    if (!sc || !newest) return;
    const delta = newest.getBoundingClientRect().top - sc.getBoundingClientRect().top;
    sc.scrollTop = Math.max(0, Math.min(sc.scrollTop + delta - 12, sc.scrollHeight - sc.clientHeight));
    return;
  }
  followReveal();
}

// Builds the reply's reveal timeline — every word, then every section and card,
// in the order they actually appear — and keeps whatever is arriving right now
// in view. Because the timeline is read from the live animation delays, it
// covers the section sequencing for free rather than assuming a shape.
function followReveal() {
  const scroller = document.getElementById("chatScroll");
  const block = scroller && scroller.querySelector(".chat-msg.ai-block:last-child");
  if (!block) return;

  const timeline = [];
  block.querySelectorAll(".ai-text .w").forEach((w) => {
    timeline.push({ el: w, at: parseFloat(w.style.animationDelay) || 0 });
  });
  block.querySelectorAll("*").forEach((el) => {
    if (el.closest(".ai-text")) return;
    const cs = getComputedStyle(el);
    if (cs.animationName === "none") return;
    timeline.push({ el, at: (parseFloat(cs.animationDelay) || 0) * 1000 });
  });
  if (!timeline.length) return;
  timeline.sort((a, b) => a.at - b.at);

  let cancelled = false;
  const release = () => { cancelled = true; cleanup(); };
  const cleanup = () => {
    scroller.removeEventListener("wheel", release);
    scroller.removeEventListener("touchstart", release);
  };
  // The moment the user takes over, stop fighting them for the scroll.
  scroller.addEventListener("wheel", release, { passive: true });
  scroller.addEventListener("touchstart", release, { passive: true });

  const started = performance.now();
  const endsAt = timeline[timeline.length - 1].at + 300;
  const bottomGap = 100; // keep the arriving line this far off the bottom edge
  const chase = 0.22;    // fraction of the remaining distance closed per frame
  // Ceiling on a single frame's movement (~1300px/s at 60fps). Without it, a
  // reply that lands far below the fold closes 22% of a huge gap on the first
  // frame — measured at 108px, which reads as a lurch before settling.
  const maxStep = 22;

  const tick = (now) => {
    if (cancelled) return;
    const elapsed = now - started;

    // The latest thing that has started revealing.
    let live = null;
    for (const item of timeline) {
      if (item.at > elapsed) break;
      live = item;
    }
    if (live) {
      const rect = live.el.getBoundingClientRect();
      const view = scroller.getBoundingClientRect();
      const overshoot = rect.bottom - (view.bottom - bottomGap);
      // Ease toward it rather than snapping — a per-frame jump to the exact
      // position reads as a series of small teleports.
      if (overshoot > 1) scroller.scrollTop += Math.min(overshoot * chase, maxStep);
    }

    if (elapsed < endsAt) requestAnimationFrame(tick);
    else cleanup();
  };
  requestAnimationFrame(tick);
}

// Moderator instrumentation (BUILD-BRIEF §6): open_chat, quick_card,
// freetext_send, followup_tap, intent_matched, intent_unmatched (with the
// query), reached_booking, book_now. Exported as JSON via the chat header
// history icon — the unanswered-query list is the richest signal for
// deciding what a live LLM phase needs to cover.
function logEvent(type, data) {
  state.sessionLog.push({ type, ts: Date.now(), ...data });
  localStorage.setItem("almosafer.sessionLog", JSON.stringify(state.sessionLog));
}

// Exposed on window so the log stays retrievable while the header button is
// hidden — the moderator runs exportSessionLog() in the console.
window.exportSessionLog = exportSessionLog;

function exportSessionLog() {
  const blob = new Blob([JSON.stringify(state.sessionLog, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `almosafer-session-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function showToast(msg) {
  state.toast = msg;
  render();
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => {
    state.toast = null;
    render();
  }, 2400);
}

// Prices stay in Western digits in both languages. `ar-EG` renders Arabic-Indic
// numerals AND the Arabic thousands separator (١٬٢٩٩), which is correct
// typography but not how prices are shown in the market — and it made the same
// figure unrecognisable between the two languages. Counts and dates authored in
// the record keep their Arabic-Indic form; this is prices only.
function fmtPrice(n) {
  return n.toLocaleString("en-US");
}

// Official Saudi Riyal Symbol (SAR), vector traced from SAMA's released artwork.
const RIYAL_SVG = `<svg class="sar-icon" viewBox="0 0 1124.14 1256.39" fill="currentColor" aria-label="SAR"><path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"/><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"/></svg>`;

function currencyHtml(amount) {
  return `<span class="currency"><span class="sar">${RIYAL_SVG}</span>${fmtPrice(amount)}</span>`;
}

// ---------------------------------------------------------------------------
// Screen renderers — each returns an HTML string for #app's .phone container.
// ---------------------------------------------------------------------------

function renderSplash() {
  const s = t();
  const lang = state.lang || "en";
  return `
    <div class="splash">
      <div class="splash-logo">${ICONS.pin}</div>
      <h1>${s.appName}</h1>
      <p class="tagline">Discover the finest hotels in Dubai</p>
      <p class="tagline">اكتشف أفضل الفنادق في دبي</p>

      <div class="splash-section">
        <div class="splash-section-label">Appearance&nbsp;/&nbsp;المظهر</div>
        <div class="seg-toggle">
          <button data-action="set-theme" data-value="light" class="${state.theme === "light" ? "active" : ""}">☀️ Light</button>
          <button data-action="set-theme" data-value="dark" class="${state.theme === "dark" ? "active" : ""}">🌙 Dark</button>
        </div>
      </div>

      <div class="splash-section">
        <div class="splash-section-label">Choose your language&nbsp;/&nbsp;اختر لغتك</div>
        <div class="lang-row" data-action="set-lang" data-value="en">
          <span class="flag">🇬🇧</span>
          <div class="lang-main">
            <div class="lang-name">English</div>
            <div class="lang-sub">Left to right</div>
          </div>
          <span class="radio"></span>
        </div>
        <div class="lang-row" data-action="set-lang" data-value="ar">
          <div class="lang-main" style="text-align:end">
            <div class="lang-name">العربية</div>
            <div class="lang-sub">من اليمين إلى اليسار</div>
          </div>
          <span class="flag" style="margin-inline-start:14px;margin-inline-end:0">🇸🇦</span>
          <span class="radio"></span>
        </div>
      </div>
    </div>
  `;
}

function renderHotelCard(hotel) {
  const s = t();
  const isFav = state.favorites.has(hotel.id);
  return `
    <div class="hotel-card" data-action="open-hotel" data-id="${hotel.id}">
      <img src="${hotel.hero}" alt="${escapeHtml(hotel.name[state.lang || "en"])}" loading="lazy" />
      <div class="hotel-card-body">
        <div class="hotel-card-row">
          <div>
            <p class="hotel-card-name">${hotel.name[state.lang || "en"]}</p>
            <p class="hotel-card-meta">${s.starHotel(hotel.stars)} · ${hotel.area[state.lang || "en"]}</p>
          </div>
          <div class="hotel-card-price">
            <div class="amount">${currencyHtml(hotel.price)}</div>
            <div class="per">${s.perNights(hotel.nights)}</div>
          </div>
        </div>
        <div class="hotel-card-rating">
          <span class="score-badge">${hotel.rating}</span>
          <span class="score-star">${ICONS.starSmall}</span>
          <span class="score-word">${hotel.ratingWord[state.lang || "en"]}</span>
          <span class="score-count">${s.reviewsCount(hotel.reviewCount)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderList() {
  const s = t();
  const list = state.showFavoritesOnly ? HOTELS.filter((h) => state.favorites.has(h.id)) : HOTELS;
  return `
    <div class="topbar">
      <button class="icon-btn" data-action="back-to-splash" title="Language & appearance">${ICONS.globe}</button>
      <div class="title-block">
        <h2>Dubai</h2>
        <div class="sub">2 ${s.guests} · 12 Jul – 14 Jul</div>
      </div>
      <button class="icon-btn" data-action="toggle-fav-filter" title="Favorites">
        ${ICONS.heart(state.showFavoritesOnly)}
      </button>
    </div>
    <div class="filter-bar">
      <button class="pill-btn" data-action="open-sheet" data-sheet="filters">${ICONS.sliders} ${s.filters}</button>
      <button class="pill-btn" data-action="open-sheet" data-sheet="sort">${ICONS.sort} ${s.sort}</button>
      <button class="pill-btn" data-action="open-sheet" data-sheet="locations">${s.popularLocations} ${ICONS.chevronDown}</button>
    </div>
    <div class="hotel-list">
      ${list.length ? list.map(renderHotelCard).join("") : `<p style="text-align:center;color:var(--text-muted);padding:40px 0;">${s.noFavorites}</p>`}
    </div>
  `;
}

function landmarkIcon(tagEn) {
  const map = { Popular: ICONS.landmark, Shopping: ICONS.bag, Dining: ICONS.utensils, Transport: ICONS.plane, Beach: ICONS.waves };
  return map[tagEn] || ICONS.mapPin;
}

function renderRatingBreakdown(hotel) {
  const s = t();
  const rows = [
    [ICONS.mapPin, s.location, hotel.ratingBreakdown.location],
    [ICONS.sparkle, s.cleanliness, hotel.ratingBreakdown.cleanliness],
    [ICONS.bell, s.service, hotel.ratingBreakdown.service],
  ];
  return rows
    .map(
      ([icon, label, score]) => `
      <div class="breakdown-item">
        <div class="b-row"><span class="b-icon">${icon}</span><span>${label}</span><span class="b-score">${score}</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${(score / 10) * 100}%"></div></div>
      </div>
    `
    )
    .join("");
}

function renderRoomCard(hotel, room, roomIndex) {
  const s = t();
  const lang = state.lang || "en";
  const expanded = !!state.expandedRooms[`${hotel.id}:${roomIndex}`];
  return `
    <div class="room-card" data-room-card="${hotel.id}:${roomIndex}">
      <div class="room-card-top">
        <img src="${room.img}" alt="${escapeHtml(room.name[lang])}" loading="lazy" />
        <div>
          <div class="rc-name">${room.name[lang]} <span class="rc-view">${room.view[lang]}</span></div>
          <div class="rc-meta">${s.size} ${room.size} m² · ${room.adults} ${s.adults}${room.bed ? ` · ${room.bed[lang]}` : ""}</div>
        </div>
      </div>
      <div class="room-card-actions">
        <button data-action="view-room-details" data-hotel="${hotel.id}" data-room="${roomIndex}">${s.viewRoomDetails}</button>
        <button data-action="toggle-room" data-hotel="${hotel.id}" data-room="${roomIndex}">${expanded ? s.hideOptions : s.showOptions}</button>
      </div>
      ${
        expanded
          ? `<div class="room-options">
              ${room.rates
                .map((rate, rateIndex) => {
                  const key = `${hotel.id}:${roomIndex}:${rateIndex}`;
                  const selected = !!state.selectedRates[key];
                  return `
                  <div class="rate-row">
                    <div class="rate-name">${rate.name[lang]}</div>
                    <div class="rate-tags">${rate.tags[lang].join(" · ")}</div>
                    <div class="rate-bottom">
                      <div class="rate-price">
                        ${rate.pay ? `<span style="font-size:12px;color:var(--text-muted)">${rate.pay[lang]}</span><br/>` : ""}
                        <span class="amount">${currencyHtml(rate.price)}</span>
                        <span class="per">${s.perNights(hotel.nights)}</span>
                      </div>
                      <button class="select-btn ${selected ? "selected" : ""}" data-action="select-rate" data-key="${key}">
                        ${selected ? s.selected : s.select}
                      </button>
                    </div>
                  </div>
                `;
                })
                .join("")}
            </div>`
          : ""
      }
    </div>
  `;
}

function renderDetail() {
  const hotel = getHotel(state.currentHotelId);
  const s = t();
  const lang = state.lang || "en";
  const isFav = state.favorites.has(hotel.id);
  const dateIdx = state.selectedDateIndex[hotel.id] ?? hotel.priceCalendar.findIndex((d) => d.tag === "selected");

  return `
    <div class="detail-hero">
      <button class="icon-btn hero-back-btn" data-action="back">${ICONS.back}</button>
      <div class="hero-actions">
        <button class="icon-btn" data-action="share" data-id="${hotel.id}">${ICONS.share}</button>
        <button class="icon-btn" data-action="toggle-fav" data-id="${hotel.id}">${ICONS.heart(isFav)}</button>
      </div>
      <img class="detail-hero-main" src="${hotel.hero}" alt="" data-action="open-gallery" data-id="${hotel.id}" />
      <div class="detail-hero-thumbs">
        <div class="thumb-wrap" data-action="open-gallery" data-id="${hotel.id}"><img src="${hotel.thumbs[0]}" alt="" /></div>
        <div class="thumb-wrap" data-action="open-gallery" data-id="${hotel.id}">
          <img src="${hotel.thumbs[1]}" alt="" />
          <div class="thumb-overlay">${hotel.photoCount}+</div>
        </div>
      </div>
    </div>

    <div class="detail-body">
      <div class="detail-title-row">
        <div>
          <h1>${hotel.name[lang]}</h1>
          <div class="detail-meta">${s.starHotel(hotel.stars)} · ${hotel.address[lang]}</div>
        </div>
      </div>

      <div class="ai-banner ai-glow" id="aiBanner" data-action="open-chat" data-id="${hotel.id}">
        <div class="ai-icon">${ICONS.sparkle}</div>
        <div class="ai-text">
          <div class="ai-title">${s.askAiTitle}</div>
          <div class="ai-sub">${s.askAiSub}</div>
        </div>
        <span class="chev">${ICONS.chevronRight}</span>
      </div>

      <div class="rating-row">
        <div class="rating-summary-card">
          <div class="big-score">${hotel.rating} ${ICONS.star}</div>
          <div class="based-on">${s.basedOnReviews(hotel.basedOn)}</div>
          <div class="quote">&ldquo;${hotel.quote[lang]}&rdquo;</div>
          <button class="see-all" data-action="scroll-to" data-target="reviews">${s.seeAllReviews}</button>
        </div>
        <div class="rating-breakdown-card">${renderRatingBreakdown(hotel)}</div>
      </div>

      <h2 class="section-heading" id="reviews">${s.recentReviews}</h2>
      <div class="review-scroll">
        ${hotel.reviews
          .map(
            (r) => `
          <div class="review-card">
            <div class="review-score">${ICONS.star} ${r.score.toFixed(1)}</div>
            <p class="review-text">&ldquo;${r.text[lang]}&rdquo;</p>
            <div class="review-author">${r.author} · ${r.date[lang]}</div>
          </div>
        `
          )
          .join("")}
      </div>

      <h2 class="section-heading">${s.location}</h2>
      <div class="location-address">${hotel.address[lang]}</div>
      <div class="real-map-wrap">
        <div id="detail-map" class="real-map" data-hotel="${hotel.id}"></div>
        <button class="icon-btn map-expand-btn" data-action="map-fit" data-map="detail" title="Recenter map">${ICONS.expand}</button>
      </div>

      <h3 class="landmarks-heading">${s.landmarksHeading}</h3>
      <div class="landmark-grid">
        ${hotel.landmarks
          .map(
            (l, i) => `
          <div class="landmark-cell" data-action="select-landmark" data-map="detail" data-index="${i}">
            <div class="lm-tag-row"><span class="lm-icon">${landmarkIcon(l.tag.en)}</span><span class="lm-tag">${l.tag[lang]}</span></div>
            <div class="lm-name-row"><span class="lm-name">${l.name[lang]}</span><span class="lm-dist">${distLabel(l.dist, lang)}</span></div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="rooms-tabs">
        <button class="rooms-tab active" data-action="rooms-tab" data-tab="rooms">${s.availableRooms}</button>
        <button class="rooms-tab" data-action="rooms-tab" data-tab="details">${s.propertyDetails}</button>
      </div>
      <div class="rooms-toolbar">
        <div class="rooms-dates">${ICONS.calendar} ${currentDateLabel(hotel, lang)}</div>
        <div class="rooms-guests">${ICONS.users} 2 ${s.guests}</div>
      </div>
      <div class="explore-dates-heading">${ICONS.calendar} ${s.exploreDates}</div>
      <div class="date-strip">
        ${hotel.priceCalendar
          .map((d, i) => {
            const active = i === dateIdx;
            const anchor = hotel.priceCalendar.find((x) => x.tag === "selected");
            let topLabel = "";
            if (d.tag === "higher") {
              const diff = d.price - (anchor ? anchor.price : d.price);
              topLabel = `<div class="dc-toplabel higher">${currencyHtml(diff)}<span style="margin-inline-start:3px">${s.higher}</span></div>`;
            } else if (d.tag === "selected") {
              topLabel = `<div class="dc-toplabel selected">${cs("yourDates")}</div>`;
            } else if (d.tag === "best") {
              topLabel = `<div class="dc-toplabel best">${s.bestPrice(d.save)}</div>`;
            } else if (d.tag === "cheaper") {
              topLabel = `<div class="dc-toplabel best">${cs("save")} ${d.save}</div>`;
            }
            return `
            <div class="date-chip ${active ? "selected" : ""}" data-action="pick-date" data-hotel="${hotel.id}" data-index="${i}">
              ${topLabel}
              <div class="dc-price">${currencyHtml(d.price)}</div>
            </div>
          `;
          })
          .join("")}
      </div>
      <div class="date-note">${s.priceNote}</div>

      <div class="chip-row">
        <button class="filter-chip active">${s.breakfastIncluded}</button>
        <button class="filter-chip">${s.freeCancellation}</button>
        <button class="filter-chip">${s.withView}</button>
      </div>

      ${hotel.rooms.map((room, i) => renderRoomCard(hotel, room, i)).join("")}
    </div>

    <button class="fab-ai ai-glow" id="aiFab" data-action="open-chat" data-id="${hotel.id}" title="${s.fabTip}">${ICONS.sparkle}</button>
    ${state.fabTipVisible ? `<div class="fab-tip" id="aiFabTip">${s.fabTip}</div>` : ""}
  `;
}

// Terminal screen reached from any "Book now" / rate-select — the prototype
// deliberately stops before a real reservation. Offers a way back into the
// chat (context preserved) or a full reset for the next test participant.
function renderEnd() {
  const s = t();
  const hotel = getHotel(state.endHotelId || state.currentHotelId);
  return `
    <div class="end-screen">
      <div class="end-icon ai-glow">${ICONS.checkCircle}</div>
      <h1 class="end-title">${s.endTitle}</h1>
      <p class="end-body">${s.endBody}</p>
      ${hotel ? `<div class="end-context">${hotel.name[state.lang || "en"]} · ${currentDateLabel(hotel, state.lang || "en")}</div>` : ""}
      <div class="end-actions">
        <button class="btn-primary" data-action="end-back-to-chat">${s.endBackToChat}</button>
        <button class="pill-btn end-restart" data-action="end-restart">${ICONS.history} ${s.endRestart}</button>
      </div>
    </div>
  `;
}

function renderGallery() {
  const hotel = getHotel(state.currentHotelId);
  const s = t();
  const lang = state.lang || "en";
  const cats = ["property", "rooms", "spa", "gym", "food"];
  const activeCat = hotel.gallery[state.galleryCategory] ? state.galleryCategory : "property";
  const imgs = hotel.gallery[activeCat] || [];

  return `
    <div class="topbar">
      <button class="icon-btn" data-action="back">${ICONS.back}</button>
      <div class="title-block"><h2>${s.photos}</h2></div>
      <div style="width:40px"></div>
    </div>
    <div class="gallery-tabs">
      ${cats
        .filter((c) => hotel.gallery[c] && hotel.gallery[c].length)
        .map(
          (c) => `
        <button class="pill-btn ${c === activeCat ? "active" : ""}" data-action="gallery-tab" data-cat="${c}">${s.galleryTabs[c]}</button>
      `
        )
        .join("")}
    </div>
    <div class="gallery-grid">
      <div class="gallery-cat-heading">${s.galleryTabs[activeCat]}</div>
      ${imgs[0] ? `<img class="g-hero" src="${imgs[0]}" alt="" />` : ""}
      <div class="g-row">
        ${imgs
          .slice(1)
          .map((src) => `<img src="${src}" alt="" />`)
          .join("")}
      </div>
    </div>
    <div class="sticky-footer">
      <div>
        <div class="sf-label">${s.startingFrom}</div>
        <div class="sf-price">${currencyHtml(hotel.priceCalendar.find((d) => d.tag === "best")?.price || hotel.price)}</div>
      </div>
      <button class="btn-primary" data-action="back">${s.viewRooms}</button>
    </div>
  `;
}

// ---------------------------------------------------------------------------
// Overlays
// ---------------------------------------------------------------------------

// Only the most recent AI response's chips are shown, pinned directly above the
// composer so the next action is always in reach without scrolling. Kept to a
// single scrolling row — as a wrapping block this cost ~180px of fixed chrome
// per turn on a phone; it is now ~41px.
// `data-intent` (not raw text) drives resolution — see resolveIntent() in data.js.
function renderPinnedFollowUps(messages) {
  const last = [...messages].reverse().find((m) => m.role === "ai" && m.response && m.response.chips && m.response.chips.length);
  if (!last) return "";
  const chipHtml = (chip) =>
    `<button class="filter-chip followup-chip ${chip.advance ? "go" : ""}" data-action="chat-followup" data-intent="${chip.intent}" data-label="${escapeHtml(chip.label)}">${escapeHtml(chip.label)} ${ICONS.chevronRight}</button>`;

  // Two lines, one pill style throughout: topic chips scroll across the full
  // width, the advance CTA is the same pill on its own line beneath them.
  // Sharing one line does not work — the CTA took half the width and the topic
  // behind it was clipped mid-word, which read as a broken overlap. "Always one
  // tap to booking from anywhere in the conversation" is a product rule
  // (DECISIONS.md), so the CTA cannot simply scroll away with the topics.
  const advance = last.response.chips.find((c) => c.advance);
  const topics = last.response.chips.filter((c) => !c.advance);

  // Same rule as the messages: the chips only animate for a new turn, not every
  // time the transcript happens to re-render.
  return `
    <div class="followup-bar${state.revealPending ? " revealing" : ""}">
      ${topics.length ? `<div class="followup-row">${topics.map(chipHtml).join("")}</div>` : ""}
      ${advance ? `<div class="followup-advance-row">${chipHtml(advance)}</div>` : ""}
    </div>
  `;
}

function reviewInitials(author) {
  return author.split(" ").map((p) => p[0]).join("").slice(0, 2);
}

function renderMiniReviewCard(review, lang) {
  const short = review.text[lang].length > 130 ? review.text[lang].slice(0, 130) + "…" : review.text[lang];
  // Date sits under the name rather than below the quote — it buys back a whole
  // line of card height, and name + date read as one attribution block.
  return `
    <div class="chat-card">
      <div class="chat-review-head">
        <span class="chat-avatar">${reviewInitials(review.author)}</span>
        <span class="chat-review-who">
          <span class="chat-review-name">${review.author}</span>
          ${review.date[lang] ? `<span class="chat-review-date">${review.date[lang]}</span>` : ""}
        </span>
        <span class="chat-review-score">${ICONS.star} ${review.score.toFixed(1)}</span>
      </div>
      <p class="chat-review-text">&ldquo;${short}&rdquo;</p>
    </div>
  `;
}

// Title + swipe affordance above a review rail. The chevrons are real controls,
// not decoration — a visible chevron that does nothing when tapped is worse than
// no chevron. There is no chevronLeft icon in the set; the left one is
// chevronRight mirrored, the same trick the RTL rules use.
// `title` overrides the default label — the location rail carries the location
// score in its heading instead, so it does not need a second title line.
function renderRevrailHead(title, titleClass) {
  const arrow = (dir) =>
    `<button class="chat-revrail-arrow${dir < 0 ? " flip" : ""}" data-action="revrail-scroll" data-dir="${dir}" aria-label="${cs("swipeMore")}">${ICONS.chevronRight}</button>`;
  return `
    <div class="chat-revrail-head">
      <span class="chat-revrail-title${titleClass ? " " + titleClass : ""}">${title || cs("recentReviews")}</span>
      <span class="chat-revrail-nav">${arrow(-1)}${arrow(1)}</span>
    </div>
  `;
}

// kind:"reviews" — merged score-card + horizontal review rail. `scoreMode`
// "overall" shows the full rating breakdown; "category" shows just that one
// category plus an overall pill. `topic` selects which reviews surface first
// in the rail (topReviewsFor falls back to the rest of the corpus).
function renderReviewsWidget(hotel, lang, widget) {
  const s = t();
  const reviews = topReviewsFor(hotel, widget.topic, 3);
  const revRail = `
    <div class="chat-revrail-block">
      ${renderRevrailHead()}
      <div class="chat-revrail">${reviews.map((r) => renderMiniReviewCard(r, lang)).join("")}</div>
    </div>
  `;

  if (widget.scoreMode === "category") {
    // The category score is the FIRST card in the same rail as the reviews, not
    // a fixed panel beside it. One scroller means one gesture, equal card
    // heights, and the row bleeds off the screen edge as a single component.
    return `
      <div class="chat-revrail-block">
        ${renderRevrailHead()}
        <div class="chat-revrail">
          <div class="chat-card chat-score-card">
            <div class="chat-score-big">${hotel.ratingBreakdown[widget.category]}</div>
            <div class="chat-score-word">${s[widget.category] || widget.category}</div>
            <span class="chat-overall-pill">${ICONS.star} ${hotel.rating} ${cs("overall")}</span>
          </div>
          ${reviews.map((r) => renderMiniReviewCard(r, lang)).join("")}
        </div>
      </div>
    `;
  }

  // Main score + category breakdown sit side by side; the review carousel
  // runs the full card width beneath, instead of being squeezed into a
  // narrow third column.
  return `
    <div class="chat-scorerow">
      <div class="chat-card chat-score-hero">
        <div class="chat-score-big">${hotel.rating}${ICONS.star}</div>
        <div class="chat-score-word">${s.basedOnReviews(hotel.basedOn)}</div>
        <div class="chat-score-quote">&ldquo;${hotel.quote[lang]}&rdquo;</div>
      </div>
      <div class="chat-card chat-score-breakdown">${renderRatingBreakdown(hotel)}</div>
    </div>
    <div class="chat-revrail-wrap">${revRail}</div>
  `;
}

// kind:"location" — existing map + full ranked landmark list (distance +
// drive time), plus a Location score pill and one grounding review beneath.
function renderLocationWidget(hotel, lang, uid) {
  const s = t();
  const mapKey = `chat-${uid}`;
  const locationReviews = topReviewsFor(hotel, "location", 4);
  return `
    <div class="real-map-wrap">
      <div id="chat-location-map-${uid}" class="real-map real-map-sm" data-map-key="${mapKey}" data-hotel="${hotel.id}"></div>
      <button class="icon-btn map-expand-btn" data-action="map-fit" data-map="${mapKey}" title="Recenter map">${ICONS.expand}</button>
    </div>
    <div class="chat-landmark-grid">
      ${hotel.landmarks
        .map(
          (lm) => `
        <div class="chat-landmark-card">
          <div class="chat-landmark-avatar">${lm.photo ? `<img src="${lm.photo}" alt="" loading="lazy" />` : landmarkIcon(lm.tag.en)}</div>
          <div class="chat-landmark-body">
            <span class="chat-landmark-tag">${lm.tag[lang]}</span>
            <div class="chat-landmark-name">${lm.name[lang]}</div>
            <div class="chat-landmark-meta">${distLabel(lm.dist, lang)} · ${driveMinutes(lm.dist)} ${cs("minShort")}</div>
          </div>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="chat-revrail-block">
      ${renderRevrailHead(`${cs("guestsRatedLocation")} ${hotel.ratingBreakdown.location}`, "as-body")}
      <div class="chat-revrail">${locationReviews.map((r) => renderMiniReviewCard(r, lang)).join("")}</div>
    </div>
  `;
}

const GALLERY_AMENITY_FALLBACK_ICON = { property: "landmark", rooms: "bed", spa: "sparkle", gym: "dumbbell", food: "utensils" };

// Every hotel has SOME amenity signal (at minimum its photo-gallery
// categories); hotels without an authored amenitiesPremium/Standard list
// (outside this test round's 2 deep hotels) fall back to that generic list
// rather than showing nothing.
function amenityItems(hotel) {
  if (hotel.amenitiesPremium || hotel.amenitiesStandard) {
    return { premium: hotel.amenitiesPremium || [], standard: hotel.amenitiesStandard || [] };
  }
  const s = t();
  const standard = Object.keys(hotel.gallery).map((cat) => ({
    icon: GALLERY_AMENITY_FALLBACK_ICON[cat] || "sparkle",
    label: { en: s.galleryTabs[cat], ar: s.galleryTabs[cat] },
  }));
  return { premium: [], standard };
}

// Premium items get a photo where we have one (see data.js amenitiesPremium)
// — a showcase card, not just an icon row, to read as the standout tier.
function renderPremiumCard(a, lang) {
  const photos = a.photos && a.photos.length ? a.photos : a.photo ? [a.photo] : [];
  // The image is the control, not the whole card — the label stays plain text so
  // the tappable area matches what looks tappable.
  const img = photos.length
    ? `<button class="chat-amcard-photo" data-action="open-amphotos"
        data-photos="${escapeHtml(photos.join("|"))}" data-label="${escapeHtml(a.label[lang])}"
        aria-label="${escapeHtml(a.label[lang])}">
        <img src="${photos[0]}" alt="" loading="lazy" />
        ${photos.length > 1 ? `<span class="chat-amcard-count">${photos.length}</span>` : ""}
      </button>`
    : "";
  return `
    <div class="chat-amcard">
      ${img}
      <div class="chat-amcard-label"><span class="chat-am-icon">${ICONS[a.icon] || ICONS.sparkle}</span>${a.label[lang]}</div>
    </div>
  `;
}

// Full-screen amenity photo viewer. One horizontally snapping strip so native
// swipe works with no JS; the dots follow scroll via syncPhotoViewer(). Mirrors
// the booking carousel rather than inventing a second pattern.
function renderPhotoViewer() {
  const v = state.photoViewer;
  if (!v) return "";
  const multi = v.photos.length > 1;
  return `
    <div class="photo-viewer" data-action="close-photoviewer">
      <div class="photo-viewer-bar" data-action="stop">
        <span class="photo-viewer-title">${escapeHtml(v.label)}</span>
        <button class="icon-btn photo-viewer-close" data-action="close-photoviewer" aria-label="${cs("close")}">${ICONS.close}</button>
      </div>
      <div class="photo-viewer-strip" id="photoViewerStrip" data-action="stop">
        ${v.photos.map((src) => `<img src="${src}" alt="" />`).join("")}
      </div>
      ${
        multi
          ? `<div class="carousel-dots photo-viewer-dots" data-action="stop">
              ${v.photos
                .map((_, i) => `<button class="carousel-dot ${i === v.index ? "active" : ""}" data-action="photoviewer-dot" data-index="${i}"></button>`)
                .join("")}
            </div>`
          : ""
      }
    </div>
  `;
}

// Keeps the viewer's dots in step with native swipe, and scrolls to the photo
// the user actually tapped on open.
function syncPhotoViewer() {
  const strip = document.getElementById("photoViewerStrip");
  if (!strip || !state.photoViewer) return;
  const dots = [...document.querySelectorAll(".photo-viewer-dots .carousel-dot")];
  if (!strip.dataset.positioned) {
    strip.scrollLeft = strip.clientWidth * state.photoViewer.index;
    strip.dataset.positioned = "1";
  }
  strip.addEventListener(
    "scroll",
    () => {
      const i = Math.round(strip.scrollLeft / strip.clientWidth);
      // Track it on state so a re-render reopens on the same photo.
      state.photoViewer.index = i;
      dots.forEach((d, di) => d.classList.toggle("active", di === i));
    },
    { passive: true }
  );
}

function renderStandardRow(a, lang) {
  return `<div class="chat-amitem"><span class="chat-am-icon">${ICONS[a.icon] || ICONS.sparkle}</span>${a.label[lang]}</div>`;
}

// kind:"amenities" — "overview" groups Premium (photo cards) first, then
// Standard (compact icon rows); "single" (e.g. from amenities_pool)
// highlights just one item, with its photo if we have one.
function renderAmenitiesWidget(hotel, lang, widget) {
  const s = t();
  const { premium, standard } = amenityItems(hotel);
  if (widget.mode === "single") {
    const item = [...premium, ...standard].find((a) => a.icon === widget.icon);
    if (!item) return "";
    if (item.photo) return renderPremiumCard(item, lang);
    return `
      <div class="chat-amitem" style="font-size:15px;">
        <span class="chat-am-icon" style="width:34px;height:34px;">${ICONS[item.icon] || ICONS.sparkle}</span>
        <span>${item.label[lang]}</span>
      </div>
    `;
  }
  return `
    ${premium.length ? `<p class="chat-amsec prem">${cs("premium")}</p><div class="chat-amcard-grid">${premium.map((a) => renderPremiumCard(a, lang)).join("")}</div>` : ""}
    ${standard.length ? `<p class="chat-amsec">${cs("standardAmenities")}</p><div class="chat-amrow">${standard.map((a) => renderStandardRow(a, lang)).join("")}</div>` : ""}
  `;
}

// kind:"muslim" — review evidence first (the "why"), then "What's here" and
// "Worth knowing" (the honest vibe note). Grounded only in real data: no qibla
// direction, no halal-certification claim. The vibe note is deliberately
// unflattering where the record warrants it, so a conservative family can
// self-select out BEFORE booking.
function renderMuslimFitWidget(hotel, lang) {
  const fit = hotel.faithFit || { evidence: [], here: [], worth: [] };
  return `
    <div class="chat-revrail" style="margin-bottom:6px;">${fit.evidence.map((e) => renderMiniReviewCard({ ...e, date: { en: "", ar: "" } }, lang)).join("")}</div>
    <div class="chat-faithfit-cols">
      <div class="chat-faithfit-col">
        <p class="chat-amsec prem">${cs("whatsHere")}</p>
        ${fit.here.map((h) => `<div class="chat-faithfit-item"><span class="dot"></span><span>${h[lang]}</span></div>`).join("")}
      </div>
      <div class="chat-faithfit-col">
        <p class="chat-amsec">${cs("worthKnowing")}</p>
        ${fit.worth.map((w) => `<div class="chat-faithfit-item worth"><span class="dot"></span><span>${w[lang]}</span></div>`).join("")}
      </div>
    </div>
  `;
}

// kind:"kv" — one reusable key/value card serving check-in/out, hotel
// policies, children policy and on-site dining (list form).
function renderKvWidget(hotel, lang, widget) {
  // `sections` renders one card per group — used where an answer has two lists
  // that belong together but shouldn't be merged (on-site vs nearby dining).
  // Each card is a top-level sibling, so the sequential reveal steps through
  // them without any extra wiring.
  if (widget.sections) {
    return widget.sections
      .filter((s) => (s.list || []).length)
      .map((s) => renderKvWidget(hotel, lang, { title: s.title, list: s.list }))
      .join("");
  }
  const title = widget.title ? widget.title[lang] || widget.title.en : "";
  const rows = (widget.rows || [])
    .map(
      ([k, v]) =>
        `<div class="chat-kv-row"><span>${k[lang] || k.en}</span><b>${v[lang] || v.en}</b></div>`
    )
    .join("");
  const list = (widget.list || []).map((v) => `<div class="chat-kv-li">${v}</div>`).join("");
  return `
    <div class="chat-card chat-kv">
      ${title ? `<div class="chat-kv-title">${title}</div>` : ""}
      ${rows}${list}
    </div>
  `;
}

// kind:"roomlist" — every matching room as a collapsed card. Uses native
// <details> so expand/collapse needs no JS and survives a full re-render.
// The count line states the match explicitly ("3 of 6 rooms · connecting") so
// a filtered answer is legible at a glance.
function renderRoomListWidget(hotel, lang, widget) {
  let matched = roomsMatching(hotel, widget.filter, lang);
  if (!matched.length) {
    return `<div class="chat-empty-note">${cs("noRoomMatch")}</div>`;
  }
  // "Cheapest room with a king bed" — the answer already said it narrowed to
  // one, so the widget has to narrow the same way, and to the cheapest rate
  // that actually met the requirements.
  if (widget.rank === "cheapest" && matched.length > 1) {
    const best = cheapestMatching(hotel, matched, widget.filter, lang);
    return renderRoomBookingCard(hotel, lang, best.room, best.rate);
  }
  const count = `<div class="chat-roomcount">${matched.length} ${cs("ofWord")} ${hotel.rooms.length} ${cs("ofRooms")}${widget.label ? ` · ${widget.label[lang] || widget.label.en}` : ""}</div>`;
  // A single match has nothing to compare against, so the collapsed row is all
  // cost and no benefit — the guest has to tap to see what they already asked
  // for. Show the full card instead. No RECOMMENDED eyebrow: it is the only
  // room that fits, not a pick. The count line goes too — with one result the
  // answer above it already says "1 of 6 …", word for word.
  if (matched.length === 1) {
    const room = matched[0];
    return renderRoomBookingCard(hotel, lang, room, rateMatchingFilter(room, widget.filter, lang));
  }
  return `
    ${count}
    <div class="chat-roomlist">
      ${matched
        .map((room) => {
          const rate = rateMatchingFilter(room, widget.filter, lang);
          const perNight = Math.round(ratePrice(hotel, rate) / hotel.nights);
          const refundable = isRefundableRate(rate, lang);
          return `
        <details class="chat-roomcard">
          <summary>
            ${room.img ? `<img class="chat-roomcard-thumb" src="${room.img}" alt="" loading="lazy" />` : ""}
            <span class="chat-roomcard-main">
              <span class="chat-roomcard-name">${room.name[lang]}</span>
              <span class="chat-roomcard-sub">${room.view[lang]} · ${cs("sleepsInline")} ${room.sleeps}${room.connecting ? " · " + cs("connectingInline") : ""}</span>
            </span>
            <span class="chat-roomcard-right">
              <span class="chat-roomcard-price">${currencyHtml(perNight)}</span>
              <span class="chat-roomcard-chev">${ICONS.chevronDown}</span>
            </span>
          </summary>
          <div class="chat-roomcard-body">
            <div class="chat-kv-row"><span>${cs("beds")}</span><b>${room.bed ? room.bed[lang] : "—"}</b></div>
            <div class="chat-kv-row"><span>${cs("size")}</span><b>${room.size} m²</b></div>
            <div class="chat-kv-row"><span>${cs("sleeps")}</span><b>${room.sleeps}</b></div>
            <div class="chat-kv-row"><span>${cs("connecting")}</span><b>${room.connecting ? cs("available") : cs("notAvailable")}</b></div>
            <div class="chat-kv-row"><span>${cs("cancellation")}</span><b>${refundable ? cs("freeCancel") : cs("nonRefundable")}</b></div>
            <div class="chat-roomcard-cta">
              <button class="btn-primary booking-book-btn" data-action="chat-book-now" data-hotel="${hotel.id}">${lang === "ar" ? "احجز الآن" : "Book now"}</button>
            </div>
          </div>
        </details>
      `;
        })
        .join("")}
    </div>
  `;
}

// The currently active date for a hotel — reflects a date picked from the
// chat's cheaper-dates widget (or the detail page's date strip, same shared
// state) so the "Now viewing" divider stays truthful after a switch.
// A rate is refundable only if a tag positively says so. Note the negative
// lookahead: a naive /refundable/ also matches "Non-refundable", which would
// wrongly advertise free cancellation on a non-refundable rate — exactly the
// kind of confidently-wrong policy claim the brief calls the worst failure.
// Always tested against the ENGLISH tags, whatever the display language.
// The regex only knows English, so reading rate.tags.ar made every rate look
// non-refundable in Arabic — and cheapestRefundable() silently falls back to
// "all rates" when nothing matches, so an Arabic participant could be told
// "lowest refundable rate" above a rate that is not refundable. That is the
// confidently-wrong policy claim DECISIONS.md calls the worst failure mode.
// The tag arrays are parallel, so the English one is the canonical semantics.
// `lang` is kept because callers pass it and may need it if the tags diverge.
function isRefundableRate(rate, lang) {
  const tags = (rate.tags && (rate.tags.en || rate.tags[lang])) || [];
  return tags.some((tg) => /free cancellation|(?<!non-)\brefundable/i.test(tg));
}

function currentDateLabel(hotel, lang) {
  const anchorIdx = hotel.priceCalendar.findIndex((d) => d.tag === "selected");
  const idx = state.selectedDateIndex[hotel.id] ?? anchorIdx;
  const entry = hotel.priceCalendar[idx];
  if (entry.dateRange) return entry.dateRange[lang];
  if (entry.tag === "selected") return lang === "ar" ? "١٠ – ١٦ سبتمبر" : "10 Sep – 16 Sep";
  return entry.label[lang];
}

// Room rates are authored against the user's original ("selected") dates.
// When a cheaper date is picked we scale every rate by that date's ratio to
// the anchor, so the saving advertised on the date card actually flows
// through to the room prices instead of the two contradicting each other.
function dateMultiplier(hotel) {
  const anchorIdx = hotel.priceCalendar.findIndex((d) => d.tag === "selected");
  const idx = state.selectedDateIndex[hotel.id] ?? anchorIdx;
  const anchor = hotel.priceCalendar[anchorIdx];
  const picked = hotel.priceCalendar[idx];
  if (!anchor || !picked || !anchor.price) return 1;
  return picked.price / anchor.price;
}

function ratePrice(hotel, rate) {
  return Math.round(rate.price * dateMultiplier(hotel));
}

// kind:"cheaper_dates" — only dates cheaper than the user's are shown, each
// leading with a "Save X" pill; "Your dates" stays anchored on the left. If
// nothing is cheaper, an honest empty state instead of an empty-feeling strip.
function renderCheaperDatesWidget(hotel, lang) {
  const s = t();
  const anchorIdx = hotel.priceCalendar.findIndex((d) => d.tag === "selected");
  const dateIdx = state.selectedDateIndex[hotel.id] ?? anchorIdx;
  const anchor = hotel.priceCalendar[anchorIdx];
  const cheaperEntries = hotel.priceCalendar
    .map((d, i) => ({ d, i }))
    .filter(({ d }) => d.tag === "best" || d.tag === "cheaper");
  if (!cheaperEntries.length) {
    return `<div class="chat-empty-note">${cs("noCheaperDates")}</div>`;
  }
  return `
    <div class="chat-datestrip">
      ${
        anchor
          ? `
        <div class="chat-datecard ${dateIdx === anchorIdx ? "active" : ""}" data-action="pick-date" data-hotel="${hotel.id}" data-index="${anchorIdx}">
          <div class="dc-toplabel selected">${cs("yourDates")}</div>
          <div class="pr">${currencyHtml(anchor.price)}</div>
        </div>
      `
          : ""
      }
      ${cheaperEntries
        .map(
          ({ d, i }) => `
        <div class="chat-datecard ${dateIdx === i ? "active" : ""}" data-action="pick-date" data-hotel="${hotel.id}" data-index="${i}">
          <div class="dc-toplabel best">${cs("save")} ${d.save}</div>
          <div class="pr">${currencyHtml(d.price)}</div>
          <div class="dr">${d.dateRange ? d.dateRange[lang] : d.label[lang]}</div>
        </div>
      `
        )
        .join("")}
    </div>
    <div class="chat-revrail-cap">${cs("tapDateToSwitch")}</div>
  `;
}

// kind:"rooms", mode "total_cost" — the highest-leverage single add per the
// brief: nights + deposit + tourism fee = total, expanded from the nightly
// rate the static page already shows.
function renderTotalCostWidget(hotel, lang) {
  const room = hotel.rooms[0];
  const rate = room.rates[0];
  const fees = hotel.fees || { depositPerStay: 0, touristFeePerNight: 0 };
  const nights = hotel.nights;
  const touristFeeTotal = fees.touristFeePerNight * nights;
  const roomTotal = ratePrice(hotel, rate);
  const total = roomTotal + fees.depositPerStay + touristFeeTotal;
  return `
    <div class="chat-card" style="padding:0;overflow:hidden;">
      ${room.img ? `<img class="chat-card-photo" src="${room.img}" alt="" loading="lazy" />` : ""}
      <div style="padding:16px;">
        <div class="chat-card-title">${room.name[lang]} · ${nights} ${cs("nights")}</div>
        <div class="chat-cost-row"><span>${cs("roomRate")} (${nights} ${cs("nights")})</span><span>${currencyHtml(roomTotal)}</span></div>
        <div class="chat-cost-row"><span>${cs("refundableDeposit")}</span><span>${currencyHtml(fees.depositPerStay)}</span></div>
        <div class="chat-cost-row"><span>${cs("tourismFee")} (${nights} × ${fees.touristFeePerNight})</span><span>${currencyHtml(touristFeeTotal)}</span></div>
        <div class="chat-cost-row total"><span>${cs("total")}</span><span>${currencyHtml(total)}</span></div>
      </div>
    </div>
  `;
}

// kind:"rooms", mode "cheapest" — lowest rate across all rooms that's
// tagged refundable; falls back to the lowest rate overall if none are.
function renderCheapestRoomWidget(hotel, lang) {
  const flat = hotel.rooms.flatMap((room) => room.rates.map((rate) => ({ room, rate })));
  const refundable = flat.filter(({ rate }) => isRefundableRate(rate, lang));
  const pool = refundable.length ? refundable : flat;
  const cheapest = pool.reduce((min, cur) => (cur.rate.price < min.rate.price ? cur : min), pool[0]);
  return renderRoomBookingCard(hotel, lang, cheapest.room, cheapest.rate, { showPick: false });
}

// kind:"soft_redirect" — leads with something useful (top reviews) instead
// of a bare "not found", per the brief's soft-redirect requirement.
function renderSoftRedirectWidget(hotel, lang, widget) {
  const reviews = (widget.reviews && widget.reviews.length ? widget.reviews : topReviewsFor(hotel, "overall", 2));
  return `<div class="chat-revrail">${reviews.map((r) => renderMiniReviewCard(r, lang)).join("")}</div>`;
}

// Single switch from a response-contract `kind` to its widget HTML. `null`
// (text-only) and unrecognized kinds render nothing extra beyond `text`.
function renderResponseWidget(response, hotel, lang, uid) {
  switch (response.kind) {
    case "reviews":
      return renderReviewsWidget(hotel, lang, response.widget);
    case "location":
      return renderLocationWidget(hotel, lang, uid);
    case "amenities":
      return renderAmenitiesWidget(hotel, lang, response.widget);
    case "muslim":
      return renderMuslimFitWidget(hotel, lang);
    case "cheaper_dates":
      return renderCheaperDatesWidget(hotel, lang);
    case "kv":
      return renderKvWidget(hotel, lang, response.widget);
    case "roomlist":
      return renderRoomListWidget(hotel, lang, response.widget);
    case "rooms":
      if (response.widget.mode === "total_cost") return renderTotalCostWidget(hotel, lang);
      if (response.widget.mode === "cheapest") return renderCheapestRoomWidget(hotel, lang);
      return renderBookingCard(hotel, lang);
    case "soft_redirect":
      return renderSoftRedirectWidget(hotel, lang, response.widget);
    default:
      return "";
  }
}

// One room-card layout shared by the "recommended" booking card and the
// cheapest-refundable result, so both read identically. `opts.showPick`
// toggles the RECOMMENDED eyebrow + "top pick" line (off for cheapest, which
// is picked on price, not on our recommendation).
function renderRoomBookingCard(hotel, lang, room, rate, opts = {}) {
  const s = t();
  const perNight = Math.round(ratePrice(hotel, rate) / hotel.nights);
  // Lead with this room type's own photo, then the rest of the room gallery.
  const images = [room.img, ...(hotel.gallery.rooms || []).filter((src) => src !== room.img)].filter(Boolean).slice(0, 5);
  const imgIndex = 0;
  const isRefundable = isRefundableRate(rate, lang);
  const chips = rate.tags[lang] || [];

  // Four facts, in this order: view, size, capacity, connecting. Replaces the
  // old rate-name/bed/adults pair of lines — those repeated what the rate chips
  // and the room list already say, and cost the card two lines.
  const facts = [room.view[lang]];
  if (room.bed) facts.push(room.bed[lang]);
  facts.push(`${room.size} m²`, `${cs("fitsInline")} ${room.sleeps}`);
  if (room.connecting) facts.push(cs("connectingInline"));

  return `
    <div class="chat-card booking-card">
      <div class="booking-media">
        <div class="booking-carousel">
          ${images.map((src) => `<img src="${src}" alt="" loading="lazy" />`).join("")}
        </div>
        <div class="carousel-dots">
          ${images
            .map(
              (_, i) => `<button class="carousel-dot ${i === imgIndex ? "active" : ""}" data-action="booking-carousel-dot" data-index="${i}"></button>`
            )
            .join("")}
        </div>
      </div>
      ${opts.showPick ? `<div class="booking-eyebrow">${cs("recommended")}</div>` : ""}
      <div class="booking-room-name">${room.name[lang]}</div>
      <div class="booking-room-spec">${facts.join(" · ")}</div>
      ${opts.showPick ? `<div class="booking-pick">${ICONS.sparkle} ${cs("topPick")}</div>` : ""}
      <div class="chip-row booking-tags">
        ${chips.map((c) => `<span class="filter-chip" style="cursor:default;">${c}</span>`).join("")}
      </div>
      <div class="booking-amenity-grid">
        ${(hotel.roomAmenities || BOOKING_AMENITIES).map((a) => `<div class="booking-amenity">${ICONS[a.icon]} <span>${a.label[lang]}</span></div>`).join("")}
      </div>
      <div class="booking-bottom">
        <div>
          <div class="booking-price">${currencyHtml(perNight)}</div>
          ${isRefundable ? `<div class="booking-cancel">${s.freeCancellation}</div>` : ""}
        </div>
        <button class="btn-primary booking-book-btn" data-action="chat-book-now" data-hotel="${hotel.id}">${lang === "ar" ? "احجز الآن" : "Book now"}</button>
      </div>
    </div>
  `;
}

function renderBookingCard(hotel, lang) {
  const room = hotel.rooms[0];
  const rate = room.rates[0];
  const moreOpen = !!state.chatBookingMoreRooms[hotel.id];
  const restRooms = hotel.rooms.slice(1);

  return `
    ${renderRoomBookingCard(hotel, lang, room, rate, { showPick: true })}
    ${
      restRooms.length
        ? `<button class="see-more-rooms-btn" data-action="toggle-more-rooms" data-hotel="${hotel.id}">
            ${lang === "ar" ? `عرض ${restRooms.length} غرف أخرى` : `See ${restRooms.length} more room${restRooms.length > 1 ? "s" : ""}`} ${ICONS.chevronDown}
          </button>`
        : ""
    }
    ${
      moreOpen
        ? restRooms
            .map(
              (r) => `
        <div class="chat-card" style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;">
          <div>
            <div style="font-weight:700;font-size:14px;">${r.name[lang]}</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.55);">${r.view[lang]} · ${r.size} m²</div>
          </div>
          <div style="font-weight:800;">${currencyHtml(Math.round(ratePrice(hotel, r.rates[0]) / hotel.nights))}</div>
        </div>
      `
            )
            .join("")
        : ""
    }
  `;
}

function renderChatOverlay() {
  if (!state.chatOpen) return "";
  const hotel = getHotel(state.chatHotelId);
  const s = t();
  const lang = state.lang || "en";
  const messages = state.chatMessages[hotel.id] || [];
  const hasMessages = messages.length > 0;

  // Quick tiles map straight onto the same intents a typed question or a
  // follow-up chip would resolve to — one funnel, three entry points.
  const quickTiles = [
    { intent: "reviews", icon: ICONS.badgeCheck, title: s.quickReviews.title, short: s.quickReviews.short },
    { intent: "location", icon: ICONS.mapPin, title: s.quickLocation.title, short: s.quickLocation.short },
    { intent: "amenities", icon: ICONS.sparkle, title: s.quickAmenities.title, short: s.quickAmenities.short },
    { intent: "muslim_fit", icon: ICONS.shieldCheck, title: s.quickMuslim.title, short: s.quickMuslim.short },
    { intent: "book", icon: ICONS.bed, title: s.quickBook.title, short: s.quickBook.short },
  ];

  return `
    <div class="chat-overlay">
      <div class="chat-scroll-wrap">
        <div class="chat-header">
          <button class="icon-btn" data-action="close-chat">${ICONS.close}</button>
          <div class="chat-title">${s.chatTitle}</div>
          ${
            SHOW_SESSION_LOG_BUTTON
              ? `<button class="icon-btn" data-action="chat-history" style="position:relative">
                  ${ICONS.history}
                  ${state.sessionLog.length ? `<span class="badge">${state.sessionLog.length}</span>` : ""}
                </button>`
              // Keeps the title optically centred — the header is space-between
              // with three children, so dropping the third shunts the title left.
              : `<span class="icon-btn" aria-hidden="true" style="visibility:hidden"></span>`
          }
        </div>
        <div class="chat-scroll" id="chatScroll">
          <div class="chat-heading">${s.chatHeading(hotel.name[lang])}</div>
          <div class="chat-hero-imgs">
            ${allHotelPhotos(hotel)
              .map((src) => `<img src="${src}" alt="" loading="lazy" />`)
              .join("")}
          </div>
          ${
            !hasMessages
              ? `<div class="chat-context-line">${CHAT_STRINGS.contextOpener[state.lang || "en"](hotel.nights)}</div>`
              : ""
          }
          ${
            hasMessages
              ? `
            <div class="chat-divider">
              <span class="line"></span>
              <span class="cd-text">
                <span class="cd-sub">${s.nowViewing}</span>
                <span class="cd-strong">${hotel.name[lang]}</span>
                <span class="cd-dates">${currentDateLabel(hotel, lang)}</span>
              </span>
              <span class="line"></span>
            </div>
            ${messages
              .map((m, idx) => {
                const isLatest = idx === messages.length - 1;
                // Only a genuinely NEW turn animates. Being the last message is
                // not enough: closing the photo viewer, or leaving the chat and
                // coming back, re-renders the same transcript, and keying off
                // :last-child replayed the newest reply every time.
                const reveal = isLatest && state.revealPending ? " revealing" : "";
                if (m.role === "user") {
                  return `<div class="chat-msg user${reveal}"><div class="bubble">${escapeHtml(m.text)}</div></div>`;
                }
                const r = m.response;
                return `
                  <div class="chat-msg ai-block${reveal}">
                    <div class="ai-text">${isLatest && state.revealPending ? wrapWords(r.text) : escapeHtml(r.text)}</div>
                    ${renderResponseWidget(r, hotel, lang, idx)}
                  </div>
                `;
              })
              .join("")}
            ${
              state.chatTyping
                ? `<div class="chat-msg ai typing"><div class="bubble"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div></div>`
                : ""
            }
          `
              : ""
          }
        </div>
        ${
          hasMessages
            ? renderPinnedFollowUps(messages)
            : `
          <div class="suggestion-heading">${s.quickHeading}</div>
          <div class="suggestion-row">
            ${quickTiles
              .map(
                (tile) => `
              <button class="suggestion-tile" data-action="quick-chat" data-intent="${tile.intent}" data-label="${escapeHtml(tile.title)}">
                <div class="s-icon">${tile.icon}</div>
                <div class="s-title">${tile.short}</div>
              </button>
            `
              )
              .join("")}
          </div>
        `
        }
        <div class="chat-input-bar">
          <div class="chat-input-row">
            <input id="chatInput" type="text" placeholder="${s.chatPlaceholder(hotel.name[lang])}" value="${escapeHtml(state.chatInputDraft)}" />
            <button class="chat-send" data-action="send-chat" ${state.chatInputDraft.trim() ? "" : "disabled"}>${ICONS.send}</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderSheet() {
  if (!state.activeSheet) return "";
  const s = t();
  const kind = state.activeSheet;
  const titleMap = { filters: s.sheetFilters, sort: s.sheetSort, locations: s.sheetLocations };
  const optionsMap = { filters: s.filterOptions, sort: s.sortOptions, locations: s.locationOptions };
  const options = optionsMap[kind];
  const isMulti = kind === "filters" || kind === "locations";

  return `
    <div class="sheet-backdrop" data-action="close-sheet">
      <div class="sheet" data-action="stop">
        <div class="sheet-handle"></div>
        <h3>${titleMap[kind]}</h3>
        ${options
          .map((opt, i) => {
            const selectedSet = state.sheetSelections[kind];
            const selected = isMulti ? selectedSet.has(i) : selectedSet === i;
            return `
            <div class="sheet-option ${selected ? "selected" : ""}" data-action="sheet-option" data-sheet="${kind}" data-index="${i}">
              <span>${opt}</span>
              ${selected ? ICONS.checkCircle.replace("currentColor", "var(--accent)") : ""}
            </div>
          `;
          })
          .join("")}
      </div>
    </div>
  `;
}

function renderToast() {
  if (!state.toast) return "";
  return `<div class="toast">${escapeHtml(state.toast)}</div>`;
}

// ---------------------------------------------------------------------------
// Root render
// ---------------------------------------------------------------------------

// Locks the page's own scroll while the chat modal is open, so touch/wheel
// input on the overlay can never scroll the page behind it. Captures the
// exact scroll offset on lock and restores it on unlock (a plain
// `overflow:hidden` on body would otherwise snap the page to the top).
let savedScrollY = 0;
function syncChatScrollLock() {
  const locked = document.body.classList.contains("chat-open");
  if (state.chatOpen && !locked) {
    savedScrollY = window.scrollY;
    document.body.style.top = `-${savedScrollY}px`;
    document.body.classList.add("chat-open");
  } else if (!state.chatOpen && locked) {
    document.body.classList.remove("chat-open");
    document.body.style.top = "";
    window.scrollTo(0, savedScrollY);
  }
}

function render() {
  // Read before innerHTML wipes the DOM — the input can't be focused after.
  const hadChatFocus = document.activeElement && document.activeElement.id === "chatInput";
  document.body.dir = state.lang ? t().dir : "ltr";
  document.documentElement.setAttribute("data-theme", state.theme);
  document.body.setAttribute("data-theme", state.theme);
  syncChatScrollLock();

  let screenHtml = "";
  if (state.screen === "splash") screenHtml = renderSplash();
  else if (state.screen === "list") screenHtml = renderList();
  else if (state.screen === "detail") screenHtml = renderDetail();
  else if (state.screen === "gallery") screenHtml = renderGallery();
  else if (state.screen === "end") screenHtml = renderEnd();

  // innerHTML replacement gives us a brand new scroller with scrollTop 0, so
  // the chat lost its position on every single interaction. Carry it across and
  // restore synchronously below — before paint, so the reset is never seen.
  // Without this the typing follower would be fighting a teleport to the top.
  const keptChatScroll = document.getElementById("chatScroll")?.scrollTop ?? null;

  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="phone">${screenHtml}</div>
    ${renderChatOverlay()}
    ${renderPhotoViewer()}
    ${renderSheet()}
    ${renderToast()}
  `;

  // Restore focus + cursor ONLY if the input already had focus before this
  // re-render. Focusing unconditionally opened the keyboard the moment the chat
  // opened, and re-opened it after every chip tap — covering the chips and the
  // answer the participant was reading. Whether they tap or type is a research
  // question; auto-focusing answers it for them.
  if (keptChatScroll != null) {
    const nextScroller = document.getElementById("chatScroll");
    if (nextScroller) nextScroller.scrollTop = keptChatScroll;
  }

  publishRevealBase();

  const chatInput = document.getElementById("chatInput");
  if (chatInput && state.chatOpen && hadChatFocus) {
    chatInput.focus();
    const v = chatInput.value;
    chatInput.setSelectionRange(v.length, v.length);
  }

  syncMaps();
  syncCarousels();
  syncPhotoViewer();

  // Consumed. The classes are already in the DOM, so the next render of the
  // same transcript renders it static.
  state.revealPending = false;
  syncFabTooltip();
}

// Shows the "Ask AI…" nudge beside the floating chat button once the AI banner
// has scrolled up out of view, and hides it again when the banner returns.
//
// Uses a scroll listener rather than IntersectionObserver: IO proved
// unreliable here (it never fired, not even the initial callback the spec
// guarantees), and a rect check is trivially cheap and works everywhere —
// which matters because this has to behave on the actual test devices.
// The listener is attached once; it reads the current banner node each tick,
// so it survives render() rebuilding the DOM.
function fabTipTick() {
  const banner = document.getElementById("aiBanner");
  const shouldShow = !!banner && !state.chatOpen && banner.getBoundingClientRect().bottom <= 0;
  if (shouldShow === state.fabTipVisible) return; // no change, don't re-render
  state.fabTipVisible = shouldShow;
  render();
}

let fabTipQueued = false;
function onFabTipScroll() {
  if (fabTipQueued) return;
  fabTipQueued = true;
  requestAnimationFrame(() => {
    fabTipQueued = false;
    fabTipTick();
  });
}
window.addEventListener("scroll", onFabTipScroll, { passive: true });
window.addEventListener("resize", onFabTipScroll, { passive: true });

// The chat overlay is position:fixed, which iOS Safari sizes to the LAYOUT
// viewport — that does not shrink for the keyboard, so the composer and chips
// ended up behind it. Android/Chrome shrinks the layout viewport and is fine
// either way. Track the visual viewport and let CSS use it as the height.
// `scroll` matters as much as `resize`: iOS shifts the visual viewport rather
// than resizing it when the keyboard animates in.
(function trackKeyboardViewport() {
  const vv = window.visualViewport;
  if (!vv) return;
  const root = document.documentElement;

  // --vvh is applied ONLY while the viewport is actually shrunk by a keyboard.
  // An always-on binding is a trap: visualViewport's resize does not fire for
  // every viewport change (verified here), so the var went stale and pinned the
  // overlay to the old height — pushing the composer 177px below the fold, the
  // exact bug it exists to prevent. Base height stays 100dvh, which is correct
  // with no JS at all, and every event re-checks and clears a stale value.
  const apply = () => {
    if (window.innerHeight - vv.height > 80) {
      root.style.setProperty("--vvh", `${Math.round(vv.height)}px`);
      root.setAttribute("data-kb", "1");
    } else {
      root.style.removeProperty("--vvh");
      root.removeAttribute("data-kb");
    }
  };
  vv.addEventListener("resize", apply, { passive: true });
  vv.addEventListener("scroll", apply, { passive: true });
  window.addEventListener("resize", apply, { passive: true });
  window.addEventListener("orientationchange", apply, { passive: true });
  // The keyboard animates in after focus, so re-check once it has settled.
  document.addEventListener("focusin", () => setTimeout(apply, 150), true);
  document.addEventListener("focusout", () => setTimeout(apply, 150), true);
  apply();
})();

// Called after each render so leaving the detail page (or opening the chat)
// clears a stale tooltip immediately rather than on the next scroll.
function syncFabTooltip() {
  const banner = document.getElementById("aiBanner");
  if ((!banner || state.chatOpen) && state.fabTipVisible) {
    state.fabTipVisible = false;
    render();
  }
}

// Keeps each room card's dots in step with native swipe/scroll on its image
// strip. render() rebuilds the DOM every time, so listeners are re-attached
// here rather than once at startup.
function syncCarousels() {
  document.querySelectorAll(".booking-card").forEach((card) => {
    const strip = card.querySelector(".booking-carousel");
    const dots = [...card.querySelectorAll(".carousel-dot")];
    if (!strip || !dots.length) return;
    const sync = () => {
      const i = Math.round(strip.scrollLeft / strip.clientWidth);
      dots.forEach((d, di) => d.classList.toggle("active", di === i));
    };
    strip.addEventListener("scroll", sync, { passive: true });
    sync();
  });
}

// ---------------------------------------------------------------------------
// Maps (Leaflet + OpenStreetMap, no API key required)
// ---------------------------------------------------------------------------
// render() replaces #app's innerHTML wholesale on every state change, which
// tears down and recreates the map's DOM node each time. We can't avoid
// re-creating the Leaflet instance because of that, but we cache each map's
// last pan/zoom per hotel so re-renders (e.g. selecting a room) don't reset
// the view the user was looking at.
const mapInstances = {}; // key -> L.Map
const mapViewCache = {}; // "key:hotelId" -> { center: [lat,lng], zoom }

function buildDivIcon(html, className, size) {
  return L.divIcon({ html, className, iconSize: [size, size], iconAnchor: [size / 2, size / 2] });
}

// Teardrop pin built from a rotated square (classic CSS map-pin trick): the
// icon glyph is counter-rotated so it renders upright inside the pin's head.
function buildPinIcon(iconSvg, extraClass, size) {
  const html = `<div class="map-pin ${extraClass}"><span class="map-pin-icon">${iconSvg}</span></div>`;
  return L.divIcon({
    html,
    className: "map-pin-wrap",
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
  });
}

function stayPopupHtml(hotel, lang, stayLabel) {
  return `
    <div class="map-card">
      <img class="map-card-thumb" src="${hotel.hero}" alt="" />
      <div class="map-card-body">
        <div class="map-card-title">${hotel.name[lang]}</div>
        <div class="map-card-sub">${stayLabel}</div>
      </div>
    </div>
  `;
}

function landmarkPopupHtml(lm, lang) {
  return `
    <div class="map-card map-card-plain">
      <div class="map-card-icon">${landmarkIcon(lm.tag.en)}</div>
      <div class="map-card-body">
        <span class="tag">${lm.tag[lang]}</span>
        <div class="map-card-title-row">
          <div class="map-card-title">${lm.name[lang]}</div>
          <div class="map-card-sub">${distLabel(lm.dist, lang)}</div>
        </div>
      </div>
    </div>
  `;
}

// Opens a popup anchored to a pin, flipping it to sit below the pin instead
// of above whenever the pin sits in the top half of the visible map — a pin
// near the top edge would otherwise push its "above" card out of the frame.
//
// This is NOT built on L.Popup: Leaflet's popup box always extends upward
// from its anchor point regardless of the `offset` option's sign (offset
// only nudges the anchor, it can't flip the box to the other side), so a
// true above/below flip needs its own positioned element instead.
function getPinCardEl(map) {
  if (map._pinCardEl) return map._pinCardEl;
  const el = document.createElement("div");
  el.className = "pin-card";
  el.style.display = "none";
  map.getContainer().appendChild(el);
  map._pinCardEl = el;
  const reposition = () => {
    if (el.style.display !== "none" && el._latlng) positionPinCard(map, el);
  };
  map.on("move zoom", reposition);
  map.on("click", () => {
    el.style.display = "none";
  });
  return el;
}

function positionPinCard(map, el) {
  const point = map.latLngToContainerPoint(el._latlng);
  const isTopHalf = point.y < map.getSize().y / 2;
  el.classList.toggle("pin-card-below", isTopHalf);
  el.style.left = `${point.x}px`;
  el.style.top = `${point.y}px`;
}

function openPinPopup(map, latlng, html) {
  const el = getPinCardEl(map);
  el.innerHTML = html;
  el._latlng = latlng;
  el.style.display = "";
  positionPinCard(map, el);
}

const routeLayers = {}; // mapKey -> { line, label, requestId }
let routeRequestSeq = 0;

function clearRoute(key) {
  const map = mapInstances[key];
  const layer = routeLayers[key];
  if (map && layer) {
    if (layer.line) map.removeLayer(layer.line);
    if (layer.label) map.removeLayer(layer.label);
  }
  delete routeLayers[key];
}

// Draws an immediate straight-line placeholder, then swaps in the real
// road-following route from the free public OSRM demo server once it
// resolves. If OSRM is slow/unreachable (no API key, best-effort service),
// the straight line + haversine distance stays as a graceful fallback.
async function showRouteToLandmark(key, hotel, lm) {
  const map = mapInstances[key];
  if (!map) return;
  const requestId = ++routeRequestSeq;

  clearRoute(key);
  const start = L.latLng(hotel.lat, hotel.lng);
  const end = L.latLng(lm.lat, lm.lng);

  const straightLine = L.polyline([start, end], { color: "#0AABB8", weight: 3, opacity: 0.85, dashArray: "2 8", lineCap: "round" }).addTo(map);
  routeLayers[key] = { line: straightLine };
  map.fitBounds(L.latLngBounds([start, end]), { padding: [32, 32], maxZoom: 16, animate: false });

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${hotel.lng},${hotel.lat};${lm.lng},${lm.lat}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const json = await res.json();
    const route = json.routes && json.routes[0];
    if (!route || requestId !== routeRequestSeq || mapInstances[key] !== map) return;

    clearRoute(key);
    const coords = route.geometry.coordinates.map(([lng, lat]) => [lat, lng]);
    const line = L.polyline(coords, { color: "#0AABB8", weight: 4, opacity: 0.9, lineCap: "round" }).addTo(map);
    routeLayers[key] = { line };
    // Fit to the full road-route geometry (not just the start/end points) so
    // the whole drawn path stays inside the visible frame, even when the
    // road loops out wider than the direct distance between the two pins.
    map.fitBounds(line.getBounds(), { padding: [24, 24], maxZoom: 16, animate: false });
  } catch (e) {
    // Straight-line fallback already drawn above; nothing else to do offline.
  }
}

function mountHotelMap(key, containerEl, hotel, lang) {
  if (typeof L === "undefined" || !containerEl) return;

  if (mapInstances[key]) {
    try {
      mapInstances[key].remove();
    } catch (e) {
      /* container already gone, ignore */
    }
    mapInstances[key] = null;
  }
  delete routeLayers[key];

  const cacheKey = `${key}:${hotel.id}`;
  const cached = mapViewCache[cacheKey];
  const defaultCenter = [hotel.lat, hotel.lng];

  const map = L.map(containerEl, {
    center: cached ? cached.center : defaultCenter,
    zoom: cached ? cached.zoom : 13,
    scrollWheelZoom: true,
    touchZoom: true,
    zoomControl: false,
    attributionControl: true,
  });
  mapInstances[key] = map;

  // Dark theme reuses the dark_all tiles but brightened and tinted blue via
  // CSS filter (applied through the .map-theme-dark class below): the raw
  // dark_all tiles read as near-black, which felt too heavy next to the
  // app's medium-dark navy surface color.
  containerEl.classList.toggle("map-theme-dark", state.theme === "dark");
  const tileTheme = state.theme === "dark" ? "dark_all" : "light_all";
  L.tileLayer(`https://{s}.basemaps.cartocdn.com/${tileTheme}/{z}/{x}/{y}{r}.png`, {
    maxZoom: 19,
    subdomains: "abcd",
    attribution: '&copy; <a href="https://carto.com/attributions">CARTO</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  const staySize = 40;
  const stayIcon = buildPinIcon(ICONS.bed, "map-pin-stay", staySize);
  const stayLabel = lang === "ar" ? "إقامتك" : "Your stay";
  const stayMarker = L.marker(defaultCenter, { icon: stayIcon, zIndexOffset: 1000 }).addTo(map);
  stayMarker.on("click", () => openPinPopup(map, stayMarker.getLatLng(), stayPopupHtml(hotel, lang, stayLabel)));

  map._hotel = hotel;
  map._landmarkMarkers = [];
  const bounds = L.latLngBounds([defaultCenter]);
  const landmarkSize = 32;
  hotel.landmarks.forEach((lm, i) => {
    if (lm.lat == null || lm.lng == null) return;
    const icon = buildPinIcon(landmarkIcon(lm.tag.en), "map-pin-landmark", landmarkSize);
    const marker = L.marker([lm.lat, lm.lng], { icon }).addTo(map);
    marker.on("click", () => {
      openPinPopup(map, marker.getLatLng(), landmarkPopupHtml(lm, lang));
      showRouteToLandmark(key, hotel, lm);
    });
    map._landmarkMarkers[i] = marker;
    bounds.extend([lm.lat, lm.lng]);
  });

  if (!cached) {
    map.fitBounds(bounds, { padding: [28, 28], maxZoom: 15, animate: false });
  }

  map.on("moveend zoomend", () => {
    mapViewCache[cacheKey] = { center: map.getCenter(), zoom: map.getZoom() };
  });

  map._almosaferBounds = bounds;
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      map.invalidateSize();
      if (!cached) map.fitBounds(bounds, { padding: [28, 28], maxZoom: 15 });
    });
  });
  setTimeout(() => map.invalidateSize(), 150);
  setTimeout(() => map.invalidateSize(), 400);
}

function syncMaps() {
  const lang = state.lang || "en";

  const detailEl = document.getElementById("detail-map");
  if (detailEl && state.currentHotelId) {
    mountHotelMap("detail", detailEl, getHotel(state.currentHotelId), lang);
  } else if (mapInstances.detail) {
    try {
      mapInstances.detail.remove();
    } catch (e) {}
    mapInstances.detail = null;
  }

  // A conversation can ask "Location & Nearby" more than once, so there may be
  // several location cards on screen at once — each needs its own map keyed
  // by data-map-key (not a shared id, which would collide). Every render()
  // tears down the whole DOM, so any previously-mounted chat-* map instance is
  // guaranteed stale here regardless of whether that card still exists.
  Object.keys(mapInstances)
    .filter((k) => k.startsWith("chat-"))
    .forEach((k) => {
      try {
        mapInstances[k].remove();
      } catch (e) {}
      delete mapInstances[k];
    });

  if (state.chatHotelId) {
    document.querySelectorAll('[data-map-key^="chat-"]').forEach((el) => {
      mountHotelMap(el.dataset.mapKey, el, getHotel(state.chatHotelId), lang);
    });
  }
}

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------

function navigateTo(screen, extra = {}) {
  state.screen = screen;
  Object.assign(state, extra);
  window.scrollTo(0, 0);
  render();
}

function handleAction(action, el) {
  const s = t();
  switch (action) {
    case "set-theme": {
      state.theme = el.dataset.value;
      localStorage.setItem("almosafer.theme", state.theme);
      render();
      break;
    }
    case "set-lang": {
      state.lang = el.dataset.value;
      localStorage.setItem("almosafer.lang", state.lang);
      navigateTo("list");
      break;
    }
    case "back-to-splash": {
      navigateTo("splash");
      break;
    }
    case "toggle-fav-filter": {
      state.showFavoritesOnly = !state.showFavoritesOnly;
      render();
      break;
    }
    case "open-hotel": {
      state.currentHotelId = el.dataset.id;
      state.expandedRooms = {};
      navigateTo("detail");
      break;
    }
    case "back": {
      if (state.screen === "gallery") navigateTo("detail");
      else if (state.screen === "detail") navigateTo("list");
      break;
    }
    case "toggle-fav": {
      const id = el.dataset.id;
      const hotel = getHotel(id);
      if (state.favorites.has(id)) {
        state.favorites.delete(id);
        showToast(s.toastFavRemoved(hotel.name[state.lang || "en"]));
      } else {
        state.favorites.add(id);
        showToast(s.toastFavAdded(hotel.name[state.lang || "en"]));
      }
      localStorage.setItem("almosafer.favorites", JSON.stringify([...state.favorites]));
      render();
      break;
    }
    case "share": {
      showToast(s.toastShare);
      break;
    }
    case "open-gallery": {
      state.currentHotelId = el.dataset.id;
      state.galleryCategory = "property";
      navigateTo("gallery");
      break;
    }
    case "gallery-tab": {
      state.galleryCategory = el.dataset.cat;
      render();
      break;
    }
    case "view-room-details": {
      const key = `${el.dataset.hotel}:${el.dataset.room}`;
      state.expandedRooms[key] = true;
      render();
      document.querySelector(`[data-room-card="${key}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      break;
    }
    case "toggle-room": {
      const key = `${el.dataset.hotel}:${el.dataset.room}`;
      state.expandedRooms[key] = !state.expandedRooms[key];
      render();
      break;
    }
    case "select-rate": {
      // Selecting a rate on the detail page is a booking action too, so it
      // lands on the same terminal screen as the chat's Book now buttons.
      state.selectedRates[el.dataset.key] = true;
      goToEndScreen(state.currentHotelId);
      break;
    }
    case "pick-date": {
      const hotelId = el.dataset.hotel;
      const idx = Number(el.dataset.index);
      const wasInChat = state.chatOpen && state.chatHotelId === hotelId;
      state.selectedDateIndex[hotelId] = idx;
      render();
      // Picking a date from inside the chat is a conversational act — echo it
      // back as a user turn so the thread (and "Now viewing") reflects it.
      if (wasInChat) {
        const hotel = getHotel(hotelId);
        const lang = state.lang || "en";
        const label = currentDateLabel(hotel, lang);
        const entry = hotel.priceCalendar[idx];
        logEvent("date_changed", { hotelId, index: idx });
        const ar = lang === "ar";
        const saveNote = entry.save
          ? ar
            ? ` — أي ${entry.save} ريال أقل لليلة من تواريخك الأصلية.`
            : ` — that's ${entry.save} less per night than your original dates.`
          : ".";
        sendIntentMessage(
          hotel,
          "book",
          ar ? `التبديل إلى ${label}` : `Switch to ${label}`,
          ar ? `هذه الغرف لتواريخ ${label}${saveNote}` : `Here are the rooms for ${label}${saveNote}`
        );
      }
      break;
    }
    case "rooms-tab": {
      if (el.dataset.tab === "details") {
        showToast(state.lang === "ar" ? "تفاصيل العقار غير متاحة بعد في هذا النموذج" : "Property details isn't wired up in this prototype yet");
      }
      break;
    }
    case "scroll-to": {
      document.getElementById(el.dataset.target)?.scrollIntoView({ behavior: "smooth" });
      break;
    }
    case "map-fit": {
      const map = mapInstances[el.dataset.map];
      if (map && map._almosaferBounds) {
        clearRoute(el.dataset.map);
        if (map._pinCardEl) map._pinCardEl.style.display = "none";
        map.fitBounds(map._almosaferBounds, { padding: [28, 28], maxZoom: 15, animate: false });
      }
      break;
    }
    case "select-landmark": {
      const map = mapInstances[el.dataset.map];
      const index = Number(el.dataset.index);
      const marker = map && map._landmarkMarkers && map._landmarkMarkers[index];
      if (map && marker) {
        // Skip opening the popup here: the landmark row already shows name +
        // distance, and for nearby landmarks the popup card fully covers the
        // short route, making it invisible.
        showRouteToLandmark(el.dataset.map, map._hotel, map._hotel.landmarks[index]);
      }
      break;
    }
    case "open-sheet": {
      state.activeSheet = el.dataset.sheet;
      render();
      break;
    }
    case "close-sheet": {
      state.activeSheet = null;
      render();
      break;
    }
    case "sheet-option": {
      const kind = el.dataset.sheet;
      const idx = Number(el.dataset.index);
      if (kind === "sort") {
        state.sheetSelections.sort = idx;
        state.activeSheet = null;
      } else {
        const set = state.sheetSelections[kind];
        set.has(idx) ? set.delete(idx) : set.add(idx);
      }
      render();
      break;
    }
    case "open-chat": {
      state.chatOpen = true;
      state.chatHotelId = el.dataset.id;
      logEvent("open_chat", { hotelId: el.dataset.id });
      render();
      break;
    }
    case "close-chat": {
      state.chatOpen = false;
      render();
      break;
    }
    case "quick-chat": {
      const hotel = getHotel(state.chatHotelId);
      logEvent("quick_card", { hotelId: hotel.id, intent: el.dataset.intent });
      sendIntentMessage(hotel, el.dataset.intent, el.dataset.label);
      break;
    }
    case "send-chat": {
      const input = document.getElementById("chatInput");
      const text = (input?.value || "").trim();
      if (!text) break;
      const hotel = getHotel(state.chatHotelId);
      logEvent("freetext_send", { hotelId: hotel.id, query: text });
      sendFreeTextMessage(hotel, text);
      break;
    }
    case "chat-followup": {
      const hotel = getHotel(state.chatHotelId);
      logEvent("followup_tap", { hotelId: hotel.id, intent: el.dataset.intent });
      sendIntentMessage(hotel, el.dataset.intent, el.dataset.label);
      break;
    }
    case "end-back-to-chat": {
      const id = state.endHotelId || state.currentHotelId;
      state.screen = "detail";
      state.currentHotelId = id;
      state.chatOpen = true;
      state.chatHotelId = id;
      logEvent("end_back_to_chat", { hotelId: id });
      render();
      break;
    }
    case "end-restart": {
      logEvent("end_restart", {});
      restartPrototype();
      break;
    }
    case "chat-history": {
      if (!state.sessionLog.length) {
        showToast(state.lang === "ar" ? "سجل المحادثات فارغ" : "Session log is empty — nothing to export yet.");
        break;
      }
      exportSessionLog();
      showToast(state.lang === "ar" ? "تم تصدير سجل الجلسة" : "Session log exported");
      break;
    }
    case "toggle-review-more": {
      const id = el.dataset.hotel;
      state.chatReviewExpanded[id] = !state.chatReviewExpanded[id];
      render();
      break;
    }
    case "booking-carousel-dot": {
      // Scroll the strip rather than re-rendering: a render() here would
      // rebuild the whole chat and throw away the user's scroll position.
      const card = el.closest(".booking-card");
      const strip = card?.querySelector(".booking-carousel");
      if (strip) strip.scrollTo({ left: strip.clientWidth * Number(el.dataset.index), behavior: "smooth" });
      break;
    }
    case "open-amphotos": {
      state.photoViewer = {
        photos: el.dataset.photos.split("|"),
        index: 0,
        label: el.dataset.label || "",
      };
      logEvent("amenity_photos_open", { label: state.photoViewer.label, count: state.photoViewer.photos.length });
      render();
      break;
    }
    case "close-photoviewer": {
      state.photoViewer = null;
      render();
      break;
    }
    case "photoviewer-dot": {
      // Scroll the strip rather than re-rendering — a render() would rebuild the
      // viewer and reset the strip's scroll position.
      const strip = document.getElementById("photoViewerStrip");
      if (strip) strip.scrollTo({ left: strip.clientWidth * Number(el.dataset.index), behavior: "smooth" });
      break;
    }
    case "revrail-scroll": {
      // Same reasoning as booking-carousel-dot: scroll the rail directly. A
      // render() here would rebuild the chat and lose the scroll position.
      const rail = el.closest(".chat-revrail-block")?.querySelector(".chat-revrail");
      if (rail) {
        const card = rail.querySelector(".chat-card");
        const step = card ? card.getBoundingClientRect().width + 10 : rail.clientWidth * 0.8;
        // dir is +1/-1 in reading order; flip it for RTL so "next" always means
        // "further along the rail" rather than "further right".
        const rtl = document.body.dir === "rtl";
        rail.scrollBy({ left: step * Number(el.dataset.dir) * (rtl ? -1 : 1), behavior: "smooth" });
      }
      break;
    }
    case "toggle-more-rooms": {
      const id = el.dataset.hotel;
      state.chatBookingMoreRooms[id] = !state.chatBookingMoreRooms[id];
      render();
      break;
    }
    case "chat-book-now": {
      goToEndScreen(el.dataset.hotel);
      break;
    }
    default:
      break;
  }
}

// ---------------------------------------------------------------------------
// Depth-aware chip funnel (HANDOFF items 2 + 3).
//
// Chips are generated per turn, not authored per intent:
//  - Depth 1 in a theme:  deeper · tangent · advance
//  - Depth >= 2:          drop "deeper" -> tangent · tangent · advance
//    (someone who has drilled twice already has that answer; pivot to breadth)
//  - Changing theme resets the streak.
//
// Every topic the engine OFFERS is recorded, not just the ones tapped, and an
// offered topic is never re-offered. Chips therefore rotate to fresh topics
// each turn; when a theme's topics run out it is skipped and the row thins
// gracefully to just the advance CTA.
// ---------------------------------------------------------------------------
const DEPTH_TANGENT_THRESHOLD = 2; // tunable: 3 makes the funnel drill longer
const ADVANCE_INTENT = "book"; // where the advance CTA always points

function chatFunnel(hotelId) {
  if (!state.chatFunnels[hotelId]) {
    state.chatFunnels[hotelId] = { visited: new Set(), themes: new Set(), offered: new Set(), theme: null, streak: 0 };
  }
  return state.chatFunnels[hotelId];
}

// An unseen topic within a theme: prefers a not-yet-visited, not-yet-offered
// intent, favouring the theme's headline so a pivot lands on its best entry.
function unseenInTheme(f, theme, exclude, used) {
  const primary = THEME_PRIMARY[theme];
  // Some themes never offer their headline as a *topic* chip because the
  // advance CTA already points there every turn — offering it as well would
  // render the same destination twice in one row (see TANGENT_SKIP_PRIMARY).
  const skipPrimary = TANGENT_SKIP_PRIMARY.has(theme);
  const ids = (THEME_INTENTS[theme] || []).filter(
    (id) =>
      id !== exclude && !f.visited.has(id) && !used.includes(id) && !f.offered.has(id) &&
      !CHIP_SUPPRESSED.has(id) && !(skipPrimary && id === primary)
  );
  if (!ids.length) return null;
  return !skipPrimary && primary && ids.includes(primary) ? primary : ids[0];
}

// Unvisited themes first, so the funnel widens before it repeats.
function tangentThemes(f, current) {
  const base = TANGENT_THEMES.filter((t) => t !== current);
  return [...base.filter((t) => !f.themes.has(t)), ...base.filter((t) => f.themes.has(t))];
}

// True when the reply's widget renders its own "Book now". Kept next to
// buildChips because `audit.js` gate 5 mirrors it — the rule it protects is
// that booking stays REACHABLE, as a chip or as a control inside the widget.
function widgetHasBookCta(response) {
  if (response.kind === "roomlist") return true;
  return response.kind === "rooms" && response.widget?.mode !== "total_cost";
}

function buildChips(hotelId, response) {
  const f = chatFunnel(hotelId);
  const theme = response.theme || null;
  const cur = response.intent;
  const used = [cur];
  const topics = [];

  // A widget that already carries a "Book now" makes the advance chip a second
  // copy of a CTA that is on screen. Dropped there, and the freed slot goes to
  // a third topic the guest has not asked about yet.
  // That is every room card — the list rows, the single-match card, and the
  // cheapest-rate card. The one exception is the total-cost breakdown, which
  // has no control of its own, so removing the chip there would strand booking.
  const bookingInWidget = widgetHasBookCta(response);
  const topicCap = bookingInWidget ? 3 : 2;

  const intent = typeof INTENT_BY_ID !== "undefined" ? INTENT_BY_ID[cur] : null;
  if (theme && f.streak < DEPTH_TANGENT_THRESHOLD) {
    const deeper =
      (intent?.deeper || []).find(
        (id) => !f.visited.has(id) && !f.offered.has(id) && !used.includes(id) && !CHIP_SUPPRESSED.has(id)
      ) ||
      unseenInTheme(f, theme, cur, used);
    if (deeper) {
      topics.push(deeper);
      used.push(deeper);
    }
  }
  for (const t of tangentThemes(f, theme)) {
    if (topics.length >= topicCap) break;
    const pick = unseenInTheme(f, t, null, used, true);
    if (pick) {
      topics.push(pick);
      used.push(pick);
    }
  }
  topics.forEach((id) => f.offered.add(id)); // never re-offer a shown topic

  const lang = state.lang || "en";
  const chips = topics.map((id) => ({ label: (CHIP_LABEL[id] && CHIP_LABEL[id][lang]) || id, intent: id }));
  // The advance chip is an action, not a question. It shows on every turn
  // except a room list, where the room cards already carry their own CTA.
  if (!bookingInWidget) {
    const adv = theme === "rooms" ? ADVANCE_LABEL.rooms : ADVANCE_LABEL.other;
    chips.push({ label: adv[lang] || adv.en, intent: ADVANCE_INTENT, advance: true });
  }
  return chips;
}

// Any booking action — chat "Book now" on any room type, or selecting a rate on
// the detail page — ends the flow here. Logged as book_now / reached_end so the
// moderator log shows how each session terminated.
function goToEndScreen(hotelId) {
  const id = hotelId || state.currentHotelId;
  logEvent("book_now", { hotelId: id });
  logEvent("reached_end", { hotelId: id });
  state.endHotelId = id;
  state.chatOpen = false;
  state.fabTipVisible = false;
  state.screen = "end";
  render();
  window.scrollTo(0, 0);
}

// Full reset for the next test participant: clears conversations, the chip
// funnel, and per-hotel UI state, then returns to the hotel list. Language and
// theme are deliberately kept so the moderator doesn't re-pick them each run.
// The session log is also kept — it's the research artifact.
function restartPrototype() {
  state.chatMessages = {};
  state.chatFunnels = {};
  state.chatReviewExpanded = {};
  state.chatBookingMoreRooms = {};
  state.selectedRates = {};
  state.selectedDateIndex = {};
  state.expandedRooms = {};
  state.chatInputDraft = "";
  state.chatOpen = false;
  state.chatHotelId = null;
  state.currentHotelId = null;
  state.endHotelId = null;
  state.fabTipVisible = false;
  state.showFavoritesOnly = false;
  state.activeSheet = null;
  state.screen = "list";
  render();
  window.scrollTo(0, 0);
}

function pushChatResponse(hotel, response) {
  state.revealPending = true;
  const f = chatFunnel(hotel.id);
  const theme = response.theme || null;
  if (theme && theme === f.theme) f.streak += 1;
  else {
    f.streak = theme ? 1 : 0;
    f.theme = theme;
  }
  if (response.intent && response.intent !== "soft_redirect") f.visited.add(response.intent);
  // A combined answer covers the intents that own its requirements, so mark
  // those visited too — otherwise someone who just asked for a sea view is
  // offered "Show rooms with a view" as their next step.
  if (response.intent === "rooms_combined") {
    for (const c of response.widget?.filter || []) {
      const owned = CRITERION_INTENT[typeof c === "string" ? c : c.id];
      if (owned) f.visited.add(owned);
    }
  }
  if (theme) f.themes.add(theme);

  response.depth = f.streak;
  response.chips = buildChips(hotel.id, response);
  state.chatMessages[hotel.id].push({ role: "ai", response });
  logEvent("ai_reply", { hotelId: hotel.id, intent: response.intent, theme, depth: f.streak, chipMode: f.streak >= DEPTH_TANGENT_THRESHOLD ? "tangents" : "deeper" });
  if (response.kind === "roomlist" || response.kind === "rooms") {
    logEvent("reached_booking", { hotelId: hotel.id, intent: response.intent });
  }
}

// Scales the "typing" pause with how much the AI is about to "say" (base
// reading/composing pause + a per-character allowance, capped so long
// widget-heavy replies don't feel like they hung) plus a little jitter so
// every reply doesn't land on an identical, mechanical beat.
function naturalTypingDelay(response) {
  const len = (response && response.text ? response.text.length : 60) + (response && response.widget ? 40 : 0);
  return 250 + Math.min(500, len * 5) + Math.random() * 150;
}

// Quick tiles AND follow-up chips both resolve a known intent straight to a
// contract object — one funnel, matching BUILD-BRIEF §5 (momentum carried by
// the 3-chip funnel, not by memory).
function sendIntentMessage(hotel, intent, userLabel, textOverride) {
  if (!state.chatMessages[hotel.id]) state.chatMessages[hotel.id] = [];
  state.chatMessages[hotel.id].push({ role: "user", text: userLabel });
  state.revealPending = true;
  state.chatTyping = true;
  render();
  document.getElementById("chatScroll")?.scrollTo(0, 999999);

  const resolved = resolveIntent(hotel, intent, state.lang || "en");
  const response = textOverride ? { ...resolved, text: textOverride } : resolved;
  setTimeout(() => {
    state.chatTyping = false;
    pushChatResponse(hotel, response);
    render();
    revealNewestReply();
  }, naturalTypingDelay(response));
}

// Free text is matched statelessly against INTENT_KEYWORDS (English only —
// see BUILD-BRIEF §5 on why this can't resolve referential follow-ups). A
// miss becomes a soft redirect and is logged as intent_unmatched — the
// richest signal for what a live LLM phase needs to cover.
function sendFreeTextMessage(hotel, text) {
  if (!state.chatMessages[hotel.id]) state.chatMessages[hotel.id] = [];
  state.chatMessages[hotel.id].push({ role: "user", text });
  state.revealPending = true;
  state.chatInputDraft = "";
  state.chatTyping = true;
  render();
  document.getElementById("chatScroll")?.scrollTo(0, 999999);

  const lang = state.lang || "en";
  // "Rooms without a view" matches the `view` keywords and would have answered
  // with the three rooms that DO have one — the exact opposite of the ask. A
  // negated requirement blocks only the intent that owns it, so the rest of the
  // sentence still routes normally and a bare negation lands on the redirect.
  const blocked = negatedIntents(text);
  const matched = matchFreeText(text);
  const intent = blocked.includes(matched) ? null : matched;
  // A query that stacks room requirements ("connecting rooms with a view")
  // matches whichever intent wins PRIORITY and quietly drops the rest, so the
  // list came back containing rooms that failed one of them. Two or more
  // requirements get answered together instead.
  const criteria = detectRoomCriteria(text);
  // One requirement, but the keyword matcher landed on the generic rooms intent
  // (or nothing): route to the intent that owns that requirement. `rooms_view`
  // only lists phrasings with the article, so "rooms with a view" matched while
  // "rooms with view" fell through to `book` and returned the whole inventory.
  // The criteria detector catches both, so it is the better authority here.
  // Deliberately narrow — only `book`/no-match are overridden, so asking about
  // price or policy still reaches its own intent.
  const generic = !intent || intent === "book";
  // A criterion carrying a VALUE ("sea view", "sleeps 4") can never be served by
  // a hand-written intent — `rooms_view` lists every named view — so even on its
  // own it goes through the generated answer, which filters on the value.
  const valued = criteria.some((c) => c.value !== undefined);
  // "Cheapest room with a view" used to reach `cheapest_refundable` — which
  // owns the phrase "cheapest room" — and quietly drop the view. A superlative
  // with a requirement attached is always the generated answer, which can both
  // filter and rank.
  const cheapest = detectCheapest(text);
  const single = criteria.length === 1 && !valued && !cheapest && generic ? CRITERION_INTENT[criteria[0].id] : null;
  // Generated answer whenever there is no hand-written owner to defer to:
  // more than one requirement, a valued one, or a requirement like `prepayment`
  // that no intent owns and which would otherwise return the whole inventory.
  const combined = criteria.length > 0 && (cheapest || criteria.length > 1 || (!single && (valued || generic)));
  // Nothing left to filter on, but the guest did rule something out. The full
  // list is the honest answer — every card states its own view and rates, so
  // they can rule it out themselves — and it beats a reviews fallback.
  const negatedOnly = !criteria.length && blocked.length;

  const response =
    combined
      ? combinedRoomsAnswer(hotel, lang, criteria, { cheapest })
      : single
        ? resolveIntent(hotel, single, lang)
        : intent
          ? resolveIntent(hotel, intent, lang)
          : negatedOnly
            ? resolveIntent(hotel, "book", lang)
            : softRedirect(hotel, text);
  setTimeout(() => {
    state.chatTyping = false;
    if (intent) logEvent("intent_matched", { hotelId: hotel.id, query: text, intent });
    else logEvent("intent_unmatched", { hotelId: hotel.id, query: text });
    pushChatResponse(hotel, response);
    render();
    revealNewestReply();
  }, naturalTypingDelay(response));
}

// ---------------------------------------------------------------------------
// Bootstrap
// ---------------------------------------------------------------------------

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (!el) return;
  if (el.dataset.action === "stop") return; // sheet body swallow-click guard
  e.stopPropagation();
  handleAction(el.dataset.action, el);
});

document.addEventListener("input", (e) => {
  if (e.target.id === "chatInput") {
    state.chatInputDraft = e.target.value;
    const sendBtn = document.querySelector('[data-action="send-chat"]');
    if (sendBtn) sendBtn.disabled = !e.target.value.trim();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.target.id === "chatInput" && e.key === "Enter") {
    e.preventDefault();
    handleAction("send-chat", e.target);
  }
  // Escape closes the photo viewer. It is a full-screen modal, so a keyboard
  // user needs a way out that isn't the close button.
  if (e.key === "Escape" && state.photoViewer) {
    state.photoViewer = null;
    render();
  }
});

if (state.lang) state.screen = "list";
render();
