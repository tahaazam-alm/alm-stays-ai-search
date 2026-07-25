# Engineering notes

Read before editing. Two sections:

1. **Load-bearing details** — things that look like noise but are deliberate, and
   will break something if simplified.
2. **Bugs already found and fixed** — several survived code review and were only
   caught by rendering or by the audit. Don't reintroduce them.

---

## 1. Load-bearing details

### `render()` destroys the DOM every time
`state` change → full `innerHTML` replacement. Anything stateful in the DOM is
lost: scroll offsets, `<details>` open state, event listeners.

Re-attach in the `sync*()` functions at the end of `render()`:
`syncMaps()` · `syncCarousels()` · `syncFabTooltip()`.

**Never call `render()` from inside a scroll or carousel handler** — it wipes the
position the user is looking at. The carousel dot handler scrolls the strip
directly for exactly this reason.

### No inline `onclick` — ever
CSP in the preview environment refuses inline handlers and they threw on every
click. Everything goes through `data-action` + the single delegated listener.

### Cache-busting is manual
`?v=NN` in `index.html`. Bump it after **any** CSS/JS edit. Symptoms of
forgetting: your change simply doesn't appear, or appears half-applied because
CSS updated and JS didn't. This bit twice during the build.

### `--ai-glow-angle` needs `@property`
The rotating-gradient stroke animates a registered custom property. Engines
without `@property` fall back to an opacity pulse. Don't "simplify" the
`@property` block away.

### The glow is masked to a ring on purpose
`mask-composite: exclude` knocks the middle out so the gradient can only paint
the ring. A negative `z-index` does **not** work here — per the CSS painting
order, negative-z children still paint above their host's own background, which
blanked the banner out entirely. See the fixed bug below.

### Horizontal chevrons mirror in RTL, vertical ones must not
`[dir="rtl"]` flips `[data-action="back"]`, chip chevrons, the banner chevron and
the "swipe for more" arrow. Accordion carets (chevron-down) are direction-neutral
and are deliberately excluded from that selector.

### `loc()` is not called `L`
`L` is Leaflet's global. An earlier helper named `L` shadowed it and broke every
map on the page.

### `TANGENT_SKIP_PRIMARY`
Suppresses a theme's headline intent as a *topic* chip. Only `rooms` is in it,
because the advance CTA already points at `book`. Without this a chip row could
render `book` twice.

### Keep these five in sync for any new intent
`theme` · `THEME_PRIMARY` · `TANGENT_THEMES` · `PRIORITY` · `CHIP_LABEL`.

Renaming a theme without updating `THEME_PRIMARY` leaves it with no headline and
it **silently drops out of the chip rotation**. `audit.js` gates 3 and 4 catch
this.

### `distLabel()` for every rendered distance
Distances are stored canonically as `"0.8 km"` / `"350 m"`. Render them through
`distLabel()` so Arabic gets `كم` / `م`. Raw Latin units get reordered by the
bidi algorithm in an RTL paragraph — see the fixed bug below.

### `CHAT_STRINGS` + `cs()` for widget chrome
Any user-visible string inside a widget belongs in `CHAT_STRINGS` in `data.js`,
read via `cs(key)`. Do not inline English in a renderer — that is how 27 strings
shipped English-only the first time.

---

## 2. Bugs found and fixed

Grouped by how they were caught, because that says something about what testing
actually works here.

### Caught only by rendering it

**Glow covered the banner.** The first gradient-glow attempt used `z-index:-1`
pseudo-elements. Per the CSS painting order, negative-z children paint *above*
their host's own background, so the conic gradient blanked out the banner
content. Fixed with a masked ring (`mask-composite: exclude`).

**Image carousel didn't work at all.** It rendered a single `<img>` and each dot
tap fired a full `render()`, rebuilding the chat and resetting scroll. Rebuilt as
one horizontally-scrolling snap strip: native swipe works with no JS, dots
smooth-scroll in place, and a scroll listener keeps the active dot in step.

**Route line looked broken for nearby landmarks.** The line rendered correctly —
the popup card was sitting on top of it. Fixed by not auto-opening the popup when
a route is triggered from the landmark list (the row already shows name and
distance).

**`flyToBounds` never resolved.** Leaflet's animated fit stalls in some
environments. All map fitting now uses `fitBounds(..., { animate: false })`.

**Route framing.** Fitting to the full road polyline zoomed back out (a looping
road has a much larger bbox than the direct distance). Now fits to the route
geometry with tighter padding so the whole path stays in frame.

**`L()` shadowed Leaflet.** Broke every map. Renamed to `loc()`.

**Bidi reordered distances.** `"0.8 km"` rendered as `"km 0.8"` in RTL because
the digits and Latin unit form separate bidi runs. Fixed via `distLabel()`
(`0.8 كم`).

**End-screen icon rendered at 600px.** Stale CSS cache — the `?v=` bump hadn't
been picked up. Not a code bug, but the symptom looks exactly like one.

### Caught only by the audit

**`friendly` was too generic a keyword.** On `cat_service` it swallowed "children
friendly", "muslim friendly" and "halal friendly". Invisible in review.

**The Lana had no policies / children / payment / muslim record data**, so five
intents silently fell through to the soft redirect. Data added.

**Advance target offered as a topic chip.** After adding `rooms` to the tangent
pool, a chip row rendered `book, quiet, book`. Fixed, plus a permanent audit
assertion so it can't regress.

### Caught by reading the data, not the code

**`refundable` regex matched `Non-refundable`.** `/free cancellation|refundable/i`
matches the substring inside "Non-refundable", so **"find the cheapest
refundable" returned a non-refundable rate and stamped a green "Free
cancellation" on it** — precisely the confidently-wrong policy claim the brief
calls the worst failure mode. Now uses a negative lookahead: `(?<!non-)\brefundable`.

**`driveMinutes` treated metres as kilometres.** `parseFloat("350 m") * 3` =
1,050 min. Only surfaced when sub-kilometre landmarks were added. Fixed with
`distanceKm()` parsing the unit.

**DXB distance was wrong** — 12 km in the prototype, 8 km on the real listing.
Corrected in data and in the transport answer text, which also claimed a
"16-minute drive".

**Stale prose after data changes.** The pool answer still said "an infinity pool"
after the data became "2 swimming pools"; location/dining/transport answers still
named City Walk and Dubai Mall after those landmarks were replaced. Worth
re-reading answer text whenever the underlying record changes — the audit checks
that answers *exist*, not that they're still *true*.

### Caught by a weak test that had to be replaced

**19 of 30 answers had no Arabic**, and my first check reported "0/30 identical"
— which looked clean but was wrong. Templates like
`` `${h.address[lang]} — ... is ${dist} away` `` interpolate localized *data*
into English *prose*, so the strings differ per language while the sentence stays
English.

Replaced with a sweep of the **rendered DOM** for Latin-script words against an
allowlist of proper nouns. That found 10 real leaks. Worth reusing if content
grows:

```js
// in the browser console, with the chat open
for (const it of INTENTS) {
  state.chatMessages[h.id] = []; state.chatFunnels = {};
  pushChatResponse(h, resolveIntent(h, it.id, 'ar')); render();
  const words = document.querySelector('.chat-msg.ai-block').innerText.match(/[A-Za-z]{3,}/g) || [];
  // compare against an allowlist of brand / proper nouns
}
```

**Lesson worth keeping:** for i18n, assert on what renders, not on whether two
strings differ.
