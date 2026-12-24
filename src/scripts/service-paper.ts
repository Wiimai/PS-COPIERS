function hojas(ctx: CanvasRenderingContext2D, t: number) {
  const s = ctx.canvas.width / 144;
  ctx.setTransform(s, 0, 0, ctx.canvas.height / 104, 0, 0);
  ctx.clearRect(0, 0, 144, 104);
  const smooth = (x: number) => {
    x = Math.max(0, Math.min(1, x));
    return x * x * (3 - 2 * x);
  };
  function forma(j: 0 | 1 | 2) {
    const base = 38 + j * 12;
    const inicio = ([0.32, 0.49, 0.68] as const)[j],
      fin = ([1.62, 1.44, 1.25] as const)[j];
    const subir = smooth((t - inicio) / ([1.23, 0.94, 0.62] as const)[j]);
    const caer = (t - fin) / ([0.68, 0.61, 0.56] as const)[j];
    const a = ([0.63, 0.5, 0.36] as const)[j],
      n = 80;
    // Integrar la inclinación a lo largo del papel. La punta sigue plana.
    const dir = -0.22,
      co = Math.cos(dir),
      si = Math.sin(dir);
    const dx = [0],
      z = [0],
      v = [];
    for (let i = 0; i < n; i++) {
      const r = (i + 0.5) / n;
      const levantar = smooth(
        (t - inicio - 0.21 * (1 - r)) / ([1.16, 0.9, 0.57] as const)[j],
      );
      const bajar = smooth((caer - 0.16 * r) / 0.84);
      const ang =
        a * levantar * (1 - bajar) * smooth((r - 0.32 * (1 - subir)) / 0.83);
      dx.push(dx[i]! + 1 - Math.cos(ang));
      z.push(z[i]! + Math.sin(ang));
      v.push(ang);
    }
    const p = new Path2D();
    function punto(x: number, y: number, primero: boolean) {
      const u = Math.max(0, Math.min(n - 1, (x - 63) * co + y * si));
      const i = Math.floor(u),
        f = u - i;
      const acorta = dx[i]! * (1 - f) + dx[i + 1]! * f;
      const altura = z[i]! * (1 - f) + z[i + 1]! * f;
      p[primero ? 'moveTo' : 'lineTo'](
        x - co * acorta,
        base + 0.37 * (y - si * acorta) - 0.93 * altura,
      );
    }
    const bordes = [
      [12, 0],
      [74, -62],
      [132, -3],
      [84, 65],
      [12, 0],
    ] as const;
    for (let i = 0; i < 4; i++) {
      const [x, y] = bordes[i]!,
        [u, w] = bordes[i + 1]!;
      for (let q = 0; q < 48; q++)
        punto(x + ((u - x) * q) / 48, y + ((w - y) * q) / 48, !i && !q);
    }
    p.closePath();
    return { p, base, alto: z[68]!, angulo: v[60]! };
  }
  const capas = ([0, 1, 2] as const).map(forma);
  for (let j = 2; j >= 0; j--) {
    const { p, base, alto, angulo } = capas[j]!;
    const gap = Math.max(0, alto - (capas[j + 1]?.alto || 0));
    ctx.save();
    const g = ctx.createLinearGradient(62, base - 23, 72, base + 24);
    ['#c39af7', '#e3ceff', '#f8f3ff', '#ffffff'].forEach((c, i) =>
      g.addColorStop([0, 0.48, 0.9, 1][i]!, c),
    );
    ctx.fillStyle = g;
    ctx.shadowColor = j === 2 ? 'rgba(65,18,125,.31)' : 'rgba(86,28,158,.54)';
    ctx.shadowOffsetX = 1.7 * s;
    ctx.shadowOffsetY = (6 + gap * 0.09) * s;
    ctx.shadowBlur = (5.8 + gap * 0.19) * s;
    ctx.fill(p);
    ctx.restore();
    const tint = ctx.createLinearGradient(12, 0, 132, 0);
    tint.addColorStop(0, '#b98aea89');
    tint.addColorStop(0.59, '#dec3ff00');
    tint.addColorStop(1, '#ba8aed40');
    ctx.fillStyle = tint;
    ctx.fill(p);
    if (angulo > 0) {
      const luz = ctx.createLinearGradient(63, base, 113, base - 30);
      luz.addColorStop(0, '#7641b800');
      luz.addColorStop(0.43, '#9163ca42');
      luz.addColorStop(0.83, '#ffffff88');
      luz.addColorStop(1, '#f4eaffaa');
      ctx.globalAlpha = angulo * 1.35;
      ctx.fillStyle = luz;
      ctx.fill(p);
      ctx.globalAlpha = 1;
    }
    ctx.lineWidth = 0.38;
    ctx.strokeStyle = '#ffffffad';
    ctx.stroke(p);
  }
}

class ServicePaper extends HTMLElement {
  private stop?: () => void;
  connectedCallback() {
    const ctx = this.querySelector('canvas')?.getContext('2d');
    if (!ctx) return;
    const reducir = matchMedia('(prefers-reduced-motion: reduce)');
    let id = 0,
      visible = false,
      prev = 0,
      t = 0;
    const tick = (now: number) => {
      const ciclo = 6;
      const antes = t;
      t = (t + Math.min(0.05, prev ? (now - prev) / 1000 : 0)) % ciclo;
      prev = now;
      if (t < 2.85 || antes < 2.85) hojas(ctx, t);
      id = requestAnimationFrame(tick);
    };
    const sync = () => {
      cancelAnimationFrame(id);
      prev = 0;
      if (reducir.matches) {
        t = 0;
        hojas(ctx, 0);
      } else if (visible && !document.hidden) id = requestAnimationFrame(tick);
    };
    const obs = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
      sync();
    });
    obs.observe(this);
    hojas(ctx, 0);
    reducir.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    this.stop = () => {
      cancelAnimationFrame(id);
      obs.disconnect();
      reducir.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }
  disconnectedCallback() {
    this.stop?.();
  }
}
if (!customElements.get('ps-hojas'))
  customElements.define('ps-hojas', ServicePaper);
