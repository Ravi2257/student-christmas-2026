/* Scroll-linked motion: parallax, the verse that lights up word by word,
   the picture frame that opens to full screen, the drifting giant words,
   the timeline that fills, and the tilting invitation card.
   One scroll listener, one requestAnimationFrame per frame, transforms only.
   Everything here is skipped when the visitor prefers reduced motion. */
(function () {
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let jobs = [], queued = false, offTilt = [];

  function frame() {
    queued = false;
    const vh = innerHeight;
    for (const j of jobs) j(vh);
  }
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);

  /* progress 0..1 of a tall section scrolling past its sticky child */
  const through = (el, vh) => { const r = el.getBoundingClientRect(); return clamp(-r.top / Math.max(1, r.height - vh)); };

  window.MOTION = {
    mount(root) {
      jobs = []; offTilt.forEach(f => f()); offTilt = [];
      const still = calm.matches;
      document.documentElement.classList.toggle("still", still);

      // words of the verse
      root.querySelectorAll("[data-words]").forEach(sec => {
        const words = [...sec.querySelectorAll(".word-t span")];
        if (still) { words.forEach(w => w.classList.add("lit")); return; }
        jobs.push(vh => {
          const p = through(sec, vh), n = Math.round(clamp(p * 1.25) * words.length);
          words.forEach((w, i) => w.classList.toggle("lit", i < n));
          sec.style.setProperty("--p", p.toFixed(3));
        });
      });

      // picture that opens to the full screen
      root.querySelectorAll("[data-frame]").forEach(sec => {
        if (still) { sec.style.setProperty("--p", 1); return; }
        jobs.push(vh => sec.style.setProperty("--p", clamp(through(sec, vh) * 1.6).toFixed(3)));
      });

      if (still) return;

      // parallax pictures
      root.querySelectorAll("[data-par]").forEach(el => {
        const k = parseFloat(el.dataset.par) || .3, host = el.parentElement;
        jobs.push(vh => {
          const r = host.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          el.style.transform = `translate3d(0,${(-r.top * k).toFixed(1)}px,0)`;
        });
      });
      // hero text drifts up and fades as you leave
      root.querySelectorAll("[data-fade]").forEach(el => jobs.push(vh => {
        const y = scrollY; if (y > vh * 1.2) return;
        el.style.transform = `translate3d(0,${(-y * .18).toFixed(1)}px,0)`;
        el.style.opacity = clamp(1 - y / (vh * .75)).toFixed(3);
      }));
      // giant words slide sideways
      root.querySelectorAll("[data-drift]").forEach(sec => {
        const g = sec.querySelector(".giant");
        jobs.push(vh => {
          const r = sec.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
          g.style.transform = `translate3d(${(((r.top + r.height / 2) - vh / 2) * .45).toFixed(1)}px,0,0)`;
        });
      });
      // the timeline line fills as you read
      root.querySelectorAll("[data-fill]").forEach(ol => jobs.push(vh => {
        const r = ol.getBoundingClientRect();
        ol.style.setProperty("--fill", clamp((vh * .62 - r.top) / r.height).toFixed(3));
      }));
      // page header picture zooms slightly as it leaves
      root.querySelectorAll("[data-head]").forEach(h => jobs.push(vh => {
        const r = h.getBoundingClientRect(); if (r.bottom < 0) return;
        h.style.setProperty("--h", clamp(-r.top / r.height).toFixed(3));
      }));

      // cards that tilt toward the pointer
      if (fine.matches) root.querySelectorAll("[data-tilt]").forEach(card => {
        const move = e => {
          const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          card.style.transform = `perspective(1100px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
          card.style.setProperty("--mx", ((x + .5) * 100).toFixed(1) + "%"); card.style.setProperty("--my", ((y + .5) * 100).toFixed(1) + "%");
        };
        const leave = () => { card.style.transform = ""; };
        card.addEventListener("pointermove", move); card.addEventListener("pointerleave", leave);
        offTilt.push(() => { card.removeEventListener("pointermove", move); card.removeEventListener("pointerleave", leave); });
      });
      ask();
    }
  };

  /* Curtain between pages: an emerald panel with a gold star sweeps up and away */
  const curtain = document.createElement("div");
  curtain.className = "curtain"; curtain.setAttribute("aria-hidden", "true");
  curtain.innerHTML = '<i class="c-glow"></i>' + ICON.star + '<i class="c-line"></i>';
  document.body.appendChild(curtain);
  let busy = null;
  MOTION.swap = draw => {
    if (calm.matches || document.hidden) { draw(); return; }
    if (busy) { clearTimeout(busy); curtain.className = "curtain"; }
    curtain.className = "curtain cover";
    busy = setTimeout(() => {
      draw();
      curtain.className = "curtain cover away";
      busy = setTimeout(() => { curtain.className = "curtain"; busy = null; }, 760);
    }, 520);
  };
})();
