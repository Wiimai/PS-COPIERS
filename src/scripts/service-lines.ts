function dibujar(ctx: CanvasRenderingContext2D, t: number) {
  const {width:w,height:h}=ctx.canvas;
  ctx.setTransform(w/1920,0,0,h/436,0,0);
  ctx.clearRect(0,0,1920,436);
  const tinta=ctx.createLinearGradient(800,0,1930,0);
  for(const [x,c] of [[0,'#ac83e125'],[.27,'#bb8df58a'],[.42,'#d6affffe'],[.53,'#ceabffdc'],[.77,'#b48bef72'],[1,'#b087ea38']] as const) tinta.addColorStop(x,c);
  ctx.strokeStyle=tinta;
  const tau=Math.PI*2;
  // Sólo se traza la cara visible del giro. Los dos perfiles exteriores y el cruce son fijos.
  const perfil=(d: number, u: number)=> {
    const a=328+d*(-.159+(d<0?.00018:.00043)*d);
    const b=328+d*(-1.17+.00128*d);
    return a+(b-a)*u;
  };
  const paso=tau/32;
  const fase=(t*32%1)*paso;
  for(let i=-2;i<=28;i++){
    const borde=i<0;
    ctx.lineWidth=borde?1:1.27;
    ctx.globalAlpha=borde?.44:1;
    ctx.beginPath();
    let iniciado=false;
    for(let d=-516;d<=648;d+=4){
      const ang=fase+(i-6)*paso+1.06*Math.sin(d/425);
      if(!borde && (ang<=0 || ang>=Math.PI)) continue;
      const u=borde?i+2:.5+Math.asin(.985*Math.cos(ang))/(2*Math.asin(.985));
      const y=perfil(d,u);
      const x=1276+d;
      if(!iniciado){ctx.moveTo(x,y);iniciado=true;}
      else ctx.lineTo(x,y);
    }
    if(!iniciado) continue;
    if(!borde){
      const grad=ctx.createLinearGradient(800,0,1924,0);
      for(let k=0;k<=64;k++){
        const x=k/64,d=800+1124*x-1276;
        const z=Math.sin(fase+(i-6)*paso+1.06*Math.sin(d/425));
        const f=Math.min(1,Math.max(0,z/.19));
        const a=f*f*(3-2*f)*(.45+.375*z)*(.17+.83*Math.exp(-Math.pow((d-40)/335,2)));
        grad.addColorStop(x,'rgba(203,164,255,'+a+')');
      }
      ctx.strokeStyle=grad;
    }
    ctx.stroke();
  }
  ctx.save();ctx.translate(1276,328);ctx.rotate(-.43);ctx.scale(1,.34);
  for(const r of [37,10]){
    const g=ctx.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,r===10?'#fff9ff':'#dcabffab');g.addColorStop(1,'#b383ff00');
    ctx.fillStyle=g;ctx.fillRect(-r,-r,2*r,2*r);
  }
  ctx.restore();
}

class ServiceLines extends HTMLElement {
  private stop?: () => void;

  connectedCallback() {
    const canvas = this.querySelector('canvas')!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const duration = 48000;
    let frame = 0, last = 0, phase = 0, visible = false;

    const loop = (now: number) => {
      if (last && now > last) {
        phase = (phase + Math.min(50, now - last) / duration) % 1;
        dibujar(ctx, phase);
      }
      last = now;
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(loop);
    };
    const size = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      dibujar(ctx, phase);
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      sync();
    });
    size.observe(canvas);
    view.observe(this);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    this.stop = () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
    };
  }

  disconnectedCallback() { this.stop?.(); }
}

if (!customElements.get('ps-lineas')) customElements.define('ps-lineas', ServiceLines);
