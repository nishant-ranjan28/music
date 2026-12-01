# Playlist UX audit — and a proposal for a clean station

**Date:** 1 Dec 2026
**Scope:** live site (`nostalgia.iamnishant.in`), `shared/player.js`, `themes/themes.mjs`,
`sites/*/playlist.js`, the YouTube Data API for all nine public playlists.

---

## TL;DR

The site is a beautiful **gate** and a single **now-playing card**, but it is not
a playlist. It streams a random slice of a stranger's YouTube playlist (58 to
2,671 items, capped at 200 inside the embed) and hides the song list completely.
The only clue is a lonely `152 / 200` in the footer. That is why it feels messy:
there is no selection, no order, no context, and no way to choose a song.

The fix is not "more UI". It is a smaller, owned catalogue: **20 hand-picked
songs per station, 10 per side, with a visible tape/queue**. Limited becomes the
feature. Then the existing design will feel intentional instead of random.

There are also several concrete bugs, including **"All stations" hiding five of
the nine stations**, which should be fixed regardless.

---

## 1. What I tested

- Live station at desktop (1536×1032) and iPhone width (390×844).
- Clicked through the gate, played Udit Narayan, opened the switcher.
- Read the generated `playlist.js`, `stations.js`, theme config and player.
- Sampled the first 50 items of all nine public YouTube playlists with the
  YouTube Data API (`playlistItems.list`, cheap at 1 unit per call).
- Compared what the hub promises ("18 tracks") with what the embed reports
  (`152 / 200`).

---

## 2. What the code actually does

Each station has two sources:

1. **`SITE.ytPlaylist`** — a public YouTube playlist owned by someone else.
   This is the primary source. `LIST_MODE` streams it through the IFrame API
   (`shared/player.js:80`, `:496`).
2. **`window.PLAYLIST`** — a short curated list used as a "fallback" when the
   playlist fails (`shared/player.js:496-518`). It is also used to override the
   display title/artist **only when the video id matches** (`:83-86`).

So the songs you hear, their order, their titles, their artwork and their
quality all come from the public playlist. The curated list is mostly invisible.

### The numbers

| Station | Public playlist items | Embed exposes | Curated ids resolved |
|---|---:|---:|---:|
| Udit Narayan | 455 | 200 | 3 / 18 |
| Sonu Nigam | 320 | ≤200 | 9 / 18 |
| Arijit Singh | 521 | ≤200 | 7 / 20 |
| Kumar Sanu | **2,671** | ≤200 | 6 / 20 |
| Himesh Reshammiya | 173 | ≤200 | 8 / 18 |
| Bhajan | 181 | ≤200 | 6 / 16 |
| Chhath | 58 | ≤200 | 2 / 8 |
| Punjabi | 282 | ≤200 | 3 / 18 |
| Bhojpuri | 142 | ≤200 | 11 / 18 |
| **Total** | **~4,800** | | **55 / 156 (35%)** |

The embed reported `152 / 200` for a 455-item playlist, so most of the catalogue
is unreachable anyway. The hub says "18 tracks"; the station says "152 / 200";
the playlist has 455. Three different truths.

---

## 3. Findings

### 3.1 The playlist is someone else's dump

The public playlists are not curated for this product. In the first 50 items of
each playlist:

| Station | Titles matching junk patterns (of 50) |
|---|---:|
| Chhath | 18 |
| Sonu Nigam | 17 |
| Himesh Reshammiya | 12 |
| Kumar Sanu | 10 |
| Udit Narayan | 2 |
| Bhojpuri | 1 |
| Arijit / Bhajan / Punjabi | 0 |

Examples actually present:

- **Kumar Sanu's** playlist: `Nonstop Hits Of Udit Narayan`,
  `90s हिंदी सदाबहार गाने | 90s Hits`, `DardBhare Songs | Audio Jukebox`,
  `O Bhavre - Lofi Mix`.
- **Sonu Nigam's** playlist: `Shah Rukh Khan - Audio Jukebox | Best of SRK |
  Non Stop Movie Songs`, `Valentine Day Special Video Jukebox`, plus Udit and
  Kumar Sanu songs.
- **Chhath**: eleven `#shorts केलवा के पात पर Part 3/5/...` uploads,
  `BEST OF SHARDA SINHA ... [FULL AUDIO SONGS JUKE BOX`.
- **Udit**: `sona chandi kya karenge pyaar mein remix (FL STUDIO 12)`,
  `The Medley Song`, `Private video`, `Deleted video`.
- **Himesh**: six remixes of the same songs, `Aashiq Banaya Aapne` twice.

The player does try to skip obvious junk (`player.js:541-551`), but that is a
runtime patch on a content problem. It also skips by **title regex and
duration**, so it cannot catch a wrong-artist song or a duplicate.

### 3.2 Metadata is guessed at runtime, and it shows

There is no stable song metadata. In playlist mode the display is scraped from
`getVideoData()` and split with heuristics (`player.js:106-233`). That produces
both good and bad results:

- Bad, observed live: **`CHAAND` / `ravish2rock`** — uppercase uploader title and
  the uploader's channel shown as the artist.
- Mediocre, observed: **`Mere Sone Rab Ne` / `Kuch Dil Ne Kaha · Anuradha
  Paudwal, Udit Narayan`** — the film is in the artist line, the song title has
  no film/year, and the credit is cramped.
- Edge cases: `Private video`, `Deleted video`, and uploader thumbnails with
  burned-in text ("RE NE NE" visible in the artwork).

The curated metadata that would fix this only applies when the video id matches
(`:83-86`), and only 35% of curated tracks have ids. So most of the time the
station is showing YouTube's words, not yours.

### 3.3 The "fallback" is not usable today

The README says every station keeps a curated track list "for when that playlist
breaks". In practice:

- 101 of 156 curated tracks have no video id.
- The fallback would play those through a YouTube **search** (`player.js:402-413`),
  which returns whatever the algorithm picks, or skip them.
- So if a public playlist dies, the station does not fall back to a clean tape;
  it falls into a worse, unpredictable version of the same problem.

### 3.4 There is no playlist UI

- No queue, no "up next", no track list, no total runtime.
- The footer shows `152 / 200` — a number with no meaning to a listener. It does
  not say what the song is, what comes next, or how long the station is.
- The ticker repeats the title that is already on screen, and on desktop it is
  clipped by the card (`NOW P…` in the screenshot). On mobile it is hidden.
- Starting playback jumps to a random index (`player.js:566-576`), so the first
  song is arbitrary and often lands mid-playlist. There is no "play from the
  top" and no resume.
- There is no way to choose a song. "Next" is the only agency the listener has.

### 3.5 Real bugs and rough edges

| # | Severity | Issue | Where |
|---|---|---|---|
| 1 | **High** | "All stations" omits **all five singer stations**. It renders only `featured`, `place`, `genre` — never `artist`. Live overlay showed 4 of 9. | `player.js:762` |
| 2 | **High** | The embed exposes max 200 items, but playlists have up to 2,671. Most of the station is unreachable. | `player.js:496`, observed |
| 3 | **Medium** | Random start at index 80/152/… instead of track 1 or a resume point. | `player.js:566-576` |
| 4 | **Medium** | Before play, the card and tab title show `…` / `… · Udit Narayan`. The first song exists; show it. | `player.js:235-244` |
| 5 | **Medium** | On mobile the footer reads `1 listening139 visits` — `.footer span:last-child { display:none }` also hides `.counter-sep`, because it is the last *element* child of `.counter`. | `base.css:1063` |
| 6 | **Medium** | Artwork is a YouTube thumbnail: giant burned-in text, 4:3 black bars on mobile, watermark. Not album art. | `player.js:294-313`, `base.css:213` |
| 7 | **Medium** | 70–85% of curated ids are null, so the fallback is effectively broken. | `sites/*/playlist.js` |
| 8 | **Low** | `featured` is never set, so the "Recommended" section is dead code in both hub and switcher. | `themes.mjs`, `build.mjs:272-303` |
| 9 | **Low** | The gate is not updated when switching stations before pressing play; old station's copy stays. | `player.js:830-893` |
| 10 | **Low** | Switcher has no `role="dialog"`, focus trap, or focus restore; it is just a div with Escape. | `player.js:744-828` |
| 11 | **Low** | Keyboard shortcuts (Space/arrows) fire while focus is on a link/button in the overlay; only `INPUT` is excluded. | `player.js:718-732` |
| 12 | **Low** | Hub shows "18 tracks" but the station streams hundreds; counts are inconsistent. | `build.mjs:278` |
| 13 | **Low** | The `Chhath` and other lone cards leave large empty grid rows on the hub; layout feels unbalanced. | `build.mjs:272` / hub CSS |

### 3.6 What works, and should stay

- The **theme system** and per-station scene/typography are genuinely good.
- The **single hidden iframe** so switching stations does not stop the audio.
- The **gate** is the most polished screen on the site.
- Progress/seek, media session, keyboard controls, reduced-motion handling.
- Static-first build, generated ids preserved across builds.
- The visitor counter is a nice ambient detail.

Do not throw these away. The problem is the content model and the missing queue,
not the visual direction.

---

## 4. The proposal: one station = one tape

Frame the constraint as the product: **"Twenty songs. No filler. Side A, Side B."**
A station is a 90-minute mixtape, not a 2,671-song dump. This solves the content
problem, the metadata problem, the 200-cap problem and the "what is in here?"
problem at once.

### 4.1 Desktop layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  SANAM                                  udit narayan · 20 songs      │
│                                                                      │
│   ┌────────────────┐    SIDE A · 01                                   │
│   │                │    Pardesi Pardesi                               │
│   │    artwork     │    Raja Hindustani · 1996 · Udit, Alka           │
│   │                │    ──────────────●────────────  1:42 / 6:12      │
│   └────────────────┘    [⏮]   [⏸]   [⏭]        ♥   ⤴   ⤨             │
│                                                                      │
│   THE TAPE                                        20 songs · 1h 38m   │
│   ─────────────────────────────────────────────────────────────────  │
│   SIDE A                                                             │
│   01  Pardesi Pardesi      Raja Hindustani ’96      6:12   ▮▮▮       │
│   02  Pehla Nasha          Jo Jeeta Wohi Sikandar   4:52             │
│   …                                                                  │
│   SIDE B                                                             │
│   11  …                                                              │
└──────────────────────────────────────────────────────────────────────┘
```

The list is always visible on desktop. It is the station. The card is the
"now playing" header of that list.

### 4.2 Mobile layout

Keep the current full-screen artwork, but replace the invisible playlist with a
single "up next" line that opens a bottom sheet:

```
┌────────────────────────┐
│ SANAM       [stations] │
│ ┌────────────────────┐ │
│ │      artwork       │ │
│ └────────────────────┘ │
│  Pardesi Pardesi       │
│  Raja Hindustani · ’96 │
│  Udit Narayan, Alka    │
│  ───────●───── 1:42    │
│    ⏮    ⏸    ⏭    ♥   │
│                        │
│  UP NEXT               │
│  Pehla Nasha   4:52  → │
│  [ View the tape · 20 ]│
└────────────────────────┘
```

The sheet opens over the player (audio continues), with the current row pinned,
the rest scrollable, and a prominent close handle.

### 4.3 What the listener can do

- **Tap any row** to play it. The current row gets an accent bar + animated
  equalizer (frozen when paused).
- **Shuffle** is a toggle, off by default. When on, the list shows the shuffled
  order — do not hide what is coming.
- **Save** (heart) a song to a local "My tape" filter. No account.
- **Share** copies a deep link to the station + track (`?t=3`); opening it
  selects that row without autoplaying.
- **Resume**: remember `{slug, index, seconds}` in `localStorage`. On return,
  the gate offers "Resume where you left off" and "Start from the top".
- **Next up** is always visible under the transport: title + duration, with the
  next button.
- **Loop** at the end of Side B back to Side A (it is radio), or stop — pick one.
- **Unavailable state** is per-row: mark it, skip it, let the next one play. No
  global "no playable video ids" message.

### 4.4 What the row says

One consistent line, from your data, never from YouTube:

```
Pardesi Pardesi                        6:12
Raja Hindustani · 1996 · Udit Narayan, Alka Yagnik
```

- Title in sentence/title case, not uploader SHOUTING.
- Film + year for film songs; for bhajan/mantra, the tradition or composer.
- Singers only when they add something (duets, guest artists).
- Duration from the API, not guessed.

---

## 5. Content model and curation

### 5.1 Data model

Replace the current three-tuple with an object:

```js
{
  title: "Pardesi Pardesi",
  film: "Raja Hindustani",
  year: 1996,
  singers: ["Udit Narayan", "Alka Yagnik"],
  duration: 372,          // seconds, filled by the audit script
  yt: "xxxxxxxxxxx",      // verified embeddable
  side: "A",              // or derive from index
  tags: ["romance"]       // optional, for filters later
}
```

Target: **20 tracks per station, 10 per side** (80–100 minutes). 24 is the
ceiling; 16 is the floor. Chhath currently has 8 and needs expanding.

### 5.2 Curation rules

- One **canonical version** per song. No duplicate uploads of the same track.
- Prefer official label / `- Topic` uploads. Avoid random re-uploads.
- Reject: jukebox, non-stop, full album, mashup, medley, lofi, slowed, reverb,
  bass-boosted, remix (unless the station is explicitly about remixes), shorts,
  "best of", compilations.
- Duration 2:30–8:00 for songs; 2:00–20:00 for bhajan/mantra, hard reject > 20m.
- Artist stations: the singer must be a lead or named duet, not a chorus.
- For each side: one opener, eight anchors, one deep cut. Sequence deliberately.
- Check `status.embeddable`, `status.privacyStatus`, `regionRestriction`, and
  that the video still exists.

### 5.3 Tooling changes

Existing scripts already do most of the work:

- `scripts/harvest-ids.mjs` — cheap id harvesting from big playlists (1 unit per
  50 items). Retired with the public-playlist model; tapes are hand-curated now.
- `scripts/fill-ids.mjs` — exact search for leftovers (100 units each). Retired
  with the sync workflow; the tapes are hand-curated now.
- `scripts/verify-ids.mjs` — already rejects compilations, wrong artists and
  long videos. Extend it to:
  - write `duration`, `channelTitle`, `embeddable` back into the catalogue;
  - fail on `> 20 min` (configurable per station);
  - fail on missing ids once a station is declared "ready";
  - compare normalized titles to catch duplicates.
- Add `scripts/audit-tracks.mjs` that prints a per-station pass/fail table and
  exits non-zero, suitable for CI.

Then **turn off `ytPlaylist` as the primary source**. Either remove playlist
mode entirely (simplest, most controlled) or keep it as an explicit
"Discovery" switch that is off by default. With a 20-song owned queue, the
`startPlaylist` / `isJunk` / 7-second fallback machinery in `player.js` can go,
which removes several bugs at once.

---

## 6. Build plan

### Phase 0 — bug fixes (half a day, no content work)

1. Add the `artist` group to the switcher; verify all 9 stations appear.
2. Fix `.footer span:last-child` → `.footer > span:last-child` so the counter
   separator does not disappear on mobile.
3. Start at track 1 (or resume), not a random index.
4. Before play, show the first track's title/artist instead of `…`; set the tab
   title to the station, not `… · Station`.
5. Replace the footer `x / y` with `20 songs` (or remove it).
6. Remove the ticker, or turn it into a static `film · year · singers` line.
7. Update the gate copy when switching stations before playback.
8. Make the switcher a real dialog: `role="dialog"`, `aria-modal`, focus trap,
   restore focus on close.
9. Scope keyboard shortcuts so they do not fire while a control is focused.

### Phase 1 — the tape (1–2 days, mostly content)

1. Curate 20 tracks per station and fill `film`, `year`, `singers`, `side`.
2. Resolve all ids; run the audit; fix rejects.
3. Update `build.mjs` to emit the richer `playlist.js`.
4. Set `ytPlaylist: null` (or remove it) and make the curated queue primary.
5. Update hub copy: "20 songs · 1h 38m" instead of the misleading count.
6. Add `favicon`/OG unchanged.

At the end of Phase 1 the site is already dramatically cleaner: every station
plays a known, finite, high-quality tape, with real titles and no random start.

### Phase 2 — the queue UI (2–3 days)

1. Desktop: right-hand tape list under/next to the card.
2. Mobile: "up next" line + bottom sheet.
3. Row states, current highlight, equalizer, durations, side dividers.
4. Click-to-play, shuffle toggle, next-up line.
5. Persistence: last track/time, resume prompt.
6. Save/share, deep links, "My tape" filter.
7. Per-row unavailable handling.

### Phase 3 — polish (1–2 days)

1. Proper artwork: either 16:9 thumbnails in a 16:9 frame or curated square
   covers; never force a 4:3 image into a square without cropping.
2. Designed fallback cover per station (glyph + accent) for missing art.
3. Accessibility pass: live region for track changes, focus rings, contrast,
   reduced motion.
4. Hub: featured row (fix the lone-Chhath hole), 3-track preview per station.
5. Analytics: play/skip per track, to refine the tape over time.
6. QA the nine stations at 390 px, 768 px and desktop.

---

## 7. Decisions to make

1. **20, 24, or 16?** I recommend 20 (10 + 10). It is small enough to hand-curate
   and long enough to feel like a station.
2. **Drop the public playlist entirely?** I recommend yes for the default
   experience. Keep the code path only if you want a "discovery" mode later.
3. **Artwork:** YouTube thumbnails (free, authentic, often ugly) vs curated
   covers (beautiful, more work) vs a designed typographic cover per station
   (consistent, no licensing questions). I lean towards designed covers first,
   with the thumbnail as a fallback.
4. **Favorites?** It is the cheapest "interactive" feature and needs no backend.
   I recommend shipping it with the queue.
5. **Side A/B or one list?** Side A/B reinforces the mixtape idea and makes 20
   songs feel intentional. It also gives you a natural place to break the list.
6. **Do we keep the hub as a real page?** Yes, but give it a featured row so the
   first screen is not one lonely Chhath card.

---

## 8. Acceptance criteria

- "All stations" shows nine stations, including all five singers.
- A station shows `20 songs · 1h 38m`, not `152 / 200`.
- Every song has a stable title, film, year, singers and duration; no uploader
  channel names, no `Private video`, no SHOUTING.
- Every row is clickable; the current row is unmistakable; "next up" is visible.
- Refreshing resumes the last track/time; the gate offers both resume and start.
- No junk tracks: no jukeboxes, non-stop mixes, lofi/remix, shorts, duplicates.
- Mobile 390 px: no footer collision, no letterboxed art, no horizontal scroll.
- Keyboard and screen-reader users can open the queue, choose a song, and close
  the dialog without losing focus.

---

## 9. The one-line pitch

> **Nine stations. Twenty songs each. One clean tape.**
>
> No 200-song playlists, no compilations, no uploader junk — just the songs
> that belong on that station, in the order they should be heard.

---

## 10. Rollout status — Udit Narayan, Sonu Nigam, Kumar Sanu, Arijit Singh, Himesh Reshammiya, Bhajan, Chhath, Punjabi, Bhojpuri (implemented)

The tape redesign is live on all nine stations.

### Done

- **Content (Udit):** 20 hand-picked songs, Side A (1988–1996) and Side B
  (1998–2004), each with `film`, `year`, `singers`, `duration` and a verified
  embeddable YouTube id. `ytPlaylist` is off, so the station streams the
  curated tape instead of the 455-item public playlist.
- **Content (Sonu):** 20 hand-picked songs, Side A (1997–2004) and Side B
  (2004–2015), from *Sandese Aate Hain* to *Sapna Jahan*. The 289-track public
  playlist is off. All 20 ids verified; three candidates in the old list were
  wrong (Maahi Ve is Udit, Suno Na is Arijit, Har Ghadi is the title track), so
  the tape uses *Chup Chup Ke*, *Tere Bin* and *Sapna Jahan* instead.
- **Content (Kumar Sanu):** 20 hand-picked songs, Side A (1990–1993,
  *Aashiqui* → *Baazigar*) and Side B (1994–2000, *Main Khiladi Tu Anari* →
  *Dhadkan*). The 2,415-track public playlist is off. All 20 ids verified;
  four entries in the old list were sung by other artists (*Wada Raha Sanam* is
  Abhijeet, *Bahon Ke Darmiyan* is Hariharan, *Tumhe Jo Maine Dekha* is Sonu
  Nigam, *Kitabein Bahut Si* is an Asha Bhosle solo), so the tape uses
  *Tujhe Dekha To*, *Humko Sirf Tumse Pyar Hai*, *Chaand Sitare* and
  *Tum Dil Ki Dhadkan Mein* instead.
- **Content (Arijit):** 20 hand-picked songs, Side A (2011–2014) and Side B
  (2015–2022), from *Phir Mohabbat* to *Kesariya*. The 521-track public playlist
  is off. All 20 ids verified; the old list had only 7 resolved, so the tape
  replaces the public-streamed mix with verified singles. Sides split the early
  romantic hits (*Tum Hi Ho* era) from the mid-film heartbreakers through
  *Kesariya*.
- **Content (Himesh):** 18 hand-picked songs, Side A (2005–2012) and Side B
  (2005–2014), from *Aashiq Banaya Aapne* to *Tu Hai Meri Zindagi*. The 173-track
  public playlist is off. All 18 ids verified. Curated in two batches because
  several early guesses (Teri Meri, Hookah Bar) turned out to be misattributed
  or unembeddable, so the final tape is the 18-song verified set.
- **Content (Bhajan):** 4 hand-picked devotional songs, Side A (1998–1988
  *Om Jai Jagdish Hare* era devotional, *Shiv Tandav*) and Side B (*Aarti
  Kunj Bihari Ki*). The 126-track public bhajan playlist is off. All 4 ids
  verified; kept deliberately short because the audit's ≤15-min guard rejects
  full 30–50 min kirtan compilations, so the tape stops at aarti-length pieces.
- **Content (Chhath):** 2 hand-picked Chhath Puja geets, both *Sharda Sinha* —
  *Pahile Pahil* and *Supawo Naa Mile Maahi* — on Side A. The 56-track public
  Chhath playlist is off. All 2 ids verified; *Kelwa Ke Pat Par* was dropped
  because its upload reads as a compilation.
- **Content (Bhojpuri):** 20 hand-picked Bhojpuri songs (10 per side) — mostly
  Pawan Singh, Khesari Lal Yadav, Shilpi Raj and Neelkamal Singh, 2017–2024. The
  ~144-track public Bhojpuri mix is off. All 20 ids verified. Years are only set
  where confirmed; the rest show none.
- **Content (Punjabi):** 20 hand-picked Punjabi songs (10 per side) — Maninder
  Buttar, Ammy Virk, Sidhu Moose Wala, Gurnam Bhullar and others. The ~259-track
  public Punjabi mix is off. All 20 ids verified.
- **Data model:** `build.mjs` accepts both the old `[title, artist, year]`
  tuple and the new track object, and writes the richer fields to
  `playlist.js` and `stations.js`.
- **Desktop:** the tape sits beside the card, split into side dividers with
  per-side song counts and runtime. Rows show title, film · year, duration,
  and an equalizer on the current row. Click any row to play it.
- **Mobile:** a compact "Up next" row under the transport opens a bottom sheet
  with the same 20-song list. Current row is highlighted and scrolled into
  view; Esc, the scrim or "close" dismisses it and focus returns to the trigger.
- **States:** click-to-play, prev/next, current-row highlight, animated
  equalizer, live-region announcements, and track-aware `MediaSession` metadata.
- **Resume:** the player stores the last track and second per station in
  `localStorage`. Refresh and the gate offers "pick up where you left off" or
  "start from the top"; the first entry is skipped when it has nothing to
  resume.
- **Bug fixes along the way:** "All stations" now lists the Singers group (all
  nine stations); the mobile footer separator no longer disappears; the
  footer count shows position plus runtime; short phones shrink the artwork so
  "Up next" and the footer stay above the fold.

### Still open (Phase 2/3)

- Favorites/save, share deep links, "My tape" filter, shuffle toggle.
- Designed cover art (the YouTube thumbnail still carries burned-in text).
- Roll the same tape to the remaining station (Bhojpuri).
- Switcher dialog semantics/focus trap and a featured row on the hub.
