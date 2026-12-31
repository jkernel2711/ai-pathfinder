/* Neural-network particle background that reacts to the mouse */
(function () {
  const c = document.getElementById('bg'), x = c.getContext('2d');
  let W, H, pts = [], mx = -999, my = -999;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() {
    W = c.width = innerWidth; H = c.height = innerHeight;
    const n = Math.min(110, Math.floor(W * H / 14000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 }));
  }
  addEventListener('resize', size);
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  function frame() {
    x.clearRect(0, 0, W, H);
    for (const p of pts) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy);
      if (d < 140) { p.x += dx / d * 1.2; p.y += dy / d * 1.2; }
    }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { x.strokeStyle = `rgba(120,200,255,${(1 - d / 130) * .22})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); }
      }
      x.fillStyle = 'rgba(198,255,61,.65)'; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill();
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  size(); frame();
})();
