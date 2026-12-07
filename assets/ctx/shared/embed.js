// 사이트 삽입용 공통 동작 — 두 3D 화면이 함께 쓴다.
// 1) iframe 안에서는 클릭 전까지 조작을 막아 페이지 스크롤을 빼앗지 않는다
// 2) 화면 밖이거나 탭이 숨겨지면 그리기를 멈춘다
// 3) WebGL 이 없으면 정지 이미지로 대신한다

export const isEmbedded = (() => { try { return window.self !== window.top; } catch { return true; } })();
export const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

export function showFallback(imgSrc, alt) {
  document.body.classList.add('no-webgl');
  const box = document.createElement('div');
  box.className = 'fallback';
  box.innerHTML = `<img src="${imgSrc}" alt="${alt}"><p>이 브라우저에서는 3D 화면을 띄울 수 없어 정지 화면으로 보여 드립니다.</p>`;
  document.body.appendChild(box);
}

// 폰트가 늦게 오면 캔버스 글자가 기본 글꼴로 박힌다 — 최대 1.5초 기다린다
export function fontsReady(ms = 1500) {
  if (!document.fonts || !document.fonts.ready) return Promise.resolve();
  return Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, ms))]);
}

// iframe 안일 때만 「클릭해서 조작」 막을 씌운다. 단독 페이지는 처음부터 조작 가능.
export function setupGate(controls, canvas, onActivate) {
  const gate = document.getElementById('gate');
  if (!isEmbedded) { if (gate) gate.remove(); onActivate && onActivate(); return { active: () => true }; }
  let on = false;
  const set = (v) => {
    on = v;
    controls.enabled = v;
    canvas.style.touchAction = v ? 'none' : 'pan-y';
    document.body.classList.toggle('gated', !v);
    if (v && onActivate) onActivate();
  };
  set(false);
  gate.addEventListener('click', () => set(true));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  // 화면 밖으로 충분히 나가면 다시 잠근다(모바일에서 손가락 스크롤이 갇히지 않게)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { if (es[0].intersectionRatio < 0.25 && on) set(false); },
      { threshold: [0, 0.25] }).observe(document.documentElement);
  }
  return { active: () => on };
}

// 보이는 동안만 그린다
export function setupVisibility(onChange) {
  let inView = true, tabOn = !document.hidden;
  const emit = () => onChange(inView && tabOn);
  document.addEventListener('visibilitychange', () => { tabOn = !document.hidden; emit(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; emit(); },
      { threshold: 0 }).observe(document.documentElement);
  }
  emit();
}

// 캔버스 기준 포인터 좌표(-1~1)
export function toNdc(e, canvas, out) {
  const r = canvas.getBoundingClientRect();
  out.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  out.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  return out;
}
