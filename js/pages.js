/* One function per page. Each returns HTML built from the content files. */
(function () {
  const { esc, tel, te } = DATA, E = SITE.event, C = SITE.contact, P = window.PAGES = {};

  /* words that rise into view one after another */
  const split = t => esc(t).split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(" ");
  const eyebrow = (n, t) => `<p class="eyebrow"><span>${n}</span>${esc(t)}</p>`;
  const sparks = () => '<i class="plus p1"></i><i class="plus p2"></i><i class="plus p3"></i>';
  const maps = () => "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent([C.church.name, C.church.addressLine1, C.church.addressLine2].join(", "));
  const cue = s => s.versions.length ? `View Lyrics ${ICON.arrow}` : s.singAlong ? "Lyrics coming soon" : "Special song";
  const songLink = s => `#/songs/${encodeURIComponent(s.id)}`;
  P.cue = cue;
  const PEOPLE = SITE.people || {};
  const who = it => it.person && PEOPLE[it.person];
  const roleLine = p => [p.role, p.church].filter(Boolean).map(esc).join('<i aria-hidden="true"> · </i>');
  const featured = () => SITE.schedule.slice().sort((a, b) => a.displayOrder - b.displayOrder).filter(who);

  /* torn paper edge between a dark and a light section */
  function tear(cls) {
    let seed = 11, d = "M0 40";
    const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let x = 0; x <= 1440; x += 18 + r() * 26) d += `L${x.toFixed(0)} ${(14 + r() * 20 + Math.sin(x / 160) * 6).toFixed(1)}`;
    return `<svg class="tear ${cls || ""}" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true"><path d="${d}L1440 48L0 48Z"/></svg>`;
  }
  P.tear = tear;

  /* cinematic page header with its own picture */
  const head = (title, sub, img, n, edge) => `
    <section class="head" data-head>
      <div class="head-bg" data-par="0.35"><img src="${img}" alt="" width="1400" height="800"></div>
      <canvas class="snow" aria-hidden="true"></canvas>${sparks()}
      <div class="head-in">
        ${eyebrow(n, E.dateText)}
        <h1 tabindex="-1" class="rv split">${split(title)}</h1>
        ${sub ? `<p class="head-sub rv">${esc(sub)}</p>` : ""}
      </div>
      ${edge ? tear() : ""}
    </section>`;

  function countdown() {
    const [y, m, d] = E.dateISO.split("-").map(Number), now = new Date();
    const days = Math.round((new Date(y, m - 1, d) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
    return days > 1 ? `${days} days to go` : days === 1 ? "Tomorrow" : days === 0 ? "Today" : "";
  }

  const marquee = () => {
    const words = E.marquee || [];
    const row = words.map(w => `<span>${esc(w)}</span>${ICON.star}`).join("");
    return `<div class="marquee" aria-hidden="true"><div class="mq">${row}${row}</div></div>`;
  };

  P.home = () => `
    <section class="hero" data-section="Welcome">
      <div class="hero-art" data-par="0.28"><picture><source media="(max-width:700px)" srcset="assets/nativity-sm.webp"><img src="assets/nativity.webp" alt="The Star of Bethlehem shining over the manger" width="1774" height="1524" fetchpriority="high"></picture><i class="glow"></i></div>
      <canvas class="snow" aria-hidden="true"></canvas>${sparks()}
      <div class="hero-in" data-fade>
        <h1 tabindex="-1" aria-label="${esc(E.name)}"><span class="t1">${esc(E.titleTop)}</span><span class="t2">${esc(E.titleScript)}</span><span class="t3">${esc(E.titleBottom)}</span></h1>
        <p class="hero-theme">${esc(E.theme)}</p>
        <div class="hero-when">
          <span class="num">${esc(E.day)}</span>
          <span class="when-t"><b>${esc(E.month)} ${esc(E.year)}</b><span>${esc(E.weekday)}${countdown() ? `<i>${countdown()}</i>` : ""}</span><span>${esc(E.venueName)}, <span class="nb">${esc(E.venueCity)}</span></span></span>
        </div>
        <div class="hero-go"><a class="btn gold" href="#/program">Explore Program</a><a class="btn line" href="#/songs">Sing Together</a></div>
      </div>
      <a class="scroll-cue" href="#word" aria-label="Scroll down"><span>Scroll</span><i></i></a>
    </section>

    <section class="word" id="word" data-section="The Word" data-words>
      <div class="word-in">
        ${eyebrow("01", E.verseRef)}
        <p class="word-t">${esc(E.verse).split(" ").map((w, i, a) => `<span${i >= a.length - 4 ? ' class="g"' : ""}>${w}</span>`).join(" ")}</p>
        <p class="word-ref">${esc(E.verseRef)}</p>
      </div>
    </section>

    <section class="frame" data-section="Welcome" data-frame>
      <div class="frame-in">
        <div class="frame-pic"><img src="assets/nativity.webp" alt="" width="1774" height="1524" loading="lazy"></div>
        <div class="frame-t">
          ${eyebrow("02", "Welcome")}
          <h2>${esc(E.welcomeHeading)}</h2>
          <p>${esc(E.welcome)}</p>
        </div>
      </div>
    </section>

    ${marquee()}

    <section class="invite-sec" data-section="Invitation">
      <img class="garland top" src="assets/garland.webp" alt="" width="2400" height="300" loading="lazy">
      <div class="wrap">
        <div class="card-wrap rv">
          <article class="card" data-tilt>
            <i class="shine"></i><i class="corner c1"></i><i class="corner c2"></i><i class="corner c3"></i><i class="corner c4"></i>
            <p class="card-eb">You are cordially invited</p>
            <h2 class="card-title"><span>${esc(E.titleTop)}</span> <em>${esc(E.titleScript)}</em> <span>${esc(E.titleBottom)}</span></h2>
            <p class="card-theme">${esc(E.theme)}</p>
            <div class="seal" aria-hidden="true">${ICON.star}</div>
            <p class="card-date">${esc(E.weekday)}, ${esc(E.month)} ${esc(E.day)}, ${esc(E.year)}</p>
            <ol class="card-times">${E.anchors.map(a => `<li><b>${esc(a.time.replace(/ (AM|PM)/, ""))}<small>${esc(a.time.match(/AM|PM/) || "")}</small></b><span>${esc(a.title)}</span>${a.timeNote ? `<em>${esc(a.timeNote)}</em>` : ""}</li>`).join("")}</ol>
            <a class="card-where" href="${maps()}" target="_blank" rel="noopener">${ICON.pin}<span><b>${esc(C.church.name)}</b>${esc(C.church.addressLine1)}, ${esc(C.church.addressLine2)}</span><span class="dir">Directions ${ICON.arrow}</span></a>
            <p class="card-line">${esc(E.invitationLine)}</p>
          </article>
        </div>
      </div>
    </section>

    ${featured().length ? `<section class="elders" data-section="${esc(E.peopleEyebrow || "With us")}">
      <div class="wrap">
        <div class="elders-h">${eyebrow("03", E.peopleEyebrow || "With us")}<h2 class="rv split">${split(E.peopleHeading || "Sharing with us")}</h2></div>
        <div class="elders-l">${featured().map((it, i) => { const p = who(it); return `
          <figure class="elder rv" style="--d:${i * 120}ms">
            <div class="elder-pic"><img src="${esc(p.photo)}" alt="${esc(p.name)}" width="720" height="900" loading="lazy"></div>
            <figcaption><span class="elder-part">${ICON[it.category] || ICON.star}${esc(it.title)}</span><b>${esc(p.name)}</b><span class="elder-role">${[p.role, p.church].filter(Boolean).map(x => `<span>${esc(x)}</span>`).join("")}</span></figcaption>
          </figure>`; }).join("")}</div>
      </div>
    </section>` : ""}

    <section class="sing" data-section="Sing" data-drift>
      <p class="giant" aria-hidden="true"><span>Sing</span> <span>Noel</span> <span>Gloria</span></p>
      <div class="wrap sing-in">
        <div class="sing-t">${eyebrow(featured().length ? "04" : "03", "Songs")}<h2 class="rv split">${split("Sing with us")}</h2><p class="rv">Tap a song and the words open, ready to sing. Large text, no zooming.</p><a class="btn gold rv" href="#/songs">All songs</a></div>
        <ol class="sing-l">${DATA.songs.filter(s => s.singAlong || s.versions.length).map((s, i) => `<li class="rv" style="--d:${i * 70}ms"><a href="${songLink(s)}"><small class="n">${s.number ? String(s.number).padStart(2, "0") : ICON.star}</small><span>${esc(s.title)}</span><small>${esc(s.language)}</small>${ICON.arrow}</a></li>`).join("")}</ol>
      </div>
    </section>

    <section class="pray-cta" data-section="Prayer">
      ${tear("down")}
      <div class="wrap">
        <p class="script rv">${esc(E.invitationLine)}</p>
        <p class="rv">Is there something we can pray about with you?</p>
        <a class="btn berry rv" href="#/prayer">Share a prayer request</a>
      </div>
    </section>`;

  P.program = () => head("The Program", "Breakfast, worship, testimonies, carols, and the message of Christmas", "assets/head-bethlehem.webp", "Program") + `
    <div class="prog night">
      <div class="wrap">${DATA.parts.map((p, k) => `
      <section class="part">
        <div class="part-h">${p.anchor ? `<div class="rv"><p class="big-time">${esc(p.anchor.time.replace(/ (AM|PM)/, ""))}<small>${esc(p.anchor.time.match(/AM|PM/) || "")}</small></p><h2>${esc(p.anchor.title)}</h2>${p.anchor.timeNote ? `<span class="a-note">${esc(p.anchor.timeNote)}</span>` : ""}</div>` : ""}</div>
        <ol class="seq" data-fill>${p.items.map(it => {
          const s = it.song;
          const body = `<span class="mark">${ICON[it.category] || ICON.star}</span><span class="it">${s && s.number ? `<span class="it-k">Song ${s.number}</span>` : ""}<span class="it-t">${esc(it.title)}</span>${s && s.subtitle ? `<span class="it-s"${te(s.subtitle)}>${esc(s.subtitle)}</span>` : ""}${it.description ? `<span class="it-s">${esc(it.description)}</span>` : ""}${s && it.category === "carols" ? `<span class="it-s">${esc(s.language)}</span>` : ""}${who(it) ? `<span class="it-who"><img src="${esc(who(it).face)}" alt="" width="240" height="240" loading="lazy"><span><b>${esc(it.participants || who(it).name)}</b><small>${roleLine(who(it))}</small></span></span>` : it.participants ? `<span class="it-p">${esc(it.participants)}</span>` : ""}</span>`;
          return `<li class="rv${s ? " is-song" : ""}${it.category === "message" ? " is-big" : ""}">${s ? `<a href="${songLink(s)}">${body}<span class="cue">${cue(s)}</span></a>` : `<div>${body}</div>`}</li>`;
        }).join("")}</ol>
      </section>`).join("")}
      </div>
    </div>`;

  P.songs = () => head("Songs", "Open a song and sing along", "assets/head-star.webp", "Songs") + `
    <div class="night songs-page">
      <ol class="songs wrap">${DATA.songs.map((s, i) => `
        <li class="rv" style="--d:${i * 60}ms"><a href="${songLink(s)}">
          <span class="s-n">${s.number ? String(s.number).padStart(2, "0") : ICON.star}</span>
          <span class="s-b"><span class="s-t">${esc(s.title)}</span>${s.subtitle ? `<span class="s-s"${te(s.subtitle)}>${esc(s.subtitle)}</span>` : ""}<span class="s-m">${[s.language, s.singAlong ? "" : s.participants].filter(Boolean).map(esc).join('<i aria-hidden="true"> · </i>')}</span></span>
          <span class="cue${s.versions.length ? " on" : ""}">${cue(s)}</span></a></li>`).join("")}</ol>
    </div>`;

  P.prayer = () => head(SITE.form.title, "", "assets/head-stable.webp", "Prayer", true) + `
    <div class="paper"><div class="pray wrap">
      <aside class="pray-side rv">
        <img src="assets/head-stable.webp" alt="" width="887" height="762" loading="lazy">
        <blockquote><p>“${esc(SITE.form.verse)}”</p><cite>${esc(SITE.form.verseRef)}</cite></blockquote>
      </aside>
      <div class="pray-main rv">${FORM.html()}</div>
    </div></div>`;

  P.contact = () => head("Contact", "We are glad you are here", "assets/chapel.webp", "Contact", true) + `
    <div class="paper"><div class="contact wrap">
      <section class="c-church rv">
        ${eyebrow("01", "The Chapel")}
        <img class="c-logo" src="assets/westville-bible-chapel-logo.png" alt="${esc(C.church.name)}" width="683" height="192">
        <h2 class="vh">${esc(C.church.name)}</h2>
        <a class="c-row" href="${maps()}" target="_blank" rel="noopener">${ICON.pin}<span>${esc(C.church.addressLine1)}<br>${esc(C.church.addressLine2)}</span></a>
        <a class="c-row" href="${tel(C.church.phone)}">${ICON.phone}<span>${esc(C.church.phone)}</span></a>
        <p class="c-go"><a class="btn green" href="${maps()}" target="_blank" rel="noopener">Get directions</a><a class="btn line-d" href="${tel(C.church.phone)}">Call the chapel</a></p>
      </section>
      <section class="c-youth rv">
        <i class="plus p1"></i><i class="plus p2"></i>
        <div class="c-youth-t">
          ${eyebrow("02", "Youth")}
          <img class="c-ca" src="assets/christ-ambassadors-emblem.png" alt="" width="266" height="279">
          <h2>${esc(C.youth.name)}</h2>
          <a class="c-row" href="${esc(C.youth.instagramUrl)}" target="_blank" rel="noopener">${ICON.instagram}<span>${esc(C.youth.instagram)}</span></a>
          <a class="c-row" href="${tel(C.youth.phone)}">${ICON.phone}<span>${esc(C.youth.phone)}</span></a>
        </div>
        <figure class="tag-qr" data-tilt>
          <i class="string" aria-hidden="true"></i><i class="hole" aria-hidden="true"></i>
          <figcaption><b>${esc(C.youth.qrHeading)}</b><span>${esc(C.youth.qrLabel)}</span></figcaption>
          <a href="${esc(C.youth.instagramUrl)}" target="_blank" rel="noopener"><img src="${esc(C.youth.qrImage)}" alt="Instagram QR code for ${esc(C.youth.instagram)}" width="790" height="702"></a>
        </figure>
      </section>
    </div></div>`;

  P.missing = () => head("Page not found", "", "assets/head-star.webp", "404") + `<div class="night"><div class="wrap narrow lost"><p class="lede">That page is not here.</p><p><a class="btn gold" href="#/">Back to Home</a></p></div></div>`;
})();
