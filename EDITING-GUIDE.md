# How to change the website

Open the file in Notepad, change it, save, refresh the page. If the site is already online, upload the folder again.

| I want to change | Edit this file |
|---|---|
| Date, place, times, welcome message | `content/event.js` |
| Program order, or a program item | `content/schedule.js` |
| Song title, language, singers | `content/songs.js` |
| Words of a song | `content/lyrics.js` |
| Phone numbers, Instagram, prayer form | `content/contact.js` |

Three rules: keep the quote marks, keep the comma at the end of each line, never change an `id` already in use.
If you slip, the website shows which file and line to look at.

## Change the order of the program or songs
In `schedule.js`, change `displayOrder`. Numbers go up in tens: to move an item between 90 and 100, give it 95.
**The Songs page and the song numbers follow automatically.**

## Edit lyrics
In `lyrics.js`, find the song and type between the two backticks. Blank line between verses, label in brackets:

    "o-devaa": [
      { label: "Telugu", lang: "te", text: `
    [Chorus]
    first line
    second line

    [Verse 1]
    first line
    ` },
      { label: "English", lang: "te-Latn", text: `...` }
    ],

With two versions, people get a button to switch. An empty text shows "Lyrics coming soon".

## Add a song
1. `songs.js`: copy a song line, give it a new `id`, for example `joy-to-the-world`.
2. `lyrics.js`: copy a whole block from BEGIN to END, and change the id in all three places.
3. `schedule.js`: copy a song line, set `songId: "joy-to-the-world"`, a new `id`, and a `displayOrder`.

## Remove a song
Set `show: false` in `songs.js`. It disappears from Songs and from the Program together. Set it to `true` to bring it back.
(Hark the Herald is already in there, hidden, because the final schedule no longer lists it.)

## Rename a song, change the singers
Change `title` in `songs.js` and it updates everywhere. The singers' names are one list at the top, `SITE.groups`.

## Re-import lyrics from Word
Double-click `IMPORT-LYRICS.bat`. It replaces the songs it finds, so re-do any hand edits. The old file is kept as `tools/lyrics.backup.js`.
## People with a photo (Elders)

`content/schedule.js`, at the bottom: `SITE.people` holds each person's name, church role and photo
(`assets/people/`). A program item shows the photo when it has `person: "bill"` (or another name from that list).
The Home page section heading is `peopleEyebrow` / `peopleHeading` in `content/event.js`.

## Updating the lyrics

Double-click **IMPORT-LYRICS.bat**. It reads `Downloads\WBC\WBC Student Christmas Songs.docx`, fills in every song
(Telugu songs get two tabs, తెలుగు and English; the carols get one heading per carol), then asks whether to put it live.
