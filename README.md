# DJ Website — Pure HTML, CSS &amp; JavaScript (No Node.js Required)

Same dark, cinematic DJ portfolio design — glitch-animated hero, cyan/purple gradient,
scanlines — but built with zero build tools. Just open it in a browser.

## How to Run It

**Easiest way — just double-click `index.html`.**

It will open in your default browser and mostly work. However, some browsers block
JavaScript from loading other files (like `config.js`) when opened directly via
`file://` — if the page looks blank or broken, use the method below instead.

**Recommended way — run a tiny local server (no install needed on Mac):**

Open Terminal, navigate to this folder, and run:

```bash
cd path/to/dj-website-static
python3 -m http.server 8000
```

Then open your browser to:
```
http://localhost:8000
```

Macs come with Python 3 pre-installed, so this requires no downloads at all.
To stop the server later, go back to Terminal and press `Ctrl + C`.

---

## How to Customize for a New DJ

Everything lives in **one file**: `js/config.js`

| What to edit | Field |
|---|---|
| DJ name, tagline, bio | `DJ.name`, `DJ.tagline`, `DJ.bio` |
| Social links | `DJ.socials` |
| Booking contacts | `DJ.booking` |
| Hero stats ("15+ Years") | `DJ.heroStats` |
| YouTube mixes | `VIDEO_MIXES` array |
| Music releases | `RELEASES` array |
| Tour dates | `TOUR_DATES` array |
| About page stats | `ACCOLADES` array |

### Adding a YouTube video
Copy the ID from the URL:
```
youtube.com/watch?v=dQw4w9WgXcQ
                    ^^^^^^^^^^^ this part
```
Paste into `VIDEO_MIXES[].id` in `js/config.js`.

### Adding a DJ photo
1. Drop the image into the `images/` folder, e.g. `images/dj-photo.jpg`
2. Open `about.html`, find this block:
```html
<div class="about-photo-placeholder">
  <p>Replace with DJ photo</p>
  <code>images/dj-photo.jpg</code>
</div>
```
3. Replace it with:
```html
<img src="images/dj-photo.jpg" alt="DJ photo" style="width:100%;height:100%;object-fit:cover;" />
```

### Changing the accent colors
Open `css/style.css`, find the `:root` block near the top:
```css
--cyan: #00F5FF;
--purple: #9B5CFF;
```
Swap these hex codes for any other color pairing.

---

## File Structure

```
index.html       Homepage (hero, mixes, releases, tour, CTA)
about.html        Bio + stats
music.html        Discography + streaming links
videos.html       Filterable video grid
tour.html         Upcoming + past shows
contact.html      Booking info + contact form

css/style.css      All styling, fonts, animations

js/config.js       EDIT THIS — all DJ-specific content
js/components.js   Shared navbar/footer/card rendering logic (no need to edit)

images/            Put DJ photos & cover art here
```

---

## Deploying It Live (Free, No Server Needed)

Since this is plain HTML/CSS/JS, you can host it for free on any static hosting service:

**Netlify Drop (easiest)**
1. Go to **app.netlify.com/drop**
2. Drag the whole `dj-website-static` folder onto the page
3. Done — you get a live URL instantly

**GitHub Pages**
1. Create a GitHub repo, push this folder to it
2. Go to repo Settings → Pages → set source to your main branch
3. Your site goes live at `https://yourusername.github.io/reponame`

**Vercel**
1. Go to **vercel.com/new**
2. Import the folder/repo — no build settings needed, it's static
3. Deploy

---

## Stack
HTML5 · CSS3 (custom, no framework) · Vanilla JavaScript · Google Fonts (Bebas Neue, Inter, Space Mono)

No npm, no build step, no Node.js — just files that work in any modern browser.
