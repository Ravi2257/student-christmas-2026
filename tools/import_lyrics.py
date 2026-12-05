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
    key = lambda b: " ".join(re.sub(r"^\d+\.\s*", "", b).split()[:2]).lower()
    seen = {}
    for b in merged:
        seen[key(b)] = seen.get(key(b), 0) + 1
    out, verse = [], 0
    for i, b in enumerate(merged):
        m = re.match(r"(\d+)\.\s*", b)
        if m:
            out.append(f"[Verse {m.group(1)}]\n{b[m.end():]}")
        elif i == 0 and "||" in b:
            out.append("[Chorus]\n" + re.sub(r"\s*\|\|[^|]*\|\|\s*$", "", b))
        elif seen[key(b)] > 1:
            out.append("[Refrain]\n" + b)
        elif "||" in merged[0]:
            verse += 1
            out.append(f"[Verse {verse}]\n{b}")
        else:
            out.append(b)
    return "\n\n".join(out)


TE, EN = ("తెలుగు", "te"), ("English", "te-Latn")
CHORD = re.compile(r"^(?:(?:DO|RE|MI|FA|SOL|LA|SI)(?:m|7|maj7|sus4)*|\(.*?\)|\.+)$")


def is_chord_line(line):
    """'SOL  DO  RE' or 'DO (Que alegria es ser)  RE': guitar chords, not words."""
    line = re.sub(r"\(.*?\)", " ", line.replace("　", " "))
    words = line.split()
    return bool(words) and all(CHORD.match(w) for w in words)


def sections(items):
    """Split the song sheet at its bold numbered titles -> {title: [items]}."""
    out, cur = {}, None
    for kind, v, title in items:
        if title and v.strip():
            cur = v.strip()
            out[cur] = []
        elif cur:
            out[cur].append((kind, v))
    return out


def read_titled(path):
    body = ET.fromstring(zipfile.ZipFile(path).read("word/document.xml")).find(W + "body")
    items = []
    for el in body:
        if el.tag == W + "p":
            st = el.find(f"{W}pPr/{W}pStyle")
            titled = st is not None and st.get(W + "val") == "ListParagraph" and el.find(f".//{W}b") is not None
            items.append(("p", para(el), titled))
        elif el.tag == W + "tbl":
            cells = {}
            for tr in el.iter(W + "tr"):
                for i, tc in enumerate(tr.findall(W + "tc")):
                    cells.setdefault(i, []).extend(para(p) for p in tc.iter(W + "p"))
            items.append(("t", ["\n".join(cells[i]) for i in sorted(cells)], False))
    return items


def plain(part, group=0):
    """Paragraphs -> stanzas. Blank paragraphs split verses. Chords are dropped,
    'CORO:' / 'Chorus' / 'Verse 1' lines become labels, dotted stretches are joined."""
    blocks, cur = [], []
    for kind, v in part:
        if kind != "p":
            continue
        for line in tidy(v).split("\n") if v.strip() else [""]:
            line = re.sub(r"\.{3,}", "", line).strip()
            if not line or line in ("…",):
                if cur and not (len(cur) == 1 and cur[0].startswith("[")):
                    blocks.append(cur)
                    cur = []
                continue
            if is_chord_line(line):
                continue
            m = re.fullmatch(r"\[?(CORO|Coro|Chorus|Intro(?: \(Slow\))?|Verse \d+|Slow)\]?:?", line)
            if m:
                if cur:
                    blocks.append(cur)
                cur = ["[" + {"CORO": "Chorus", "Coro": "Chorus"}.get(m.group(1), m.group(1)) + "]"]
                continue
            n = re.match(r"(\d+)\.\s+", line)
            if n and not cur:
                cur = [f"[Verse {n.group(1)}]"]
                line = line[n.end():]
            cur.append(line)
    if cur:
        blocks.append(cur)
    blocks = [b for b in blocks if any(not l.startswith("[") for l in b)]
    if group and len(blocks) == 1 and len(blocks[0]) % group == 0 and len(blocks[0]) > group:
        b = blocks[0]
        blocks = [b[i:i + group] for i in range(0, len(b), group)]
    return "\n\n".join("\n".join(b) for b in blocks)


def pair(a, b):
    """Two columns of one song. The English-letters column gets the Telugu column's labels."""
    slow = lambda c: stanzas(re.sub(r"^Slow:\s*", "[Slow]\n", c.strip()))
    blocks = lambda c: [x for x in re.split(r"\n\s*\n", tidy(c)) if x.strip()]
    A0, B0 = blocks(a), blocks(b)
    if len(A0) != len(B0):
        # one column is missing a blank line: cut the other column at the same line counts
        lines = [l for x in B0 for l in x.split("\n")]
        sizes = [x.count("\n") + 1 for x in A0]
        if sum(sizes) == len(lines):
            out, i = [], 0
            for n in sizes:
                out.append("\n".join(lines[i:i + n]))
                i += n
            b = "\n\n".join(out)
    a, b = slow(a), slow(b)
    A, B = a.split("\n\n"), b.split("\n\n")
    if len(A) == len(B):
        lab = lambda x: x.split("\n", 1)[0] if x.startswith("[") else ""
        body = lambda x: x.split("\n", 1)[1] if x.startswith("[") else x
        b = "\n\n".join((lab(x) + "\n" if lab(x) else "") + body(y) for x, y in zip(A, B))
    return a, b


def table(part):
    for kind, v in part:
        if kind == "t":
            a, b = pair(v[0], v[1])
            return [(*TE, a), (*EN, b)]
    return None


def first_line(text):
    for l in text.split("\n"):
        l = l.strip()
        if l and not l.startswith("["):
            return re.sub(r"[\s,.;:!…(\d)]+$", "", l)[:48]
    return ""


def carols(part):
    """The carol sheet: several carols in a row. Each gets a heading; the
    Telugu / English tabs differ only where the sheet has both columns."""
    starts = [("Malayalam", r"^Gabrielinte", None), ("Hindi", r"^Intro", "Shor Duniya Mein"),
              ("Telugu", r"^[ఀ-౿]", None), ("English", r"^1\. He rules|^Joy to the world", "Joy to the World"),
              ("Spanish", r"^Feliz Navidad", "Feliz Navidad"), ("English", r"^\s*\[Chorus\]|wish you a merry", "We Wish You a Merry Christmas")]
    cut, k = [[] for _ in starts], -1
    tbl = None
    for kind, v in part:
        if kind == "t":
            tbl = v
            continue
        if k + 1 < len(starts) and re.search(starts[k + 1][1], v.strip(), re.I):
            k += 1
        if k >= 0:
            cut[k].append((kind, v))
    te_out, en_out = [], []
    for (lang, _, name), chunk in zip(starts, cut):
        text = plain(chunk)
        if not text:
            continue
        head = f"[# {name or first_line(text)} | {lang}]"
        te_out.append(head + "\n\n" + text)
        en_out.append(head + "\n\n" + text)
    if tbl:
        a, b = pair(tbl[0], tbl[1])
        te_out.append(f"[# {first_line(a)} | Telugu]\n\n{a}")
        en_out.append(f"[# {first_line(b)} | Telugu]\n\n{b}")
    if not te_out:
        return None
    return [("తెలుగు", "mul", "\n\n".join(te_out)), ("English", "mul", "\n\n".join(en_out))]


def collect():
    sec = sections(read_titled(MAIN))
    find = lambda pat: next((v for k, v in sec.items() if re.search(pat, k, re.I)), None)
    one = lambda part, lang="en", group=0: [("Lyrics", lang, plain(part, group))] if part else None
    return {
        "bible-index-song": one(find(r"Sunday School")),
        "spanish-song": one(find(r"Escúchame|Escuchame"), "es"),
        "thoorpu-dikku": table(find(r"Thoorpu")),
        "kanyaka-garbhamu": table(find(r"Kanyaka")),
        "farrington-song": one(find(r"What can I give"), "en", 4),
        "o-devaa": table(find(r"O Deva")),
        "carol-medley": carols(find(r"Carol")),
    }


def main(wanted, target=TARGET):
    for f in (MAIN,):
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