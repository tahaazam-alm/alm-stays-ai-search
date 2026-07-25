# Almosafer — Hotel AI Chat prototype

Clickable prototype of a **scripted** (no live LLM) AI-chat feature on the hotel
details page, built for moderated usability testing on mobile.

Live: https://tahaazam-alm.github.io/alm-stays-ai-search/

## Running locally

Static files — no build step. Serve the folder over HTTP (needed for the map
tiles and `fetch`):

```bash
python3 -m http.server 8140
```

Then open http://localhost:8140

## Files

| File | Purpose |
|---|---|
| `index.html` | Entry point. `?v=NN` query params on the CSS/JS tags are cache-busting — bump after an edit. |
| `data.js` | Hotel records + the whole AI engine: intent catalog, keyword matcher, chip labels, i18n strings. |
| `app.js` | Renderer (`state` → `render()` rebuilds `#app`), widgets, chip funnel, instrumentation. |
| `styles.css` | All styling, light + dark themes, LTR + RTL. |
| `audit.js` | Pre-test gate — run `node audit.js` after any intent change. |
| `assets/` | Hotel and landmark imagery. |

## The response contract

Every reply — scripted now, LLM later — is one object the front end renders
blindly:

```js
{ intent, theme, kind, text, widget, source, chips, depth }
```

`kind` ∈ `reviews · location · rooms · roomlist · amenities · muslim ·
cheaper_dates · kv · soft_redirect · null`

`source` (`record` / `reviews` / `indicative` / `none`) is grounding metadata
for the moderator log **only** — by product decision no grounding badge is
rendered to users.

## Chip funnel

Chips are generated per turn, not authored per intent:

- **Depth 1** in a theme → `deeper · tangent · advance`
- **Depth ≥ 2** → drop "deeper" → `tangent · tangent · advance`
- Changing theme resets the streak

Every topic the engine *offers* is recorded (not just tapped ones) and never
re-offered, so chips rotate to fresh topics and thin gracefully to just the
advance CTA when a theme is exhausted. Threshold is one constant
(`DEPTH_TANGENT_THRESHOLD` in `app.js`).

## Moderator instrumentation

A session event log is kept in `state.sessionLog` and persisted to
localStorage. Export it as JSON via the **history icon** in the chat header.

Events: `open_chat`, `quick_card`, `freetext_send`, `intent_matched`,
`intent_unmatched` (with the query), `followup_tap`, `ai_reply`,
`date_changed`, `reached_booking`, `reached_end`, `book_now`,
`end_back_to_chat`, `end_restart`.

`intent_unmatched` is the richest signal — those are the phrasings a flat
keyword matcher can't reach, and the evidence for whether an LLM router earns
its place at launch.

## Pre-test gate

```bash
node audit.js
```

Checks keyword self-resolution (no misroutes), chip-target validity, intent
registration completeness, theme wiring, and simulated 14-turn sessions from
every entry point (advance chip always present, zero topic repetition, all
intents answer within the text-length cap).

Any new intent needs a `theme`, a `CHIP_LABEL` entry, and a `PRIORITY` slot
placed specific-before-generic.

## Scope notes

- Deep content is authored for **One&Only One Za'abeel** and **The Lana**; the
  other two hotels resolve through a generic fallback.
- English and Arabic (RTL) are both complete.
- Booking is intentionally not wired — any "Book now" or rate selection lands
  on an end-of-prototype screen with *back to chat* / *restart*.
