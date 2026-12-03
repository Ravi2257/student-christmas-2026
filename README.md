# Student Christmas Celebration 2026: website

Plain HTML, CSS and JavaScript. Nothing to install and no build step.

## See it
Double-click `index.html`. For the full experience (offline mode, keep-screen-on) run this, then open http://localhost:8000

    C:\MyAI\venv\Scripts\python.exe -m http.server 8000

## Before you share it (3 steps)

**1. Add the Telugu songs and carols.** Double-click `IMPORT-LYRICS.bat`. It copies Kanyaka Garbhamu, Thoorpu Dikku, O Devaa and the carol medley from your Word song sheets in `Downloads\WBC`. These were left as placeholders because their copyright status is not confirmed. If your church has a licence (for example CCLI) or the writers' permission, run it. O Come, All Ye Faithful is public domain and is already in.

**2. Turn on the prayer form.**
1. Create a form at https://formspree.io using the church or event team's email address.
2. Copy the address it gives you, such as `https://formspree.io/f/abcdwxyz`.
3. In `content/contact.js`, paste it: `endpoint: "https://formspree.io/f/abcdwxyz",`
4. Send one test message and check that it arrives.

Until then the page says the form is not open and gives a phone number. Messages go over HTTPS straight to Formspree and are never stored or shown by this website. Formspree keeps a copy, so limit who can sign in to that account and delete submissions when you no longer need them. Check the current monthly limit on the free plan. To use a different service, paste its address instead and add its domain to the `connect-src` and `form-action` lines in `_headers`.

**3. Put it online.** Go to https://app.netlify.com/drop and drag the whole `student-christmas-2026` folder onto the page. Cloudflare Pages and GitHub Pages also work. Use HTTPS (all three do): keep-screen-on and offline mode need it. GitHub Pages ignores `_headers`.
Then, in `index.html`, change `og:image` from `assets/share.jpg` to the full web address so link previews show the picture.

## Change the content
See `EDITING-GUIDE.md`. You only ever edit the five files in `content/`.

## What is where
| Path | What it is |
|---|---|
| `content/` | **Everything you edit** |
| `assets/` | Logos, QR code (the original file, untouched), artwork. `christ-ambassadors-emblem.png` is the logo with its grey box removed; `chapel.webp` is your church photo, darkened; header pictures are crops of the nativity art |
| `js/motion.js` | Scroll effects, page curtain, tilting card. All switched off for visitors who ask their phone for reduced motion |
| `css/base.css` | Colours, type, header, footer. `css/pages.css`: each page |
| `js/data.js` | Joins songs + program, finds mistakes. Sorting is O(n log n), everything else O(n) |
| `js/pages.js`, `js/lyrics-view.js`, `js/form.js` | The pages |
| `js/app.js` | Header, footer, moving between pages |
| `sw.js` | Offline copy. Network first, so edits show up straight away |
| `_headers` | Security headers (CSP and others) for Netlify and Cloudflare |
| `tools/import_lyrics.py` | Word song sheet importer |

## Still needs you
- Prayer form address (step 2)
- Permission for the Telugu songs and carols, then run the importer (step 1)
- Lyrics for Bible Index Song, the Spanish song and the Farrington Family song, if you want them. The title of the Spanish song is not in the schedule either.
- Fonts come from Google Fonts. Without internet on a first visit, the site falls back to the phone's own fonts.