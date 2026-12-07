// 2D 화면용 「클릭해서 조작」 잠금 — iframe 안에서만 켠다.
// 잠긴 동안 투명 막이 위에 있어 휠·손가락 스크롤이 부모 페이지로 넘어간다.
(function () {
  var embedded; try { embedded = window.self !== window.top; } catch (e) { embedded = true; }
  if (!embedded) return;
  var css = document.createElement('style');
  css.textContent =
    '#gate-lite{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center;padding-bottom:28px;background:transparent;border:0;cursor:pointer;font-family:inherit}' +
    '#gate-lite span{padding:8px 16px;border-radius:20px;background:rgba(11,16,32,.85);border:1px solid rgba(167,139,250,.45);color:#c4b5fd;font-size:12px;backdrop-filter:blur(8px)}' +
    '#gate-lite.off{display:none}';
  document.head.appendChild(css);
  var b = document.createElement('button');
  b.id = 'gate-lite'; b.type = 'button';
  b.innerHTML = '<span>' + (document.body.dataset.gateText || '클릭하면 직접 조작할 수 있습니다') + '</span>';
  b.addEventListener('click', function () { b.classList.add('off'); });
  document.body.appendChild(b);
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') b.classList.remove('off'); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { if (es[0].intersectionRatio < 0.25) b.classList.remove('off'); },
      { threshold: [0, 0.25] }).observe(document.documentElement);
  }
})();
