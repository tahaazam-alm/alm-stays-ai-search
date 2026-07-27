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

### There is always one tap to booking — but not always a chip
The advance chip shows on every turn **except where the widget already renders a
"Book now"**. Two identical CTAs on one screen is noise, so the chip is dropped
there and the freed slot goes to a third topic the guest has not asked about yet.

`widgetHasBookCta()` is the single source of truth: every room card qualifies —
the list rows, the single-match card, and the cheapest-rate card. **The one
exception is the total-cost breakdown**, which has no control of its own, so
removing the chip there would strand booking.

This was originally scoped to `kind: "roomlist"` alone, which missed
`cheapest_refundable` — it renders the full booking card, button included, and
still got the chip.

`audit.js` gate 5 now asserts the **reachability**, not the chip: every reply
must offer a route to booking, as the advance chip or as the room cards' CTA. A
reply with neither is the regression worth catching.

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
There is no qibla-direction field and no halal certification, so the answers do
not imply otherwise. A confidently wrong "yes" on halal, alcohol, prayer, price
or policy is the worst possible failure mode.

**Amended:** not asserting something is not the same as narrating its absence.
Two sentences were removed for saying nothing about the hotel:

- prayer — *"Qibla-in-room isn't on file."*
- halal — *"I don't have a halal certification on file, so I can't confirm that
  specifically."*

Both were data-availability language rather than answers, and read as system
messages. What keeps each answer honest is already in the sentence that remains:
*"no dedicated prayer room is mentioned in guest reviews"* is a real finding,
and *"guests describe halal-friendly options"* attributes the claim to reviews
rather than to the hotel. Neither now implies a certification or a qibla
marker exists.

Two similar sentences survive on purpose, because the missing fact is one a
guest would actually want: spa "Treatment hours aren't on file" and gym
"Opening hours aren't on file". Those say *check this yourself*; the removed
ones said nothing.

Empty-state fallbacks are a separate case and stay — when there genuinely is no
data ("I don't have nearby dining on file for this stay"), the absence *is* the
answer.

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

### "Cheapest" ranks, it does not filter
A superlative asked for **one** room, so after the requirements filter, the list
is ranked down to one and the sentence says how many it beat: *"The cheapest of
3 room types that match — with a king bed."* The `rank` rides on the widget so
the renderer narrows identically off the same filter, and the card quotes the
cheapest rate that actually met the requirements.

Only the cheap direction exists — nobody asks a booking assistant for the most
expensive room.

This also closed a routing gap: *"cheapest room with a view"* used to reach
`cheapest_refundable` (which owns the phrase "cheapest room") and quietly drop
the view. A superlative with a requirement attached now always takes the
generated path, which can both filter and rank.

Compared on the **raw** rate price. A picked date scales every rate by the same
ratio, so the ordering — and therefore the winner — is identical either way.

### A single match shows the card, not a collapsed row
A one-result room list has nothing to compare against, so the collapsed row is
all cost and no benefit — the guest has to tap to see the thing they just asked
for. One match renders the full booking card instead (no RECOMMENDED eyebrow:
it is the only room that fits, not a pick), and the "N of M rooms" line is
dropped because the sentence above it already says "1 of 6 …" word for word.

The copy follows: no "tap to compare" where there is nothing to tap, and the
plural is fixed — `rooms_view` used to render "1 room types come with a named
view" on the one-room hotels, and `book` invited a tap on "any room" when there
was only ever one.

**The card must quote the rate that qualified.** `roomMatchesFilter` only asks
whether *some* rate satisfies a rate-level requirement, so showing rate 0 under
"matches — no prepayment" would put a "Pay in advance" price and tag on the
answer to the opposite question. `rateMatchingFilter()` picks the qualifying
rate, for the rows as well as the card.

### Two chips are reachable but never offered
`CHIP_SUPPRESSED` holds `book` (the advance CTA already points there) and
`price`. "What is the total price?" reads like a system query rather than
something a guest would say, and its answer is a cost breakdown the room cards
already price per night. Both still answer when typed.

### Bare food words belong to on-site dining
"What kind of restaurants are available" used to answer with a **room list** —
`dining_onsite` deliberately carried no bare "restaurant"/"food"/"مطاعم",
because it sat above `dining_nearby` in PRIORITY and would have swallowed
"restaurants nearby" whole. So nothing matched, and `book` picked it up on
"available".

`dining_nearby` now sits **above** `dining_onsite`, claiming its own explicitly-
nearby phrases first, which frees the bare terms to mean on-site — the right
default on a hotel page. Both stay above `cat_service`, which is what keeps
"room service" out of the service-rating answer.

### Room requirements are slots, not just flags
A free-text query is scanned for room requirements independently of the intent
match. Each one is a **criterion**: either a bare id (`connecting`) or a slot
carrying a value (`{id: "view", value: "sea"}`, `{id: "sleeps", value: 4}`).
Seven exist — `view`, `bed`, `connecting`, `refundable`, `breakfast`,
`prepayment`, `sleeps` — and any number stack with AND.

"Rooms with a sea view" used to route to `rooms_view` and list all three
named-view rooms, only one of which was the one asked for. The value now
filters, and the answer names it back ("with a Sea view").

**The view enum is derived from the records** (`viewValueTokens()`), never
hardcoded — a hotel with a "Marina view" starts matching with no code change.
A view *name* is only looked for once the generic `view` criterion has fired,
so a stray "city" elsewhere in a sentence cannot invent a filter.

Routing order: more than one requirement, or one carrying a value, or one no
intent owns (`prepayment`) → the generated combined answer. A single plain
requirement that an intent does own still gets that intent's hand-written copy.

**Bed type is read off the hotel's own wording, and only where it exists.** The
`bed` field says *"1 extra-large double bed"* — it never says king or queen —
but the room names do, in both languages ("Zaabeel Room Double Queen" / "غرفة
زعبيل بسريرين كوين"). Calling an extra-large double a "king" would be us
deciding that, so only what the record spells out counts. A query with no bed
type in it ("what beds are there?") drops the criterion rather than matching
every room and padding the requirement list.

**Occupancy and bed type are only on file for the deep hotels.** Asking The Lana
for a room that sleeps 4 drops the criterion and says so — *"Room capacity isn't
on file here"* — rather than answering "no room type matches", which would read
as *this hotel has no such room*. `UNANSWERABLE_NOTE` holds one sentence per
requirement the record cannot speak to.

### Negation blocks, it never inverts
"Rooms without a view" matches the `view` keywords, and a flat matcher cannot
represent *not X* — so it answered with the three rooms that **do** have one.
`NEGATED_PHRASES` maps explicit negations to the requirement they invert; a
negated requirement is dropped from the slots **and** blocks the intent that
owns it, so the reply falls through to the full room list, where each card
states its own view and rates.

Blocking is per-requirement on purpose: "a non-refundable room with a sea view"
still answers the view part. `"no prepayment"` is deliberately *not* a negation —
it is a positive requirement (pay later), and `audit.js` gate 7 asserts that.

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
