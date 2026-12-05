/* The lyrics reader: text size, language version, keep-screen-on, full screen. */
(function () {
  const { esc, te } = DATA;
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } };
  const SIZES = [.8, .9, 1, 1.15, 1.3, 1.5, 1.75];
  let size = Math.min(Math.max(parseInt(get("ly-size") || "2", 10) || 0, 0), SIZES.length - 1);
  let pref = get("ly-version") || "", awake = null, wantAwake = false, focus = false, current = null;

  const L = window.LYRICS = { active: () => !!current };
  const lines = s => s.lines.map(l => /^- /.test(l) ? `<p class="li"${te(l)}>${esc(l.slice(2))}</p>` : `<p${te(l)}>${esc(l)}</p>`).join("");
  const stanza = (s, k, vi) => s.part
    ? `<h2 class="ly-part" id="part-${vi}-${k}"><small>${esc(s.tag)}</small><span${te(s.label)}>${esc(s.label)}</span></h2>${s.lines.length ? `<div class="st">${lines(s)}</div>` : ""}`
    : `<div class="st${s.chorus ? " ch" : ""}">${s.label ? `<h3>${esc(s.label)}</h3>` : ""}${lines(s)}</div>`;
  /* a medley: a row of chips that jump to each song in it */
  const jumps = (x, vi) => {
    const p = x.stanzas.map((s, k) => [s, k]).filter(([s]) => s.part);
    return p.length > 1 ? `<nav class="ly-jump" aria-label="Songs in this medley">${p.map(([s, k], i) => `<a href="#part-${vi}-${k}"><b>${i + 1}</b><span${te(s.label)}>${esc(s.label)}</span></a>`).join("")}</nav>` : "";
  };

  L.html = id => {
    const s = DATA.song(id); if (!s) return null;
    const i = DATA.songs.indexOf(s), prev = DATA.songs[i - 1], next = DATA.songs[i + 1];
    const v = Math.max(0, s.versions.findIndex(x => x.label === pref));
    const link = (x, dir) => x ? `<a class="pn ${dir}" href="#/songs/${encodeURIComponent(x.id)}" aria-label="${dir === "prev" ? "Previous" : "Next"} song: ${esc(x.title)}">${dir === "prev" ? ICON.back : ""}<span><small>${dir === "prev" ? "Previous" : "Next"}</small>${esc(x.title)}</span>${dir === "next" ? ICON.arrow : ""}</a>` : `<span class="pn ${dir} none"></span>`;
    return `
    <article class="ly" data-id="${esc(id)}">
      <div class="ly-bar"><div class="ly-bar-in">
        <nav class="ly-back" aria-label="Back"><a href="#/songs">${ICON.back} Songs</a><a href="#/program">Program</a></nav>
        <div class="ly-tools" role="group" aria-label="Reading tools">
          <button type="button" data-do="smaller" aria-label="Smaller text">A<sup>−</sup></button>
          <button type="button" data-do="bigger" aria-label="Larger text" class="big">A<sup>+</sup></button>
          ${"wakeLock" in navigator ? `<button type="button" data-do="awake" aria-pressed="false" aria-label="Keep screen on" title="Keep screen on">${ICON.sun}</button>` : ""}
          <button type="button" data-do="full" aria-pressed="false" aria-label="Full screen lyrics" title="Full screen lyrics"><span class="i-ex">${ICON.expand}</span><span class="i-sh">${ICON.shrink}</span></button>
        </div></div></div>
      <div class="ly-page">
        <header class="ly-h">
          ${s.number ? `<p class="ly-k">Song ${s.number}</p>` : ""}
          <h1 tabindex="-1">${esc(s.title)}</h1>
          ${s.subtitle ? `<p class="ly-s"${te(s.subtitle)}>${esc(s.subtitle)}</p>` : ""}
          ${s.participants && !s.singAlong ? `<p class="ly-p">${esc(s.participants)}</p>` : ""}
          ${s.versions.length > 1 ? `<div class="seg" role="group" aria-label="Choose lettering">${s.versions.map((x, k) => `<button type="button" data-v="${k}" aria-pressed="${k === v}"${te(x.label)}>${esc(x.label)}</button>`).join("")}</div>` : ""}
        </header>
        <div class="ly-t">${s.versions.length
          ? s.versions.map((x, k) => `<div class="ver${x.meaning ? " meaning" : ""}" lang="${esc(x.lang || "en")}" data-k="${k}"${k === v ? "" : " hidden"}>${jumps(x, k)}${x.stanzas.map((s, j) => stanza(s, j, k)).join("")}</div>`).join("")
          : `<div class="soon">${ICON.star}<p>${s.singAlong ? "The words for this song will appear here soon." : "A special song. Sit back and listen."}</p>${s.singAlong ? `<small>Lyrics not added yet</small>` : ""}</div>`}</div>
        ${s.singAlong && s.participants ? `<p class="ly-by">Led by ${esc(s.participants.replace(/^Coordinated by /, ""))}</p>` : ""}
      </div>
      <nav class="ly-nav" aria-label="Songs"><div>${link(prev, "prev")}${link(next, "next")}</div></nav>
    </article>`;
  };

  function paint() {
    document.documentElement.style.setProperty("--ly", SIZES[size]);
    const q = d => document.querySelector(`[data-do="${d}"]`);
    if (!q("smaller")) return;
    q("smaller").disabled = size === 0; q("bigger").disabled = size === SIZES.length - 1;
    if (q("awake")) q("awake").setAttribute("aria-pressed", String(!!awake));
    q("full").setAttribute("aria-pressed", String(focus));
    q("full").setAttribute("aria-label", focus ? "Leave full screen" : "Full screen lyrics");
    document.body.classList.toggle("focus", focus);
  }
  async function wake(on) {
    wantAwake = on;
    try {
      if (on && !awake) { awake = await navigator.wakeLock.request("screen"); awake.addEventListener("release", () => { awake = null; paint(); }); }
      if (!on && awake) { await awake.release(); awake = null; }
    } catch (e) { awake = null; wantAwake = false; }
    paint();
  }
  function full(on) {
    focus = on; const d = document, el = d.documentElement;
    if (on && el.requestFullscreen && !d.fullscreenElement) el.requestFullscreen().catch(() => {});
    if (!on && d.fullscreenElement) d.exitFullscreen().catch(() => {});
    paint();
  }
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && focus) { focus = false; paint(); } });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && wantAwake && !awake && current) wake(true); });

  L.open = id => { current = id; paint(); };
  L.close = () => { if (!current) return; current = null; if (focus) full(false); if (awake) wake(false); };

  document.addEventListener("click", e => {
    const b = e.target.closest(".ly button"); if (!b) return;
    if (b.dataset.v) {
      const s = DATA.song(current), picked = s.versions[b.dataset.v];
      if (!picked.meaning) { pref = picked.label; put("ly-version", pref); }   // the next song still opens on its words
      if (picked.meaning) window.scrollTo({ top: 0 });
      document.querySelectorAll(".ly .seg button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      document.querySelectorAll(".ly .ver").forEach(x => { x.hidden = x.dataset.k !== b.dataset.v; });
    }
    const a = b.dataset.do;
    if (a === "smaller" || a === "bigger") { size = Math.min(Math.max(size + (a === "bigger" ? 1 : -1), 0), SIZES.length - 1); put("ly-size", size); paint(); }
    if (a === "awake") wake(!awake);
    if (a === "full") full(!focus);
  });
  document.addEventListener("keydown", e => {
    if (!current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === "Escape" && focus) full(false);
    const a = document.querySelector(e.key === "ArrowLeft" ? "a.pn.prev" : e.key === "ArrowRight" ? "a.pn.next" : "#none");
    if (a) a.click();
  });
})();