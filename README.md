# Almosafer — Hotel AI Chat prototype

Clickable prototype of a **scripted** (no live LLM) AI-chat feature on the hotel
details page, built for moderated usability testing on mobile.

**Live: https://tahaazam-alm.github.io/alm-stays-ai-search/**

Static files, no build step — pushing to `main` redeploys Pages automatically.

> **Editing?** Read [`ENGINEERING-NOTES.md`](ENGINEERING-NOTES.md) first. It
> documents load-bearing details that look like noise and will break things if
> "cleaned up", plus every bug already found and fixed here.
>
> **Changing behaviour or content?** [`DECISIONS.md`](DECISIONS.md) records what
> was decided, why, and what is still open.

---

## What is being tested

Behavioural questions, not "is the AI smart":

1. What content do users care about most?
2. Do they tap suggested chips or type their own questions?
3. Do they trust the answers, or probe / cross-check?
4. Is AI chat even desirable on this page?

**Implication:** answers must be believable and *consistent* — same question,
same answer, no latency, no hallucination. That is why this is scripted rather
than LLM-backed. Free-text misses are **data**, not failures; they are logged.

## Files

| File | Purpose |
|---|---|
| `index.html` | Entry point. `?v=NN` on the CSS/JS tags is cache-busting — **bump it after any edit** or browsers serve stale files. |
| `data.js` | Hotel records + the whole AI engine: 30 intents, keyword matcher, priority order, chip labels, i18n strings. |
| `app.js` | Renderer (`state` → `render()` rebuilds `#app`), all widgets, chip funnel, instrumentation. |
| `styles.css` | All styling. Light + dark themes, LTR + RTL. |
| `audit.js` | Pre-test gate. `node audit.js` — **run after any intent change**. |
| `assets/` | Hotel and landmark imagery. |

Roughly 4,400 lines total. No framework, no dependencies except Leaflet (CDN).

## Architecture in one screen

`state` object → `render()` serialises the whole screen to an HTML string and
replaces `#app.innerHTML` → a single delegated `click` listener on `document`
dispatches `data-action` attributes.

Consequences worth knowing:

- **Every interaction re-renders everything.** Anything stateful in the DOM
  (scroll position, `<details>` open state, event listeners) is destroyed on each
  render. Listeners are re-attached in `sync*()` functions called at the end of
  `render()`.
- **No inline `onclick`.** CSP in the preview environment refuses them. Use
  `data-action` + the delegated listener.
- Screens: `splash · list · detail · gallery · end`.

## The response contract

Every reply — scripted now, LLM later — is one object the front end renders
blindly:

```js
{ intent, theme, kind, text, widget, source, chips, depth }
```

`kind` ∈ `reviews · location · rooms · roomlist · amenities · muslim ·
cheaper_dates · kv · soft_redirect · null` (`null` = text-only)

`source` ∈ `record · reviews · indicative · none` — grounding metadata for the
moderator log **only**. By product decision no grounding badge is rendered to
users (see DECISIONS.md).

Intents are defined **once, hotel-agnostically**: each `answer(hotel, lang)`
reads from the hotel record, so adding a hotel needs no new catalog.

## Chip funnel

Chips are **generated per turn, not authored per intent**:

- **Depth 1** in a theme → `deeper · tangent · advance`
- **Depth ≥ 2** → drop "deeper" → `tangent · tangent · advance`
- Changing theme **resets** the streak

Rationale: someone who has drilled twice already has that answer; continuing to
offer "deeper" spins them. Pivot to breadth plus forward motion.

Every topic the engine **offers** is recorded — not just the ones tapped — and is
never re-offered. Chips rotate to fresh topics each turn; when a theme is
exhausted it is skipped and the row thins gracefully to just the advance CTA.

The advance chip shows **every turn** and is an action ("See rooms & prices" /
"Book now"), never a question. All other chips are natural questions in the
user's own voice.

Tunables, both one-liners:

| Knob | Where | Current |
|---|---|---|
| Depth threshold | `DEPTH_TANGENT_THRESHOLD` in `app.js` | `2` |
| Advance target | `ADVANCE_INTENT` in `app.js` | `"book"` |

## Content coverage

30 intents across 6 themes — `reviews` (5) · `location` (4) · `rooms` (9) ·
`practical` (3) · `amenities` (5) · `muslim` (4). 185 keywords. All 30 are
reachable as chips and answer for both deep hotels.

Deep content is authored for **One&Only One Za'abeel** and **The Lana**.
Atlantis and Address Sky View resolve through the same intents but have thinner
records — steer participants to the deep two.

Hotel content (rooms, rates, amenities, landmarks, review quotes) is taken from
the real Booking.com listings, so answers stay plausible under scrutiny.

## Languages

English and Arabic (RTL) are both complete — all 30 answers, all 30 chip
labels, and 37 widget chrome strings. Verified by sweeping the rendered DOM for
Latin-script leakage.

Remaining English is intentional: brand and proper nouns, room-rate tags that
come from the source listing as-is, and the Leaflet/CARTO map attribution.

## Moderator instrumentation

A session event log lives in `state.sessionLog`, persisted to localStorage.
**Export as JSON via the history icon in the chat header.**

Events: `open_chat` · `quick_card` · `freetext_send` · `intent_matched` ·
`intent_unmatched` (with the query) · `followup_tap` · `ai_reply` (intent,
theme, depth, chip mode) · `date_changed` · `reached_booking` · `reached_end` ·
`book_now` · `end_back_to_chat` · `end_restart`.

**`intent_unmatched` is the richest signal** — those are the phrasings a flat
keyword matcher cannot reach, and the evidence for whether an LLM router earns
its place at launch.

## Pre-test gate

```bash
node audit.js
```

Checks, headless, against the real `data.js`:

1. every keyword self-resolves to its own intent (no misroutes)
2. every `deeper` target and `CHIP_LABEL` key resolves
3. every intent has a theme, a chip label and a priority slot
4. every theme has a `THEME_PRIMARY`; every tangent theme is non-empty
5. simulated 14-turn sessions from all 5 entry points — advance chip always
   present, zero topic repetition, no chip duplicating the advance target
6. every intent answers for both deep hotels, within the text-length cap

It has already caught bugs that survived code review. **Treat a failure as
blocking.** Any new intent needs a `theme`, a `CHIP_LABEL` entry, and a
`PRIORITY` slot placed specific-before-generic.

## Booking is intentionally not wired

Any "Book now" (chat, any room type) or rate selection on the detail page lands
on an end-of-prototype screen offering *back to chat* (conversation preserved)
or *restart prototype* (clears conversations, funnel and per-hotel UI state;
keeps language, theme and the session log).

## Known ceiling — expect and log this

Phrasings that dodge the keywords fall through to the soft redirect. Example:
*"somewhere my parents can relax"* → fallback. That is the flat-matcher limit,
it is expected, and it is exactly the evidence the live phase needs.
