# Mobile audit — AI chat + all themes

Audited on the running build (`?v=85`) at **390×844** (iPhone 14/15) and
**375×667** (iPhone SE), LTR and RTL, light and dark. Every item below was
observed on render, not inferred from code.

Ordered by impact on the moderated test. **P0 items will distort findings** —
participants will report layout confusion instead of content preference, which
is the opposite of what this study measures.

---

## Status

**Done (`?v=99`)** — items 1, 2, 3 (partial), 6, 12, and item 9 for the chip rows.
Starter options and follow-ups are one pill style in two scrolling lines, pinned
directly above the composer so they ride with it when the keyboard shrinks the
overlay; viewport-relative hero; no keyboard on open; keyboard-aware overlay
height; bottom fade on the conversation.

**One pill style throughout, two lines each.** Starter options are pills in a
2-row horizontal scroller (`grid-auto-flow: column` — `flex-wrap` gives 2 or 3
lines depending on label length and language, a 2-row grid guarantees two).
Follow-ups are the same pill: topics scroll on line 1, advance CTA on line 2.

Two dead ends on the way, both worth not repeating:

- **The advance CTA cannot share a line with the topic chips.** Pinned at the
  inline end of one scrolling row it took half the width and clipped the topic
  behind it mid-word — it read as a broken overlap, and ~190px was too little
  for the topics.
- **A full-width filled button for the CTA is too heavy.** It became a third
  competing bar stacked above the white composer pill. Same pill as everything
  else, on its own line, reads far better.

All pills are `min-height: 44px`, so this also closes item 9 for the chip rows.

| Metric | Before | After |
|---|---|---|
| Conversation area, 390×844 | 340px (40%) | **656px (78%)** |
| Conversation area, 375×667 | 163px (24%) | **479px (72%)** |
| Conversation area at keyboard height (508) | 240px, answer off-screen | **320px (63%), answer visible** |
| Follow-up chip block | ~180px, 3 stacked rows | **41px, 1 row** |
| Hero image height | 208px fixed | 116–150px, viewport-relative |
| Keyboard on chat open | yes | no |

⚠️ **Do not make `--vvh` an always-on binding.** The first attempt set it on
every `visualViewport` event. Those events do not fire for every viewport
change, so the variable went stale and pinned the overlay to the previous
height — pushing the composer 177px below the fold, the exact bug it exists to
prevent. The overlay's base height is `100dvh` (correct with no JS at all) and
`--vvh` is applied only while `innerHeight - visualViewport.height > 80`, with
every event re-checking and clearing a stale value.

**Still open** — items 4, 5, 7, 8, 9, 10, 11, 13, 14, 15.

---

## Measured baseline

| Metric | 390×844 | 375×667 | Should be |
|---|---|---|---|
| Scrollable conversation area, first open | 340px (40%) | **163px (24%)** | ≥ 55% |
| Conversation area, keyboard open | **0px visible (iOS)** / 240px (Android) | — | ≥ 350px |
| Pinned starter grid | 470px | **356px** | ≤ 200px, scrollable |
| Follow-up chip block, per turn | ~180px (3 stacked rows) | ~180px | ~56px (1 row) |
| Composer input font-size | 14px | 14px | 16px |
| Tap targets under 44×44 (detail screen) | **29** | 29 | 0 |
| Bottom safe-area padding | **0** | 0 | `env(safe-area-inset-bottom)` |

---

## P0 — fix before the next test session

### 1. The chat intro block never collapses, and it is not scrollable
`styles.css:635` `.suggestion-grid` sits **outside** `.chat-scroll` with
`flex-shrink: 0`, so the five starter tiles claim their full height first and
the conversation gets whatever is left.

On iPhone SE this leaves **163px** for 400px of content. The result reads as a
rendering glitch: the hero image is sliced in half by the card grid and the
context line (`.chat-context-line`, `styles.css:754`) disappears entirely. At
390px the same line is cut mid-sentence — *"I'll only ask what your booking
doesn't"*.

**UI change** — move `.suggestion-grid` inside `.chat-scroll` so the whole
opener scrolls as one column. Keep only the composer pinned.

**Interaction change** — collapse the opener after the first reply: hero strip
and the 26px `.chat-heading` (`styles.css:626`) animate out, leaving the
"Now viewing" divider as the scroll-back anchor. Conversation starts at the top
of the viewport from turn 2 onward.

---

### 2. `chatInput.focus()` runs on every render
`app.js:1226` refocuses the input on each re-render while the chat is open. On
mobile that forces the keyboard up the instant the chat opens, and pops it back
after **every chip tap** — the keyboard covers the chip row the participant is
trying to read.

**Interaction change** — only refocus when the input already had focus before
the re-render:

```js
const hadFocus = document.activeElement?.id === "chatInput";
// ...after innerHTML replacement
if (chatInput && state.chatOpen && hadFocus) { chatInput.focus(); /* restore caret */ }
```

Open the chat with the keyboard **down** — the starter tiles are the intended
first interaction, and whether participants tap them or type is a research
question. Auto-focusing answers it for them.

---

### 3. With the keyboard open the chat is unusable — on both platforms

Measured at 390×844 with a 336pt keyboard + accessory bar (iPhone 14),
conversation showing one reviews answer.

**iOS Safari.** `.chat-overlay` (`styles.css:603`) is `position: fixed; inset: 0`,
so it stays **844pt tall** while the visible area drops to 508pt. Everything
below 508 is behind the keyboard:

| Element | Position | With keyboard |
|---|---|---|
| Follow-up chips | 644–764 | **fully hidden** |
| Composer | 764–844 | **fully hidden** |
| Scores widget | ~505–644 | mostly hidden |

The participant cannot see the field they are typing into, or the chips.

**Android / Chrome.** The layout viewport *does* shrink to 508, so nothing is
occluded — but the fixed chrome takes 269 of those 508pt (68 header + 121 chips
+ 80 composer), leaving a **240pt** conversation area holding **838pt** of
content. Rendered, the visible result is the intro hero sliced by the chip row
and **no part of the AI's answer on screen** — while the participant types a
follow-up question about it.

Compounded by item 2: because `chatInput.focus()` fires on every render, this
state is entered *immediately on opening the chat*, before the participant has
chosen to type anything, and re-entered after every chip tap.

**UI change** — drive the overlay height from `visualViewport` so iOS behaves
like Android:

```js
const vv = window.visualViewport;
const setVH = () => document.documentElement.style
  .setProperty("--vvh", `${vv.height}px`);
vv?.addEventListener("resize", setVH);
vv?.addEventListener("scroll", setVH);   // iOS shifts rather than resizes
setVH();
```
```css
.chat-overlay { height: var(--vvh, 100dvh); }
```

That alone is not enough — at 508pt the layout still fails. It has to combine
with items 1 and 6:

**Interaction change — keyboard-open is a distinct layout state.** On
`focusin` of the composer:

- collapse the intro hero and the 26px heading (item 1) — nothing decorative
  survives keyboard-open;
- collapse the chip block to the single scrolling row (item 6), or hide it
  entirely and restore it on blur;
- scroll the conversation to the last message.

Budget: header 68 + composer 80 = 148pt of chrome, leaving ~360pt of
conversation at 508 — enough to read an answer while typing about it. Verify on
device: the Arabic keyboard with the predictive bar is taller than the English
one, so 336pt is the optimistic case.

---

### 4. Composer input triggers iOS zoom-on-focus
`styles.css:946` sets `font-size: 14px`. `index.html:5` tries to suppress this
with `maximum-scale=1.0, user-scalable=no` — **iOS Safari has ignored that
since iOS 10**, so the page zooms on focus and stays zoomed. The same attributes
also block pinch-zoom, an accessibility failure.

**UI change** — input to `font-size: 16px`; drop `maximum-scale` and
`user-scalable` from the viewport meta, keep `viewport-fit=cover`.

---

### 5. No safe-area insets anywhere
`viewport-fit=cover` is set but `env(safe-area-inset-*)` is never used. On any
notched device the header close/history buttons sit under the status bar, and
the composer, FAB (`styles.css:518`, `bottom: 24px`) and toast
(`styles.css:960`) sit under the home indicator.

**UI change**

```css
.chat-header  { padding-top: calc(16px + env(safe-area-inset-top)); }
.chat-input-bar { padding-bottom: calc(18px + env(safe-area-inset-bottom)); }
.fab-ai, .toast { bottom: calc(24px + env(safe-area-inset-bottom)); }
```

---

### 6. Follow-up chips stack into three full-width rows
`.suggestion-grid.followup-pinned` (`styles.css:639`) uses `flex-wrap: wrap`, so
each long question chip claims its own row — ~180px of pinned footer on **every
turn**, on top of the 80px composer. A third of the screen is chrome.

**UI change** — one horizontally scrolling row: `flex-wrap: nowrap`,
`overflow-x: auto`, `scroll-snap-type: x proximity`, edge fade mask.

**Interaction change** — pin the advance CTA ("See rooms & prices" / "Book
now") as a non-scrolling chip at the inline-end so it is always reachable, and
let the two topic chips scroll behind it. This preserves the DECISIONS.md rule
that the advance chip shows every turn while cutting the footer to ~56px.

---

## P1 — fix before the test if there is time

### 7. `muslim` / `family` two-column widget is unreadable at 390px
`.chat-faithfit-cols` (`styles.css:811`) is a two-column flex. At 390px each
column is ~165px — roughly **22 characters per line**. Every bullet wraps to
3–5 lines, and the uneven column heights leave a large dead gap under "Worth
knowing". In RTL at 375px the last bullet is hard-clipped mid-word.

This is the theme where honesty about the rooftop bar and the missing prayer
room actually matters, and it is the least readable one.

**UI change** — stack to a single column below 480px, with "What's here" and
"Worth knowing" as two labelled sections rather than columns. Keep the teal/gold
dot colours as the distinguishing signal.

### 8. Content truncated mid-word across three widgets
- **Landmark cards** (`styles.css:875`, `grid-auto-columns: calc(50% - 4px)`) —
  *"World Trade Cen…"*. Two per row at 390px is too tight for real venue names.
- **Room rows** — *"Za'abeel Room King · Burj Kh…"*; the price and chevron take
  their width first and the name absorbs the loss.
- **Standard amenities row** (`.chat-amrow`, `styles.css:794`) — clipped hard at
  the viewport edge mid-word (*"Roo…"*) with no fade and no scroll cue. Reads as
  broken rather than scrollable.

**UI change** — landmark cards to `grid-auto-columns: 78%` so the next card
peeks (a real swipe affordance, and full names fit). Room rows: allow the name
two lines and give the price block `flex-shrink: 0`. Add a right-edge
`mask-image` fade to every horizontal scroller.

### 9. 29 tap targets under 44×44
Worst offenders are text-only buttons at **15px tall**: `view-room-details`,
`toggle-room`, `see-all`. Header and hero icon buttons are 36px; rooms tabs
28px; the `chat-send` button (`styles.css:951`) is 38px.

**UI change** — `min-height: 44px` on all `.icon-btn`, `.rooms-tab`,
`.chat-send`; wrap the 15px text buttons in a padded hit area (visual size
unchanged, `padding: 14px 0; margin: -14px 0`).

### 10. Review rails cut the next card at an arbitrary point
`.chat-revrail .chat-card` (`styles.css:773`) is `width: 68%; max-width: 260px`.
At 390px the peeking card shows ~40% of its text, truncated mid-word
(*"recom…"*, *"throug…"*). It looks like an overflow bug, not a carousel.

**UI change** — `width: 82%`, `max-width: none`, `scroll-snap-align: center`,
and clamp card text to 3 lines so the truncation is deliberate.

**Interaction change** — replace the 11px *"swipe for more"* text with dot
indicators, consistent with the detail-page gallery carousel.

---

## P2 — polish

### 11. Hotel card price clipped on the list screen
"The Lana – Dorchester Collection" pushes the price column out of the card;
*"Total for 2 Nights"* is cut. The title needs `min-width: 0` and two-line
clamping, or the price needs `flex-shrink: 0`.

### 12. Hero strip is oversized for short screens
`.chat-hero-imgs img` (`styles.css:632`) is a fixed `288×208`. On a 667px screen
that is 31% of the viewport before any content. Suggest `height: clamp(140px,
24vh, 208px)`.

### 13. Only two media queries, both width-only
`styles.css:564` (420px) and `styles.css:985` (400px). Nothing responds to
**short** viewports, which is the actual constraint here.

**UI change** — add `@media (max-height: 700px)` to shrink the hero strip, the
26px heading, and the starter-tile padding.

### 14. Cheaper-dates cards do not read as tappable
The affordance is an 11px grey line, *"tap a date to switch"*. Give the cards a
pressed state and a small chevron or radio affordance.

### 15. Amenity photo cards have unequal label heights
`.chat-amcard-grid` (`styles.css:799`) — *"Spa & wellness centre"* wraps to two
lines, *"2 swimming pools"* does not, so the labels misalign across the row.
Set a `min-height` on the label area, or clamp to one line.

---

## Suggested order of work

1. **Layout pass** — items 1, 6, 12, 13. One change to the scroll container plus
   the chip row recovers roughly 350px of usable screen. Everything else is
   easier to judge afterwards.
2. **Keyboard pass** — items 2, 3, 4, 5. Free-text questions are currently not
   viable on device: the participant cannot see the input on iOS, or the answer
   on Android. Since *"do they tap chips or type their own questions?"* is
   research question 2, and `intent_unmatched` is called the richest signal in
   the README, a broken keyboard state doesn't just annoy — it suppresses the
   primary evidence the live phase depends on.
3. **Widget pass** — items 7, 8, 10, 11, 15.
4. **Touch pass** — item 9.

---

## Notes

- Nothing here changes intent routing, chip logic or copy, so `node audit.js`
  gates 1–6 are unaffected. Re-run it anyway before the session.
- Every change above is CSS or a small `render()` adjustment — **bump `?v=` in
  `index.html`** or none of it will appear.
- Items 1, 6 and 7 change how much content is visible per turn. Re-check the
  depth-threshold question in `DECISIONS.md` on device afterwards; the current
  "does dropping deeper after two probes feel right?" judgement was formed
  against a cramped layout.
