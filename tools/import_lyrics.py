"""Copies lyrics from your Word song sheets into content/lyrics.js.

Double-click IMPORT-LYRICS.bat, or run:
    python tools/import_lyrics.py              (every song it can find)
    python tools/import_lyrics.py o-devaa      (only the songs you name)

It needs nothing installed beyond Python. It only replaces the songs it finds,
and saves the previous file as tools/lyrics.backup.js first.
Runs in O(n) time, n = total characters in the song sheets.
"""
import re, shutil, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
TARGET = ROOT / "content" / "lyrics.js"
SHEETS = Path.home() / "Downloads" / "WBC"
MAIN = SHEETS / "WBC Student Christmas Songs.docx"
YOUTH = SHEETS / "Youth Christmas Songs.docx"
W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"


def para(p):
    out = []
    for n in p.iter():
        if n.tag == W + "t":
            out.append(n.text or "")
        elif n.tag in (W + "br", W + "cr"):
            out.append("\n")
        elif n.tag == W + "tab":
            out.append(" ")
    return "".join(out).replace("\xa0", " ")


def read(path):
    """The document as a list of ('p', text) and ('t', [cell, cell]) in order."""
    body = ET.fromstring(zipfile.ZipFile(path).read("word/document.xml")).find(W + "body")
    items = []
    for el in body:
        if el.tag == W + "p":
            items.append(("p", para(el)))
        elif el.tag == W + "tbl":
            cells = {}
            for tr in el.iter(W + "tr"):
                for i, tc in enumerate(tr.findall(W + "tc")):
                    cells.setdefault(i, []).extend(para(p) for p in tc.iter(W + "p"))
            items.append(("t", ["\n".join(cells[i]) for i in sorted(cells)]))
    return items


def tidy(text):
    lines = [re.sub(r"[ \t]+", " ", l).strip() for l in text.split("\n")]
    return re.sub(r"\n{3,}", "\n\n", "\n".join(lines)).strip()


def hymn(items, start, keep=None):
    """Numbered English hymn with one 'Refrain:' block, as printed on the sheets."""
    verses, refrain, going = [], "", False
    for kind, text in items:
        text = tidy(text) if kind == "p" else ""
        if not going:
            going = bool(re.match(start, text))
            if not going:
                continue
        elif not text:
            continue
        if text.startswith("Refrain:"):
            refrain = text[len("Refrain:"):].strip()
        elif re.match(r"\d", text):
            if re.match(r"1\b", text) and verses:
                break
            n = int(re.match(r"\d+", text).group())
            body = re.sub(r"^\d+\.?\s*", "", text)
            verses.append((n, re.sub(r"\s*\[Refrain\]\s*$", "", body)))
        else:
            break
    out, i = [], 0
    for n, v in verses:
        if keep and n not in keep:
            continue
        i += 1
        out.append(f"[Verse {i}]\n{v}")
        if refrain:
            out.append(f"[Refrain]\n{refrain}")
    return "\n\n".join(out)


def stanzas(cell):
    """A table cell of lyrics. First block that ends in ||..|| is the chorus."""
    blocks = [b.strip() for b in re.split(r"\n\s*\n", tidy(cell)) if b.strip()]
    merged = []
    for b in blocks:                       # a lone ||repeat|| mark belongs to the block above
        if re.fullmatch(r"\|\|.*\|\|", b) and merged:
            merged[-1] += "\n" + b
        else:
            merged.append(b)
    seen = {}
    for b in merged:
        seen[b.split()[0].lower()] = seen.get(b.split()[0].lower(), 0) + 1
    out, verse = [], 0
    for i, b in enumerate(merged):
        m = re.match(r"(\d+)\.\s*", b)
        if m:
            out.append(f"[Verse {m.group(1)}]\n{b[m.end():]}")
        elif i == 0 and "||" in b:
            out.append("[Chorus]\n" + re.sub(r"\s*\|\|[^|]*\|\|\s*$", "", b))
        elif seen[b.split()[0].lower()] > 1:
            out.append("[Refrain]\n" + b)
        elif "||" in merged[0]:
            verse += 1
            out.append(f"[Verse {verse}]\n{b}")
        else:
            out.append(b)
    return "\n\n".join(out)


def table_after(items, pattern):
    hit = False
    for kind, v in items:
        if kind == "p" and re.search(pattern, v, re.I):
            hit = True
        elif kind == "t" and hit:
            return [("Telugu", "te", stanzas(v[0])), ("English letters", "te-Latn", stanzas(v[1]))]
    return None


def medley(items):
    out, going = [], False
    for kind, v in items:
        if kind != "p":
            continue
        if re.search("mashup", v, re.I):
            going = True
            continue
        if going:
            out.append(re.sub(r"^\s*\d+\.\s*", "\n", re.sub(r"^\s*(Chorus|Verse \d+)\s*$", r"\n[\1]", tidy(v))))
    return [("Lyrics", "mul", tidy("\n".join(out)))] if going else None


def collect():
    main, youth = read(MAIN), read(YOUTH)
    one = lambda t: [("Lyrics", "en", t)] if t else None
    return {
        # the three verses on the 2026 sheet, taken from the clean (unhyphenated) copy
        "o-come-all-ye": one(hymn(youth, r"1 O come, all ye", keep={1, 3, 4})),
        "hark-the-herald": one(hymn(main, r"1 Hark")),
        "kanyaka-garbhamu": table_after(main, r"^Kanyaka"),
        "o-devaa": table_after(main, r"^O Deva"),
        "thoorpu-dikku": table_after(youth, r"తూర్పు దిక్కు"),
        "carol-medley": medley(main),
    }


def main(wanted, target=TARGET):
    for f in (MAIN, YOUTH):
        if not f.exists():
            sys.exit(f"Song sheet not found: {f}")
    text = target.read_text(encoding="utf-8")
    shutil.copyfile(target, Path(__file__).with_name("lyrics.backup.js"))
    for sid, versions in collect().items():
        if wanted and sid not in wanted:
            continue
        if not versions or not all(t for _, _, t in versions):
            print(f"  not found   {sid}")
            continue
        esc = lambda t: t.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
        rows = ",\n".join(f'    {{ label: "{a}", lang: "{b}", text: `\n{esc(t)}\n` }}' for a, b, t in versions)
        block = f'/* BEGIN {sid} */\n  "{sid}": [\n{rows}\n  ],\n  /* END {sid} */'
        text, n = re.subn(rf"/\* BEGIN {re.escape(sid)} \*/.*?/\* END {re.escape(sid)} \*/", lambda m: block, text, flags=re.S)
        print(f"  {'imported ' if n else 'no marker'}   {sid}   {sum(t.count(chr(10)) + 1 for _, _, t in versions)} lines")
    target.write_text(text, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main(set(sys.argv[1:]))