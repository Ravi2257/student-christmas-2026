/* Gentle snow and gold motes for the Home page. Stops when hidden, off screen,
   or when the visitor prefers reduced motion. */
(function () {
  let stop = () => {};
  window.SNOW = {
    stop: () => stop(),
    start(canvas) {
      stop();
      if (!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const ctx = canvas.getContext("2d");
      let W, H, raf = 0, seen = true, flakes = [], last = 0;
      const size = () => {
        const d = Math.min(devicePixelRatio || 1, 2);
        W = canvas.clientWidth; H = canvas.clientHeight;
        canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
        const n = W < 700 ? 34 : 70;
        flakes = Array.from({ length: n }, (_, i) => ({
          x: Math.random() * W, y: Math.random() * H, gold: i % 6 === 0,
          r: .6 + Math.random() * 1.7, v: 9 + Math.random() * 20, p: Math.random() * 6.28, a: .25 + Math.random() * .5
        }));
      };
      const tick = t => {
        const dt = Math.min((t - last) / 1000, .05); last = t;
        ctx.clearRect(0, 0, W, H);
        for (const f of flakes) {
          f.p += dt * .7; f.y += (f.gold ? -f.v * .35 : f.v) * dt; f.x += Math.sin(f.p) * 8 * dt;
          if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
          if (f.y < -5) { f.y = H + 3; f.x = Math.random() * W; }
          ctx.globalAlpha = f.gold ? f.a * (.6 + .4 * Math.sin(f.p * 2)) : f.a;
          ctx.fillStyle = f.gold ? "#f0cf8a" : "#fffaf0";
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.29); ctx.fill();
        }
        raf = requestAnimationFrame(tick);
      };
      const run = () => { cancelAnimationFrame(raf); if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
      const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; run(); });
      size(); io.observe(canvas);
      addEventListener("resize", size); document.addEventListener("visibilitychange", run);
      stop = () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", size); document.removeEventListener("visibilitychange", run); stop = () => {}; };
    }
  };
})();