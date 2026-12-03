/* Header, footer, moving between pages. */
(function () {
  const main = document.getElementById("main"), top = document.getElementById("top"), foot = document.getElementById("foot");
  if (DATA.missing.length || SITE.problems.length) {
    const list = SITE.problems.concat(DATA.missing.map(m => "nothing loaded for: " + m));
    main.innerHTML = '<div class="wrap narrow fix"><h1>A content file needs a small fix</h1><p>Usually a missing comma, quote mark or backtick in the last thing you edited.</p><ul>' + list.map(x => "<li>" + DATA.esc(x) + "</li>").join("") + "</ul></div>";
    return;
  }
  const { esc } = DATA, calm = matchMedia("(prefers-reduced-motion: reduce)");
  const TABS = [["", "Home"], ["program", "Program"], ["songs", "Songs"], ["prayer", "Prayer"], ["contact", "Contact"]];

  top.innerHTML = `<div class="top-in">
    <a class="tag" href="#/" aria-label="${esc(SITE.contact.church.name)}, home"><img src="assets/westville-bible-chapel-logo.png" alt="" width="683" height="192"></a>
    <nav class="tabs" id="tabs" aria-label="Main">${TABS.map(([p, n]) => `<a href="#/${p}" data-p="${p}">${n}</a>`).join("")}</nav>
    <a class="quick" href="#/songs">${ICON.song}<span>Songs</span></a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="tabs" aria-label="Menu"><i></i><i></i></button></div>`;
  foot.innerHTML = `<i class="plus p1"></i><i class="plus p2"></i><i class="plus p3"></i>
    <div class="foot-in">
      <img class="foot-logo" src="assets/christ-ambassadors-emblem.png" alt="" width="266" height="279" loading="lazy">
      <nav class="foot-links" aria-label="Footer">${TABS.map(([p, n]) => `<a href="#/${p}">${n}</a>`).join("")}</nav>
      <p class="foot-verse">“${esc(SITE.event.verse)}” <span>${esc(SITE.event.verseRef)}</span></p>
      <p class="brand">${esc(SITE.event.footerBrand)}</p>
    </div>
    <img class="foot-garland" src="assets/garland.webp" alt="" width="2400" height="300" loading="lazy">`;
  const rail = document.createElement("nav");
  rail.className = "rail"; rail.setAttribute("aria-label", "Sections on this page");
  document.body.appendChild(rail);
  const bar = document.createElement("i"); bar.className = "progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  addEventListener("scroll", () => bar.style.transform = `scaleX(${(scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`, { passive: true });
  let railIO = null;
  function buildRail() {
    if (railIO) railIO.disconnect();
    const secs = document.body.dataset.page === "home" ? [...main.querySelectorAll("[data-section]")] : [];
    rail.innerHTML = secs.map((s, i) => `<a href="#${s.id || ""}" data-i="${i}"><span>${String(i + 1).padStart(2, "0")}</span><em>${esc(s.dataset.section)}</em></a>`).join("");
    rail.hidden = !secs.length;
    rail.querySelectorAll("a").forEach((a, i) => a.addEventListener("click", e => { e.preventDefault(); secs[i].scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); }));
    railIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) rail.querySelectorAll("a").forEach((a, i) => a.toggleAttribute("aria-current", secs[i] === e.target)); }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(s => railIO.observe(s));
  }

  const burger = top.querySelector(".burger");
  const menu = on => { document.body.classList.toggle("menu", on); burger.setAttribute("aria-expanded", String(on)); burger.setAttribute("aria-label", on ? "Close menu" : "Menu"); };
  burger.addEventListener("click", () => menu(!document.body.classList.contains("menu")));
  addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu")) { menu(false); burger.focus(); } });
  const onScroll = () => document.body.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true });

  // gentle reveals
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" }) : null;
  const reveal = () => main.querySelectorAll(".rv").forEach(el => { if (!io || calm.matches) el.classList.add("in"); else io.observe(el); });

  // remember where people were, so Back returns to the same spot in the list
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const spots = {}; let here = null, clicked = true, first = true;
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    if (a.classList.contains("skip")) { e.preventDefault(); main.focus(); main.scrollIntoView(); return; }
    const inPage = a.getAttribute("href").match(/^#([\w-]+)$/);
    if (inPage) { e.preventDefault(); const t = document.getElementById(inPage[1]); if (t) t.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth" }); return; }
    clicked = true; menu(false);
    if (a.getAttribute("href") === location.hash) scrollTo({ top: 0, behavior: calm.matches ? "auto" : "smooth" });
  });
  const keep = () => { if (here !== null) spots[here] = scrollY; };
  addEventListener("scroll", keep, { passive: true });

  function draw() {
    const path = decodeURIComponent(location.hash.replace(/^#\/?/, "")), [page, id] = path.split("/");
    SNOW.stop();
    let html, tab = page, title;
    if (page === "songs" && id) { html = LYRICS.html(id); if (html) title = DATA.song(id).title; }
    else if (!page) { html = PAGES.home(); tab = ""; title = ""; }
    else if (["program", "songs", "prayer", "contact"].includes(page)) { html = PAGES[page](); title = (TABS.find(t => t[0] === page) || [])[1]; }
    if (!html) { html = PAGES.missing(); title = "Not found"; tab = "none"; }
    main.innerHTML = html;
    const reading = page === "songs" && id && !!DATA.song(id);
    document.body.className = document.body.classList.contains("focus") && reading ? "focus" : "";
    document.body.dataset.page = reading ? "lyrics" : tab === "" ? "home" : tab;
    if (reading) LYRICS.open(id); else LYRICS.close();
    document.title = (title ? title + " | " : "") + SITE.event.name;
    top.querySelectorAll(".tabs a").forEach(a => a.dataset.p === tab ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    SNOW.start(main.querySelector(".snow"));
    if (page === "prayer") FORM.mounted();
    const back = !clicked && spots[location.hash];
    here = null; scrollTo(0, back || 0); here = location.hash; clicked = false;
    onScroll(); reveal(); buildRail(); MOTION.mount(main);
    wasReading = reading;
    const h = main.querySelector("h1"); if (h && !first) h.focus({ preventScroll: true });
    first = false;
  }
  // song to song: a quick cross-fade. Anything else: the curtain.
  let wasReading = false;
  function go() {
    const toSong = /^#\/songs\/./.test(location.hash);
    if (first || calm.matches) return draw();
    if (wasReading && toSong) {
      if (document.startViewTransition && !document.hidden) { const t = document.startViewTransition(draw); t.ready.catch(() => {}); t.finished.catch(() => {}); } else draw();
    } else MOTION.swap(draw);
  }
  addEventListener("hashchange", go);
  draw();

  if (/^http/.test(location.protocol)) { const m = document.createElement("link"); m.rel = "manifest"; m.href = "site.webmanifest"; document.head.appendChild(m); }

  // search engines: describe the event from the same content
  const ld = document.createElement("script"); ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "Event", name: SITE.event.name, description: SITE.event.theme, startDate: SITE.event.dateISO, eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: SITE.contact.church.name, address: SITE.contact.church.addressLine1 + ", " + SITE.contact.church.addressLine2 }, organizer: { "@type": "Organization", name: SITE.contact.youth.name, url: SITE.contact.youth.instagramUrl } });
  document.head.appendChild(ld);

  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) addEventListener("load", () => navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {}));
})();