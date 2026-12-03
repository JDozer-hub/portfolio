# Video plan

The wiring is built and in use: seven shows already play real episodes on the producing
page, through a shared facade system (`assets/video-facade.css` and `.js`) that loads no
player until someone clicks and runs one video at a time. What is still empty is the
**camera page**, which has no video element at all.

So everything below is now split cleanly into two halves: what is already done, and the
short list of things only Joseph can do because they happen outside the site.

## First, the important bit

**The site does not need your video, and it does not need to move with it.**

The site is two HTML files plus about 200 KB of images. Copy the portfolio folder to any
computer and every page works. The video never goes in this folder. It goes to a video
host, and the pages point at it by URL.

That is also why your large masters are not a problem to be solved. They stay on a drive.
Only small web versions, or nothing at all, ever leave your machine.

## Where video actually belongs on the site

Ranked by how much it is worth to a recruiter.

| Slot | Page | Worth | What it needs |
|---|---|---|---|
| **Camera showreel** | camera | Highest. That page is currently a credits list with no footage, which is its one real weakness | 60 to 90 seconds, 16:9, one file |
| **Show episode clips** | producing | High. Proof that the shows exist and are watched | One embed per show, already public |
| **9066 clip** | camera | High, if you are cleared to show it | See the rights note below |
| **Project clips** | camera | Medium. A piece of camera work per credit | 20 to 40 seconds each |

**Status.** The producing page: done, seven of seven shows play a real episode. The camera
page: nothing yet, and it is the page that gains the most from footage, because it is a
credits list with no evidence of the work on it.

## How to get the next videos up

A video appears on the site for one reason only: it has a URL. Nothing on a drive can be
displayed, no matter how good it is. So the order is always upload, then link, then wire.

1. **Upload the file somewhere that gives it a URL.** For the reel and for anything
   rights-sensitive, use Vimeo (paid) and set it unlisted or password protected. For
   anything you are allowed to make public and do not mind YouTube's branding on, upload
   unlisted to YouTube. Cloudflare Stream or Bunny if you want no branding and cheap
   adaptive streaming.
2. **Send the link.** A Vimeo or YouTube URL, or just the video id. That is the only thing
   the site needs.
3. **The wiring is one pass.** The facade system already exists and already works on seven
   cards, so each new video is a slot plus a poster plus a play control. Nothing is
   rebuilt, and the behaviour is the same as the show cards: click to play, one at a time,
   Escape closes, nothing downloads until a click.

Poster frames should be a real frame from the clip, not a thumbnail with arrows and faces
on it. Those come from the masters with one ffmpeg command each, which means the drive has
to be connected.

## What to export

**A web version of anything you want to stream or upload.** 1080p, faststart so it starts
playing before it finishes downloading:

```bash
ffmpeg -i INPUT.mp4 -vf "scale=1920:-2" -c:v libx264 -preset slow -crf 20 \
  -profile:v high -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart OUTPUT-web.mp4
```

**A showreel.** Take the best 90 seconds, then encode tight:

```bash
ffmpeg -ss 00:12:30 -i INPUT.mp4 -t 12 -c copy cut01.mp4     # rough cuts
# then join them and encode the finished reel
```

A 90 second 1080p reel lands around 90 to 150 MB. That is the right weight for a
portfolio. Anything you would describe as "a big file" is wrong here.

**Thumbnails.** Grab a frame at the moment you want people to see:

```bash
ffmpeg -ss 00:01:20 -i OUTPUT-web.mp4 -frames:v 1 -q:v 4 poster.jpg
```

## Naming

Keep it boring so the wiring is predictable when there are twenty files:

```
assets/video/reel-2026.mp4            camera page hero
assets/video/9066.mp4                 if cleared
assets/video/nfl-generations.mp4
assets/video/poster/<same-name>.jpg   one poster per video
```

Do not put video in `assets/` if it ends up self hosted. Video wants its own origin, not
the same folder as the HTML.

## Rights, before anything goes public

- **9066: Fear, Football, and the Theft of Freedom** is NFL Media property. NFL material
  is routinely rights restricted. Check what you are cleared to publish. If you are not
  cleared, the honest options are a password protected reel you send directly, or stills
  with the credit stated, which the page already does.
- **Declassified** premieres December 1, so anything beyond a teaser is embargoed until
  then. The card says "Developed, not yet released", which stays accurate either way.
- **Super Bowl and event work**: clips often have music and talent clearances that do not
  travel to a personal site.
- **Full episode masters contain ad breaks and sponsor content.** A clip pulled from one
  may carry sponsor material you would not choose to feature.

## Hosting, when you are ready

My recommendation: **Vimeo paid** for the reel and camera work (no third party branding,
password and domain restriction available), **YouTube embeds** for the published shows
(already public and free), and **Cloudflare Stream** if you later want no branding at all
at the lowest cost.

A temporary tunnel is not hosting. It only lives while the server and tunnel processes
run, and it has already died repeatedly. For anything you send a recruiter, use real
hosting: Cloudflare Pages, Netlify or Vercel will all host a static folder like this free
and give you a permanent URL.

## Also still outstanding on the site

- **Wingmen banner**, the **four camera archive frames**, and the **Tracy Walder portrait**
  were only ever on the previous computer. Send them and they drop straight in.
- The camera page gains the most from those frames: it is currently text only.
