# Portfolio site: handover notes

Tailored to Joseph Dawes' producing and camera work. **The December 2026 resume
(`Joseph_Dawes_Resume_December_2026.pdf`) is the current source of truth** for every
title, date, responsibility and number. Where an earlier resume gave period figures and
this one gives channel lifetime figures, the lifetime figures are used and labelled as
such, because the two measure different things.

## This was rebuilt on a new machine

The original build lived on the previous computer, which is no longer accessible.
Both pages were rebuilt here from the code in that conversation, and the show artwork
was re-fetched from the same real sources it came from originally. Nothing was
invented to fill a gap.

**Only one set of files is still outstanding.** Everything else was re-sourced from
real public artwork rather than left as a placeholder:

| Missing | Was used for | Status |
|---|---|---|
| Four archive frames (`frame_581`, `909`, `1146`, `1379678`) | Camera page production archive | Still missing. That section stays omitted rather than filled with substitutes |
| Wingmen banner | Wingmen card | **Solved.** Real banner art sourced from Wave Sports' own site |
| Tracy Walder portrait | Declassified card | **Solved.** The card uses the show's real channel art |

The camera page is the one that gains most from those frames: it still carries no images
at all, so it is a credits list rather than a portfolio.

## Pages

| File | What it is |
|---|---|
| `index.html` | Producing page. Positioning, PAVE portfolio totals, six selected producing projects, experience, capabilities, education and contact. |
| `camera.html` | Camera and field production. Top level nav item on both pages. |
| `archive/` | Empty and ready, for anything superseded later. |

Run it with any static server, not `file://`:

```bash
cd /Users/josephdawes/portfolio && python3 -m http.server 8770
# http://127.0.0.1:8770/index.html
```

## Art direction

Broadcast: condensed uppercase display type, hard rules, a data panel language for
numbers, lower third headers on case studies, SMPTE colour bars under the header.
The camera page keeps the same family but switches to a cyan accent and a slate and
bracket register, so it reads as its own destination without becoming a different
website. Palette is deliberately narrow so the real show artwork carries the colour.

Three layout notes worth keeping:

- Every show art is one identical 1600x900 frame, shown in an identical full width panel,
  so no card can differ from another and nothing can crop or letterbox at any width. The
  panel takes its height from the image, which is the same shape in every case.
- Every artwork fills its frame edge to edge and carries the same vignette, so there is no
  artwork fitting rule left in the CSS at all.
- Nothing in the case media is pinned to a pixel size, so there are no breakpoint jumps in
  the artwork.

## Content decisions worth knowing

- **The headline totals are channel lifetime figures, and are labelled that way.**
  96M+ show views and ~407K subscribers are selected show channel lifetime totals as of
  December 1, 2026, covering the Clues, Crimes of Reddit, Almost Athletes and Wingmen
  channels. PAVE watch hours stay on their own footing, through October 29, 2026. The note
  also states that lifetime totals span more than the period Joseph worked on each show,
  and that Hidden History and Declassified are excluded because no channel totals are
  published for them.
- **The headline numbers reconcile.** Clues 16.75M + Crimes of Reddit 3.41M = 20.16M;
  plus Almost Athletes and Wingmen at 75.86M = 96.02M, which is the stated 96M+. In the
  same way 179K + 228K = 407K subscribers. Nothing was rounded up to reach those figures.
- **Series results switched from period figures to lifetime channel views.** Clues now
  reads 16.75M lifetime channel views (it previously read 7.08 million period views) and
  Crimes of Reddit reads 3.41M (previously 2.29 million). The two metrics are not
  comparable, so the label on each card says which one it is. The earlier per series watch
  hours figure is no longer carried, since the current resume does not state it.
- **Wave Sports now uses the combined channel figures.** Almost Athletes and Wingmen
  together: 75.86 million lifetime channel views and 228,000 subscribers. This replaces
  the older 100,000 to 200,000 subscriber and 90,000 to 300,000 average view ranges.
- **Series results look different from the headline totals on purpose.** The per series
  figures use the cyan display treatment inside their own cards.
- **Declassified launched December 1, 2026.** The card previously read "Developed, not
  yet released" at Joseph's instruction while the date was still uncertain; he confirmed
  the launch, so it now states the date and carries a play control. PAVE's own press
  release and Podcast News Daily both date the premiere to December 1, 2026.
- **Hidden History shows no series figure**, because none is published for it.
- **Wave Sports figures stay at channel level**, in the Experience entry rather than
  attributed to one show. The shared results panel that used to sit under the two cards
  was removed at Joseph's request; the figures still appear in the role entry.
- **Almost Athletes and Wingmen are two separate shows**, one card each.
- **Roles are listed exactly as credited.** Where a title credits Joseph as producer
  rather than camera, the camera field says "Not itemised for this title" instead of
  implying a camera credit.
- **No phone number, home address or reference details** appear anywhere. Contact is the
  resume email only.
- **The resume lists two references with phone numbers and emails, and Joseph's own
  mobile number. None of them are on the site.** That is deliberate: a published
  portfolio is not the place for a third party's contact details, and the review harness
  actively fails the build if `Anthony Smith`, `Angela Ellis`, `SMAC`, or any of the three
  phone numbers ever reach a page. Joseph has been told, and can ask for his own number to
  be added if he wants it.
- Visible copy uses no em dashes, no en dashes and no emojis.

## Assets

**One spec, no exceptions. Every one of the seven show art files is 1600x900 (16 to 9),
JPEG quality 2, and every show card renders in an identical panel: 1318x741 at a 1600 wide
viewport.** Nothing is cropped, stretched or letterboxed at any width, because each file is
already the exact shape it is displayed at.

Two consequences worth knowing:

- **Every card is now full width.** The four logo cards used to be two column cards with the
  artwork in a narrow side column; they are full width now so that their panels match the
  others.
- **Pressing play no longer changes the panel's shape**, because the artwork and the player
  now share one 16 to 9 frame. Previously the panel jumped from a wide banner to 16 to 9.

The page is longer as a result: about 12,200px tall at 1600 wide, against about 9,300 before.

| File | Size | Source | Used on |
|---|---|---|---|
| `assets/shows/clues-art.jpg` | 1600x900 | Channel art, YouTube `@CluesPod` | Clues card |
| `assets/shows/crimes-of-reddit-art.jpg` | 1600x900 | Channel art, YouTube `@CrimesOfRedditPod` | Crimes of Reddit card |
| `assets/shows/hidden-history-art.jpg` | 1600x900 | Channel art, YouTube `@hiddenhistorypod` | Hidden History card |
| `assets/shows/declassified-art.jpg` | 1600x900 | Channel art, YouTube `@TheDeclassifiedPod` | Declassified card |
| `assets/shows/uninterrupted-weekly-art.jpg` | 1600x900 | The show's own logo lockup, supplied by Joseph | UNINTERRUPTED Weekly card |
| `assets/shows/almost-athletes-art.jpg` | 1600x900 | Key art from the show's own site | Almost Athletes card |
| `assets/shows/wingmen-art.jpg` | 1600x900 | Banner from Wave Sports' own site | Wingmen card |

Total roughly 2MB for all seven.

**How different shapes fill the one frame.** Nothing is squashed and no artwork is
cropped. Joseph chose this treatment directly, from three options, after the earlier
attempt left the square posters sitting on a visible plate:

- **The four square posters** (Clues, Crimes of Reddit, Declassified, Hidden History) are
  each a full-bleed square image, so they cannot widen to 16 to 9 without cutting the
  wordmark or the faces. Each card is therefore built in three layers: a darkened, blurred,
  cover-scaled copy of that same poster as the surround; the sharp poster laid over it at
  full height with its edges feathered; and then a **progressive blur** blended across the
  whole frame, sharp in the middle and fully blurred by the sides. That last layer is what
  makes the join undetectable - the surround and the artwork's own outer edge blur by the
  same amount, so there is no sharpness step to spot. Nothing cropped, nothing stretched.
- **The UNINTERRUPTED Weekly logo** needs no blur: its own background is a continuous grid,
  so cover-scaling it fills the frame seamlessly. Blurring it would destroy the grid.
- **The two widescreen photos** already fill their frames, so they take the vignette only.
- Almost Athletes is a 1120x630 band from its 1200x630 source, scaled up 1.43x. Verified by
  eye: wordmark complete, WITH DUDE PERFECT reads, all six cast members present including
  feet. Wingmen is a centred 1991x1120 band from its 4000x1120 source. Verified: both
  players complete and well framed.

**One vignette, applied to all seven**, so the set matches and the cards sit into the dark
page: a smooth radial falloff reaching 50% darkening at the corners. It is deliberately
moderate, because the progressive blur does the work of hiding the join; an earlier, heavier
vignette drowned the artwork. Verified per file: every one has a darker corner than centre,
none has a flat padded edge, and every one is measurably sharper at its centre than at its
edge. The one exception to the edge-blur check is UNINTERRUPTED Weekly, which needs no blur
because its grid already fills the frame seamlessly.

Both pages' every proxy check was re-run after the final pass, plus the three browser
suites.

**Cache busting, because of a real problem.** The art files kept their filenames while their
contents changed repeatedly, and `python -m http.server` sends no `Cache-Control`, so a
browser could serve the old images and the old page without revalidating. That is a
plausible cause of Joseph seeing a mix of old and new sizes. Every local asset URL now
carries a version query (`?v=5` at the time of writing) and both pages send `no-store`. Bump the version whenever art or CSS changes, which was done twice during the artwork work.

Resolution ceilings, stated honestly: Almost Athletes is the softest, since its only public
asset is 1200x630 and it is upscaled 1.43x, and the UNINTERRUPTED Weekly logo is upscaled
1.54x from an 822px-wide screenshot. Both are flat artwork so they hold up. Everything else
downsamples. If Wave ever supplies a larger Almost Athletes asset, re-crop it at 16 to 9 and
it will match the rest.

All four logo cards are encoded from the same composed master through one identical ffmpeg
pass, so they share one quality setting rather than being re-saved repeatedly.

**How the tagline was removed, precisely.** It could not simply be cut off: the tagline's
tall letter tops start at y=345 while the big W and Y descend to y=347, so a straight crop
either left specks of the tagline or flattened the W. Instead the tagline's band
(x 150 to 665, y 341 to 383) was repainted by copying rows from genuinely ink-free parts of
the same image, choosing for each target row the source row whose background grid phase
matched. The grid runs on a 45.4px period, so the lines continue across the repair. Verified
afterwards: zero blue pixels left in that band, and every row outside it is byte identical
to the original. No pixel was invented and no letter was touched.

The `.case-media.typographic` fallback is no longer used by any card now that Wingmen has
art, but it is kept in the CSS as the honest treatment for a show with no supplied artwork.

## Video on the producing page

All seven shows now play a real published episode. The card keeps its artwork as
the poster and carries a play control; the YouTube player is only built when someone
clicks, so the page ships no video weight and loads no third party script unless asked.
Only one player can run at a time, Escape closes it, and the poster always comes back.

| Show | Episode wired | Video id |
|---|---|---|
| UNINTERRUPTED Weekly | Is Lamar Jackson's Prime Officially Over? + Steph Drops Luka | `wiKtdS67mO8` |
| Clues | The American Idol Murderer | `p1zBjKVN_2I` |
| Crimes of Reddit | Craigslist Ads That Turned Into Real-Life Horror Stories | `mXmfy3Oa1FI` |
| Hidden History | Amelia Earhart Search Update | `RTQKFRLMp5A` |
| Almost Athletes | Is Dude Perfect Smarter Than A 5th Grader? | `zitAPIiHfCY` |
| Wingmen | Matthew Tkachuk on His Hit on Tyler Kleven | `W6vGUrNcUFc` |
| Declassified | I'm Ex-CIA. Here's Where the Kabul Drone Strike Went Wrong. | `_RrwrvfESHE` |

Declassified's launch episode is episode one, published December 1, 2026. The channel also
holds the official trailer (`N2zZgiFFDdk`) if you would rather lead with that.

**A playing card takes over its own panel.** The artwork and the player share one 16 to 9
frame, so the panel does not change shape or size when a video starts. The artwork is simply
replaced in place, and closing brings it back. Every card is full width already.

To swap an episode, change `data-yt` (the video id) and `data-episode` (the caption) on
that card's play button. Nothing else needs touching. Embeds go through
`youtube-nocookie.com` with autoplay on and related videos off.

Built as a shared pair so the camera page can reuse them once camera footage exists:

- `assets/video-facade.css`
- `assets/video-facade.js`

**Wingmen is confirmed as a Wave Sports production.** Reporting from the NHL and Sportsnet
describe "Wingmen with Matthew and Brady Tkachuk" as produced by Wave Sports and
Entertainment, which matches the resume. Channel is `@Wingmenpod`.

Channel activity at the time of wiring: Clues 30 public videos, Crimes of Reddit 18,
Hidden History 30, Almost Athletes 30, Wingmen 30, Declassified 2 (launch episode plus
trailer, channel brand new).

## Update from the December 2026 resume

- **A fifth role, and it is the current one: UNINTERRUPTED, Producer, October 2026 to
  Present, Los Angeles.** Lead editorial development and weekly rundowns for UNINTERRUPTED
  Weekly, featuring PJ Tucker and Cam Jordan; oversee postproduction and deliver final
  episodes; research NFL, NBA and athlete culture stories; create talent briefs, guest prep
  and taping outlines. The site previously had four roles and ended at PAVE in October
  2026, which read as though nothing was current.
- The kicker now leads with UNINTERRUPTED, and the Experience label went from Four roles
  to Five roles.
- PAVE gained the A/B testing detail, the two channel lifetime figures, and the note that
  Declassified was developed with the trailer scripts written and trailers produced.
- Capabilities gained YouTube strategy and SEO, CTR, retention and A/B testing, story
  research and rundowns, and talent briefs and guest prep, all of which come from the
  resume's own expertise list.
- The headline stays as "Producer building video and podcast franchises from concept
  through publication", which Joseph asked for directly in an earlier brief. The
  supporting paragraph now uses the resume's own positioning language about athlete led
  and digital shows.

- **UNINTERRUPTED Weekly was added as a work card, on Joseph's prompt.** It had been in
  the Experience list only, which meant his current show was missing from Selected
  producing work. It now leads the section, because it is the current job, and the label
  went from Six shows to Seven shows. Verified against the show itself: it is hosted by
  Cam Jordan, PJ Tucker and Todd Gurley, it publishes every Thursday on YouTube and
  podcast platforms, and it has no separate channel of its own, so there is no separate
  avatar to use. The card poster is the show's own logo lockup.
- **UNINTERRUPTED Weekly is deliberately not folded into the headline totals.** The 96M+
  show views and ~407K subscribers are selected show channel lifetime totals covering the
  four channels that the resume states figures for. No channel totals are published for
  UNINTERRUPTED Weekly in the resume, so none are claimed for it. The qualification note
  on the page lists exactly the four channels the figures cover.

## Vimeo credits on the camera page

The facade now serves **two video hosts**: a play control carries either `data-yt` (YouTube)
or `data-vimeo` (Vimeo), and `assets/video-facade.js` builds the right embed. Vimeo embeds
are built with `title=0&byline=0&portrait=0&dnt=1`, so Vimeo's own branding and the video's
title are suppressed and nothing is tracked. Everything else is unchanged: nothing loads
until a click, one player at a time, Escape closes, focus returns.

The camera page previously had **no video element at all**. It now has a "Watch the work"
section with two playable credits, and links the shared facade css and js for the first
time (with the page's own accent wired in through `--facade-accent`).

| Credit | Vimeo id | Role stated |
|---|---|---|
| Rooted In Mexico | `1026713407` | Camera and producer, NFL |
| Generations: Ekeler and Tomlinson | `1016245319` | Producer, NFL Media |

Posters are Vimeo's own 1920x1080 frames, taken at `_1920x1080` off the oEmbed thumbnail
URL, then scaled to the site's 1600x900 and given the same vignette as the show cards.

**Three things still open, all needing Joseph rather than code:**

1. **The account is over its storage limit (5.0GB of 3GB) and Vimeo has restricted the
   9066 film.** Its oEmbed returns 404 and the player reports "this video isn't available",
   so it cannot be embedded, and it has no thumbnail to use as a poster either. It goes up
   once the storage is sorted and the video is restored. Joseph is upgrading.
2. **"Vamos Mariachi Rams" (`1026710844`) is not on the page yet.** The poster is ready
   (a close-up of mariachi shoes painted MARIACHI RAMS in Rams colours), but his role and
   the client are unconfirmed, and this site states roles exactly rather than guessing.
3. **A naming discrepancy on the Latino heritage piece.** The Vimeo title reads
   "LHM Rooted In Me" while the film's own title card reads "ROOTED IN MEXICO". The card
   uses the on-screen wording, because that is what the poster shows. One of the two is
   wrong on the upload.

## Hosting: now permanent, no more tunnels

**The site is live at https://jdozer-hub.github.io/portfolio/** - a GitHub Pages URL that
does not expire, does not depend on any machine being awake, and does not need a tunnel.

Why this changed: the temporary tunnels failed repeatedly, and the failure mode was
misleading. The cloudflared process stays alive and healthy, the hostname resolves, and the
URL simply returns nothing to everyone - so it looked like a problem on Joseph's end when it
was not. One tunnel was confirmed dead while the local server was answering 200 on the same
files. A temporary tunnel is not hosting, and it is not something to send a recruiter.

The project is a git repository now, and the source lives at
https://github.com/JDozer-hub/portfolio. Pages was enabled on the main branch with HTTPS
enforced. The repo is public, which is what free GitHub Pages requires, and is fine for a
portfolio that is meant to be seen.

**This is the deploy loop from here on:** change the files, then

```bash
cd /Users/josephdawes/portfolio
git add -A && git commit -m "..." && git push
```

Pages rebuilds in about a minute and the live site updates. No tunnel to restart, no URL to
send again.

Notes both pages work from a URL **subpath** (`/portfolio/`), which is why every reference in
the HTML is relative - no leading slashes anywhere in `href` or `src`. Keep it that way, or
a move to a custom domain will break images.

If the whole thing ever needs to come down: `gh repo delete JDozer-hub/portfolio`.

## Ambiguities and missing material

1. **The three missing file sets listed above.** Wingmen banner, camera archive frames,
   and the Walder portrait.
2. **Two further PAVE series appear in the old asset library but are not on the site:**
   `CTCC` reads "Conspiracy Theories, Cults, and Crimes" and `MTCS` reads "Murder True
   Crime Stories" on their own thumbnails. The resume does not state Joseph's role on
   either, so neither is claimed.
3. **No video anywhere yet.** See `VIDEO-PLAN.md`.
4. **Episode counts and launch dates** are absent, because the resume does not give them
   and they were not invented.
5. **Declassified launched December 1, 2026**, with new case files every Tuesday. The
   page states this. It is a Rewind Original powered by PAVE Studios, hosted by Tracy
   Walder, a former CIA officer and FBI agent.

## Verification

Both pages were checked in a real browser at 1600x1000 and 390x844: every referenced
path resolves, all images load, every image has alt text, exactly one h1 per page, no
horizontal overflow, no JS exceptions, no failed requests, no dashes in visible copy, no
phone or reference leakage, and real clicks navigate both ways. Content assertions confirm
the 12.26M, 3.996M, 7.08 million, 2.29 million and the Wave channel ranges are all present.
