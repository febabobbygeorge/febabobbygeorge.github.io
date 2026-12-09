(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const icon = toggle.querySelector('.theme-icon');
  const saved = localStorage.getItem('fbg-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  function setTheme(theme) {
    root.dataset.theme = theme;
    icon.textContent = theme === 'dark' ? '☀' : '☾';
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#090e1b' : '#f5f6fb';
    localStorage.setItem('fbg-theme', theme);
  }
  setTheme(saved || (prefersDark ? 'dark' : 'light'));
  toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const menuButton = document.getElementById('menuToggle');
  const menu = document.getElementById('mobileMenu');
  menuButton.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuButton.textContent = open ? '×' : '☰';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.remove('open'); menuButton.setAttribute('aria-expanded','false'); menuButton.textContent='☰';
  }));

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = `${Math.min((i % 4) * 65, 195)}ms`; observer.observe(el); });
  document.getElementById('year').textContent = new Date().getFullYear();

  // Ambient, pointer-reactive blue / violet ribbon field. It remains behind content.
  const canvas = document.getElementById('ribbon-canvas');
  const ctx = canvas.getContext('2d', { alpha: true });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, dpr = 1, pointer = { x: .52, y: .42, tx: .52, ty: .42 }, raf = 0, t = 0;
  function resize() { dpr = Math.min(devicePixelRatio || 1, 1.5); w = innerWidth; h = innerHeight; canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr); ctx.setTransform(dpr,0,0,dpr,0,0); }
  function move(e) { pointer.tx = e.clientX / w; pointer.ty = e.clientY / h; }
  addEventListener('resize', resize, { passive:true }); addEventListener('pointermove', move, { passive:true }); resize();
  function draw() {
    if (document.hidden) { raf = requestAnimationFrame(draw); return; }
    t += reduceMotion ? 0 : .0035;
    pointer.x += (pointer.tx-pointer.x)*.025; pointer.y += (pointer.ty-pointer.y)*.025;
    ctx.clearRect(0,0,w,h);
    const dark = root.dataset.theme === 'dark';
    const baseAlpha = dark ? .22 : .16;
    const bands = 5;
    for (let b=0;b<bands;b++) {
      const phase = t + b*.58;
      const yBase = h*(.19 + b*.145) + Math.sin(phase*.7)*h*.045;
      const grad = ctx.createLinearGradient(0,yBase,w,yBase+h*.1);
      grad.addColorStop(0, `rgba(50,185,255,0)`);
      grad.addColorStop(.24, `rgba(57,190,255,${baseAlpha*.72})`);
      grad.addColorStop(.53, `rgba(112,119,255,${baseAlpha})`);
      grad.addColorStop(.78, `rgba(139,115,255,${baseAlpha*.72})`);
      grad.addColorStop(1, `rgba(60,190,255,0)`);
      ctx.beginPath();
      for (let x=-30;x<=w+30;x+=18) {
        const nx=x/w;
        const influence=Math.exp(-Math.pow((nx-pointer.x)*2.2,2))*Math.exp(-Math.pow((yBase/h-pointer.y)*2.4,2));
        const wave=Math.sin(nx*5.4+phase+b*.4)*h*.035 + Math.sin(nx*10.2-phase*1.4)*h*.012;
        const pull=(pointer.y-yBase/h)*h*.11*influence;
        const y=yBase+wave+pull;
        if(x===-30)ctx.moveTo(x,y);else ctx.lineTo(x,y);
      }
      ctx.strokeStyle=grad;ctx.lineWidth=dark?13:11;ctx.lineCap='round';ctx.shadowBlur=22;ctx.shadowColor=dark?'rgba(65,160,255,.28)':'rgba(65,160,255,.18)';ctx.stroke();
      ctx.shadowBlur=0;
      ctx.lineWidth=1.2;ctx.strokeStyle=dark?'rgba(134,207,255,.17)':'rgba(48,139,230,.13)';ctx.stroke();
    }
    raf=requestAnimationFrame(draw);
  }
  if(!reduceMotion) draw();
  else { draw(); cancelAnimationFrame(raf); }
  document.addEventListener('visibilitychange', () => { if(!document.hidden && !reduceMotion) { cancelAnimationFrame(raf); draw(); } });
})();
