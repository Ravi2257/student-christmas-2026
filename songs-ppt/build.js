const pptxgen = require("pptxgenjs");
const { applyTheme } = require("C:/Users/DELL/.claude/skills/synced/39f15fd8-4b73-4e90-9e39-eefcf73c82f2_7d70e865-2a0b-41b7-9c87-3a74f59367f7/pptx/scripts/apply_theme.js");
const songs = require("./songs.js");
const WID = require("./widths.json"); // measured em widths (Calibri Bold / Nirmala UI Bold)
const BWPT = 830; // usable lyric width in points
const OUT = process.argv[2] || "WBC_Student_Christmas_Songs.pptx";

const THEME = {
  name: "WBC Christmas Night",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "000000", lt1: "FFFFFF", dk2: "1A1A1A", lt2: "D9D9D9",
    accent1: "F2C14E", // gold
    accent2: "E5484D", // christmas red
    accent3: "FFE08A", // soft gold (transliteration)
    accent4: "9A9A9A", // muted gray
    accent5: "2E7D4F", // pine green
    accent6: "6B5A2E",
    hlink: "F2C14E", folHlink: "FFE08A",
  },
};
const TE_FONT = "Nirmala UI"; // ships with Windows 10/11 + Office, has Telugu glyphs
const W = 13.333, H = 7.5;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "WBC Student Christmas Songs";
pres.author = "Westville Bible Chapel";
pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
const C = pres.SchemeColor;
const GOLD = C.accent1, RED = C.accent2, SOFT = C.accent3, GRAY = C.accent4, WHITE = C.background1;

// ---------- layouts ----------
pres.defineSlideMaster({ title: "WBC Cover", background: { color: "000000" }, objects: [] });
pres.defineSlideMaster({ title: "WBC Song Title", background: { color: "000000" }, objects: [] });
pres.defineSlideMaster({
  title: "WBC Lyrics",
  background: { color: "000000" },
  objects: [
    { placeholder: { options: { name: "song", type: "title", x: 0.6, y: 0.3, w: 8.6, h: 0.55, fontFace: "Cambria", fontSize: 20, bold: true, color: GOLD, align: "left", valign: "middle", margin: 0 }, text: "" } },
    { placeholder: { options: { name: "part", type: "body", x: 9.3, y: 0.3, w: 3.43, h: 0.55, fontSize: 18, bold: true, color: RED, align: "right", valign: "middle", margin: 0, charSpacing: 2 }, text: "" } },
  ],
});

// ---------- helpers ----------
function stars(slide, seed) {
  // small dim decorative stars around the edges (deterministic)
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const zones = [[0.3, 0.3, 3.2, 2.0], [9.8, 0.3, 3.2, 2.0], [0.3, 5.4, 3.2, 1.8], [9.8, 5.4, 3.2, 1.8]];
  let k = 0;
  zones.forEach(([zx, zy, zw, zh]) => {
    for (let i = 0; i < 5; i++) {
      const sz = 0.08 + rnd() * 0.16;
      slide.addShape(pres.ShapeType.star5, {
        x: zx + rnd() * zw, y: zy + rnd() * zh, w: sz, h: sz,
        fill: { color: GOLD, transparency: 35 + Math.floor(rnd() * 45) }, line: { type: "none" },
        objectName: `Decor star ${++k}`,
      });
    }
  });
}
function bigStar(slide, x, y, size) {
  slide.addShape(pres.ShapeType.star5, {
    x, y, w: size, h: size, fill: { color: GOLD }, line: { type: "none" },
    shadow: { type: "outer", color: "F2C14E", blur: 18, offset: 0, angle: 90, opacity: 0.55 },
    objectName: "Star of Bethlehem",
  });
}
const len = (s) => [...s.replace(/[\u0C3E-\u0C56\u0C4D\u0C01-\u0C03]/g, "")].length; // ignore Telugu combining signs

function lyricRuns(part) {
  // returns {runs, desc} sized to fit 12.1" x 5.7"
  const BW = 12.1, BH = 5.6;
  if (part.lines) {
    const n = part.lines.length, m = Math.max(...part.lines.map(len));
    const mw = Math.max(...part.lines.map((l) => WID[l]));
    const size = Math.floor(Math.min(54, BWPT / mw, (BH * 72) / (n * 1.3)));
    const runs = part.lines.map((t, i) => ({ text: t, options: { fontSize: size, bold: true, color: WHITE, breakLine: i < n - 1, paraSpaceAfter: 4 } }));
    return { runs, size };
  }
  const n = part.pairs.length;
  const mt = Math.max(...part.pairs.map((p) => len(p[0])));
  const me = Math.max(...part.pairs.map((p) => len(p[1])));
  const R = 0.75; // transliteration size ratio
  const wt = Math.max(...part.pairs.map((p) => WID[p[0]])), we = Math.max(...part.pairs.map((p) => WID[p[1]]));
  const byW = Math.min(BWPT / wt, BWPT / (we * R));
  const byH = (BH * 72) / (n * (1.45 + R * 1.25) + (n - 1) * 0.15);
  const t = Math.floor(Math.min(44, byW, byH));
  const e = Math.floor(t * R);
  const runs = [];
  part.pairs.forEach(([te, en], i) => {
    runs.push({ text: te, options: { fontFace: TE_FONT, fontSize: t, bold: true, color: WHITE, breakLine: true, paraSpaceAfter: 0 } });
    runs.push({ text: en, options: { fontSize: e, bold: true, color: SOFT, breakLine: i < n - 1, paraSpaceAfter: i < n - 1 ? Math.round(t * 0.45) : 0 } });
  });
  return { runs, size: t };
}

// ---------- cover ----------
const songList = songs.filter((s) => !s.divider);
pres.addSection({ title: "Welcome" });
{
  const s = pres.addSlide({ masterName: "WBC Cover", sectionTitle: "Welcome" });
  stars(s, 1);
  bigStar(s, W / 2 - 0.6, 0.75, 1.2);
  s.addText("WESTVILLE BIBLE CHAPEL", { x: 0.6, y: 2.25, w: W - 1.2, h: 0.6, align: "center", fontSize: 22, bold: true, color: GOLD, charSpacing: 6, isTextBox: true, objectName: "Church name" });
  s.addText("Student Christmas 2026", { x: 0.6, y: 2.9, w: W - 1.2, h: 1.3, align: "center", fontFace: "Cambria", fontSize: 66, bold: true, color: WHITE, isTextBox: true, objectName: "Event title" });
  s.addText("Songs & Carols", { x: 0.6, y: 4.2, w: W - 1.2, h: 0.8, align: "center", fontFace: "Cambria", italic: true, fontSize: 34, color: SOFT, isTextBox: true, objectName: "Subtitle" });
  s.addText("“For unto us a child is born, unto us a son is given” — Isaiah 9:6", { x: 0.6, y: 5.6, w: W - 1.2, h: 0.6, align: "center", fontSize: 20, italic: true, color: GRAY, isTextBox: true, objectName: "Verse" });
}
// ---------- song list ----------
{
  const s = pres.addSlide({ masterName: "WBC Cover", sectionTitle: "Welcome" });
  s.addText("Tonight's Songs", { x: 0.6, y: 0.4, w: W - 1.2, h: 0.9, align: "center", fontFace: "Cambria", fontSize: 40, bold: true, color: GOLD, isTextBox: true, objectName: "List title" });
  const half = Math.ceil(songList.length / 2);
  [songList.slice(0, half), songList.slice(half)].forEach((col, ci) => {
    const runs = col.map((sg, i) => {
      const n = ci * half + i + 1;
      return [
        { text: `${n}.  `, options: { color: GOLD, bold: true } },
        { text: sg.title, options: { color: WHITE, bold: true, breakLine: i < col.length - 1 } },
      ];
    }).flat();
    s.addText(runs, { x: 0.9 + ci * 6.0, y: 1.6, w: 5.8, h: 5.3, fontSize: 27, valign: "top", paraSpaceAfter: 10, isTextBox: true, objectName: `Song list column ${ci + 1}` });
  });
}

// ---------- songs ----------
let songNo = 0;
songs.forEach((song) => {
  if (song.divider) {
    pres.addSection({ title: song.divider });
    const s = pres.addSlide({ masterName: "WBC Song Title", sectionTitle: song.divider });
    stars(s, 99);
    bigStar(s, W / 2 - 0.5, 1.6, 1.0);
    s.addText(song.divider, { x: 0.6, y: 2.9, w: W - 1.2, h: 1.4, align: "center", fontFace: "Cambria", fontSize: 64, bold: true, color: WHITE, isTextBox: true, objectName: "Divider title" });
    s.addText("O come, let us adore Him", { x: 0.6, y: 4.3, w: W - 1.2, h: 0.7, align: "center", fontFace: "Cambria", italic: true, fontSize: 28, color: SOFT, isTextBox: true, objectName: "Divider subtitle" });
    return;
  }
  songNo++;
  const sec = `${songNo}. ${song.title}`;
  pres.addSection({ title: sec });

  // title slide
  const t = pres.addSlide({ masterName: "WBC Song Title", sectionTitle: sec });
  stars(t, songNo + 1);
  bigStar(t, W / 2 - 0.45, 0.9, 0.9);
  t.addText(`SONG ${songNo}`, { x: 0.6, y: 2.0, w: W - 1.2, h: 0.6, align: "center", fontSize: 22, bold: true, color: GOLD, charSpacing: 8, isTextBox: true, objectName: "Song number" });
  const tSize = song.title.length > 26 ? 48 : 60;
  t.addText(song.title, { x: 0.6, y: 2.65, w: W - 1.2, h: 1.5, align: "center", valign: "middle", fontFace: "Cambria", fontSize: tSize, bold: true, color: WHITE, isTextBox: true, objectName: "Song title" });
  let y = 4.2;
  if (song.te) {
    t.addText(song.te, { x: 0.6, y, w: W - 1.2, h: 0.9, align: "center", fontFace: TE_FONT, fontSize: 36, bold: true, color: SOFT, isTextBox: true, objectName: "Telugu title" });
    y += 0.95;
  }
  t.addText(song.lang, { x: 0.6, y, w: W - 1.2, h: 0.6, align: "center", fontSize: 22, color: GRAY, isTextBox: true, objectName: "Language" });

  // lyric slides
  const named = {};
  song.parts.forEach((p) => { if (p.name) named[p.name] = p; });
  const parts = song.parts.map((p) => (p.repeat ? named[p.repeat] : p));
  parts.forEach((p, i) => {
    const s = pres.addSlide({ masterName: "WBC Lyrics", sectionTitle: sec });
    s.addText(song.title, { placeholder: "song" });
    s.addText((p.label || "").toUpperCase(), { placeholder: "part" });
    const { runs } = lyricRuns(p);
    s.addText(runs, { x: 0.6, y: 1.05, w: W - 1.2, h: 5.75, align: "center", valign: "middle", lineSpacingMultiple: 1.05, isTextBox: true, objectName: "Lyrics", fit: "none" });
    s.addText(`${i + 1} / ${parts.length}`, { x: W - 2.1, y: H - 0.6, w: 1.5, h: 0.35, align: "right", fontSize: 14, color: GRAY, margin: 0, isTextBox: true, objectName: "Slide counter" });
    const next = parts[i + 1];
    s.addNotes(next ? `Next: ${next.label || "next stanza"}` : "Last slide of this song.");
  });
});

// ---------- closing ----------
pres.addSection({ title: "Closing" });
{
  const s = pres.addSlide({ masterName: "WBC Cover", sectionTitle: "Closing" });
  stars(s, 77);
  bigStar(s, W / 2 - 0.6, 0.9, 1.2);
  s.addText("Merry Christmas!", { x: 0.6, y: 2.4, w: W - 1.2, h: 1.5, align: "center", fontFace: "Cambria", fontSize: 72, bold: true, color: WHITE, isTextBox: true, objectName: "Closing title" });
  s.addText("“Glory to God in the highest,\nand on earth peace, good will toward men.”", { x: 0.6, y: 4.1, w: W - 1.2, h: 1.3, align: "center", fontFace: "Cambria", italic: true, fontSize: 28, color: SOFT, isTextBox: true, objectName: "Closing verse" });
  s.addText("Luke 2:14", { x: 0.6, y: 5.45, w: W - 1.2, h: 0.5, align: "center", fontSize: 20, color: GRAY, isTextBox: true, objectName: "Verse ref" });
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT);
})();
