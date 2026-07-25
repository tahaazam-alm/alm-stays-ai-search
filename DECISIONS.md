# Decisions

What was decided, why, and what is still open. Anything here was a deliberate
choice — please don't reverse one without checking the reasoning.

---

## Product decisions (settled)

### Scripted, not LLM — for this test
Control beats intelligence when measuring behaviour. An LLM adds latency,
variability and unpredictability, all of which are confounds in a usability
study. Free-text misses are **data**, not failures.

**Live phase intent:** an LLM **router**, not a generator. The model's only job
would be to pick an intent ID from the closed set (and optionally chips). It
never writes answers, never supplies facts, never invents widgets. Retrieval
owns facts; the funnel logic stays flat code because determinism is a feature
there. Validate every routed ID against the allowed set, with keyword fallback.

### Grounding tags are internal-only
`source` (`record` / `reviews` / `indicative` / `none`) is tracked on every reply
and written to the moderator log, but **never rendered to the user**.

Visible provenance badges would themselves prompt extra probing and bias the
trust finding — the very thing being measured.

### Deep content for 2 hotels, not 4
One&Only One Za'abeel and The Lana get the full catalog. Atlantis and Address
Sky View share the intents but have thinner records.

Steer participants to the deep two. Every intent still answers for those two —
enforced by `audit.js` gate 6.

### Keep the "Book room" tile as its own entry
The brief's themes fold pricing into a general rooms theme; we kept a distinct
booking tile because it is the primary conversion path and testing whether users
reach it is a research goal.

### Chip labels are natural questions, not commands
"How did guests rate cleanliness?" rather than "Cleanliness score". Questions in
the user's own voice read more human and make the destination obvious before the
tap. **The advance chip stays an action** ("See rooms & prices" / "Book now") —
it is a CTA, not a question.

⚠️ A confident label promises the system can answer it. **Every chip must
resolve** — `audit.js` gate 2 enforces this.

### Depth-aware chips, and never repeat a topic
Depth 1 offers a deeper same-theme chip; from depth 2 the funnel drops "deeper"
and pivots to cross-theme tangents. Someone who has drilled twice already has
that answer.

Every **offered** topic (not just tapped ones) is recorded and never re-offered,
so chips stay fresh and the row thins to just the advance CTA when a theme runs
out.

### The advance chip shows every single turn
There is always one tap to booking from anywhere in the conversation.

### "Muslim friendly", not "Faith & family"
Renamed throughout: theme `muslim`, intent `muslim_fit`. Reflects how the
Saudi/Gulf base actually asks, and these are often *deciding* questions asked
before price.

### Be honest about vibe, even when unflattering
The Muslim-friendly and family widgets have a **"Worth knowing"** column that
discloses the rooftop bar, alcohol on site, and the *absence* of a dedicated
prayer room.

A conservative family self-selecting out **before** booking is a stronger trust
signal than a padded amenity list. Never assume the user wants alcohol-free or
prayer facilities — surface these as answerable topics and let them pull.

### Assert nothing outside the record
There is no qibla-direction field and no halal certification, so the answers say
so explicitly rather than implying. A confidently wrong "yes" on halal, alcohol,
prayer, price or policy is the worst possible failure mode.

### Cheaper dates: only show genuinely cheaper ones
No "check price" placeholders. Every card shows a real price and a "Save X" pill,
with *"Your dates"* anchored. **If nothing nearby is cheaper, say so plainly** —
moderators should expect that outcome so it isn't read as a bug.

Prices are hedged as indicative until checked (`source: "indicative"`).

### Date changes are conversational
Tapping a date inside the chat echoes a user turn ("Switch to 13–19 Sep") and
the AI replies with the updated rooms, rather than silently mutating the UI. The
"Now viewing" divider tracks the active dates.

Room rates **scale** by the picked date's ratio to the anchor, so an advertised
saving actually flows through to the prices shown. Without this the date card and
the room card contradicted each other.

### Soft redirect, never a bare "not found"
Misses lead with something useful — top reviews — rather than an apology.
Same honesty, warmer landing.

### Booking is a dead end, deliberately
Any "Book now" on any room type, and any rate selection on the detail page, lands
on the end-of-prototype screen. Restart clears conversations/funnel/UI state but
**keeps** language, theme and the session log (the log is the research artifact).

---

## Technical decisions (settled)

### Intents defined once, hotel-agnostically
Each `answer(hotel, lang)` reads from the hotel record. Adding a hotel needs no
new catalog. This replaced an earlier per-hotel catalog that duplicated content.

### Word-boundary keyword matching, not substring
Keywords must start at a word boundary. Stems still work (`amenit` matches
"amenities") but false hits die. See ENGINEERING-NOTES for the bug this fixed —
priority ordering alone **cannot** fix that class of problem.

### Priority ordering, specific before generic
`PRIORITY` in `data.js` resolves real collisions ("child policy" must beat
`family`, "family rooms" must beat `family`, "room service" must beat
`cat_service`, "halal friendly" must beat `halal`, "refund policy" must beat
`cancellation`'s neighbours). Verified by `audit.js` gate 1.

### `rooms` participates in the tangent pool, minus its headline
`rooms` has the most content, and excluding it entirely stranded topics that
could never surface as chips. It is now tangent-eligible, but `book` (its
headline) is suppressed as a topic chip because the advance CTA already points
there — otherwise a chip row rendered the same destination twice.

### `<details>` for the room list
Native disclosure means expand/collapse needs no JS and survives the full
re-render that every interaction triggers.

### Scroll listener, not IntersectionObserver, for the FAB tooltip
IO never fired in the test browser — not even the initial callback the spec
guarantees. A `requestAnimationFrame`-throttled scroll listener reading
`getBoundingClientRect()` is trivially cheap, verifiable, and works on the
actual test devices.

### CARTO basemap, not default OSM
Minimal grey/white (Positron) so custom pins and cards read as the focal layer.
Dark theme uses Dark Matter tiles **brightened and tinted toward navy** via CSS
filter, because raw `dark_all` reads near-black next to the app's surfaces.

### Real driving routes via OSRM
Tapping a landmark draws the actual road-following path from the free public OSRM
demo server, with a straight-line + haversine fallback if it is slow or
unreachable. No API key.

### Cache-busting is manual
`?v=NN` query params in `index.html`. The local Python server sends no cache
headers, and GitHub Pages caches aggressively. **Bump after every CSS/JS edit.**

### Repo scope: the prototype only
`mirror/` (a byte-for-byte copy of Almosafer's live production bundle) and the
older `prototype/` are **excluded** from the public repo. Publishing the mirror
would republish their shipped build.

---

## Open decisions

| Question | Current state | Notes |
|---|---|---|
| Depth threshold 2 or 3? | `2` | One-number change in `app.js`. Decide on device — does dropping "deeper" after two probes feel right? |
| Offered-forever, or eligible again after N turns? | forever, per session | If testing shows it drops genuinely useful chips too eagerly, add a cooldown. |
| Should the advance chip back off? | shows every turn | Open question from the handoff: should it soften after the user has seen the rooms widget? |
| Grounding tags visible in UI? | internal-only | Revisit only if the trust finding needs it; see reasoning above. |
| `family` shares the `muslim` widget | shared | The wireframes show a **separate fit-for-trip** widget (family review evidence, "balconies unsafe for children" style notes). Currently `family` renders the Muslim-friendly columns — honest, but not the wireframe's intent. |
| Translate room-rate tags? | English | Tags like "Good breakfast included" come from the source listing. The data is already `{en, ar}` shaped, so it is authoring work only. |
| Per-night vs per-stay on room cards | per-night figure, unit removed from the card | The unit now appears only in the answer prose. Consider a small "per night" line if participants misread it. |

---

## Pre-test checklist

- [ ] `node audit.js` passes
- [ ] Every chip resolves (gate 2 covers this)
- [ ] Empty states exist: no-cheaper-dates, soft redirect, no-matching-rooms
- [ ] Muslim-friendly answers assert nothing outside the record
- [ ] Verify carousel scroll cues and tap targets **on the real test devices**
- [ ] Confirm the depth threshold feels right on device
- [ ] Instrumentation exports cleanly on the test device
- [ ] Open the live Pages URL on the actual phone — first run of map tiles and
      OSRM routing from an HTTPS origin
