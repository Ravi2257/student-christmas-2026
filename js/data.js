/* Turns the content files into what the pages need. Pages never read the raw
   files directly, so every title, name and order has exactly one source. */
(function () {
  const byOrder = (a, b) => (a.displayOrder || 0) - (b.displayOrder || 0);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const tel = p => "tel:+1" + String(p).replace(/\D/g, "");
  const te = s => /[\u0C00-\u0C7F]/.test(s) ? ' lang="te"' : "";      // marks Telugu text
  const D = { esc, tel, te };

  D.missing = ["event", "songs", "lyrics", "schedule", "contact", "form"].filter(k => !SITE[k]);

  if (!D.missing.length) {
    const group = p => (SITE.groups && SITE.groups[p]) || p || "";
    const schedule = SITE.schedule.slice().sort(byOrder);

    // Songs, in program order first, then any that are not in the program.
    const pos = {};
    schedule.forEach((it, i) => { if (it.songId && !(it.songId in pos)) pos[it.songId] = i; });
    const place = s => s.id in pos ? pos[s.id] : 1e6 + (s.displayOrder || 0);
    let n = 0;
    D.songs = SITE.songs.filter(s => s.show !== false).sort((a, b) => place(a) - place(b)).map(s => {
      const versions = (SITE.lyrics[s.id] || []).filter(v => v.text && v.text.trim())
        .map(v => ({ label: v.label, lang: v.lang, stanzas: parse(v.text) }));
      const about = SITE.meanings && SITE.meanings[s.id];               // the "Meaning" tab, from meanings.js
      if (about && about.trim()) versions.push({ label: "Meaning", lang: "en", meaning: true, stanzas: parse(about) });
      return Object.assign({}, s, { participants: group(s.participants), number: s.numbered === false ? null : ++n, versions, inProgram: s.id in pos });
    });
    D.song = id => D.songs.find(s => s.id === id);
    D.anchor = id => SITE.event.anchors.find(a => a.id === id);

    // Program, split into parts at each time heading.  O(n)
    D.parts = [];
    schedule.forEach(it => {
      if (it.category === "anchor") { D.parts.push({ anchor: D.anchor(it.anchorId), items: [] }); return; }
      const song = it.songId ? D.song(it.songId) : null;
      if (it.songId && !song) return;                    // song hidden or removed
      if (!D.parts.length) D.parts.push({ anchor: null, items: [] });
      D.parts[D.parts.length - 1].items.push(Object.assign({}, it, {
        song, title: song ? song.title : it.title, participants: song ? song.participants : group(it.participants)
      }));
    });

    check(schedule);
  }

  /* "[Verse 1]\nline\nline\n\n[Chorus]..."  ->  [{label, chorus, lines}]   O(n) in text length */
  function parse(text) {
    return text.trim().split(/\n\s*\n/).map(block => {
      const lines = block.split("\n").map(l => l.trim()).filter(Boolean);
      const m = lines.length && lines[0].match(/^\[(.+)\]$/);
      const label = m ? (lines.shift(), m[1]) : "";
      const h = label.match(/^#\s*([^|]+?)\s*(?:\|\s*(.+))?$/);     // [# Song title | Language] starts a song inside a medley
      if (h) return { part: true, label: h[1], tag: h[2] || "", lines };
      return { label, chorus: /chorus|refrain|pallavi/i.test(label), lines };
    }).filter(b => b.part || b.lines.length);
  }

  function check(schedule) {
    const say = m => console.warn("[content] " + m);
    const dup = (list, name) => { const seen = new Set(); list.forEach(x => { if (seen.has(x.id)) say(name + ": id \"" + x.id + "\" is used twice"); seen.add(x.id); }); };
    dup(SITE.songs, "songs.js"); dup(SITE.schedule, "schedule.js");
    const ids = new Set(SITE.songs.map(s => s.id));
    schedule.forEach(it => {
      if (it.songId && !ids.has(it.songId)) say("schedule.js: \"" + it.id + "\" points to song \"" + it.songId + "\", which is not in songs.js");
      if (it.category === "anchor" && !D.anchor(it.anchorId)) say("schedule.js: \"" + it.id + "\" points to time \"" + it.anchorId + "\", which is not in event.js");
    });
    Object.keys(SITE.lyrics).forEach(id => { if (!ids.has(id)) say("lyrics.js: \"" + id + "\" has no song in songs.js"); });
  }

  window.DATA = D;
})();