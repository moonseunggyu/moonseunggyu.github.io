/*
 * 내 칭호 칩 동기화 (원본에 없는 추가 기능, 305 칩 구조 기준)
 * 나의 배지에서 칭호를 '저장하기'로 장착하면 localStorage('selgong.title')에 이름과 모양(TC 값: 색·꼴·패딩·링)을 남기고,
 * 모든 화면의 내 칭호 칩(data-mytitle 속성이 붙은 칩: 상단 프로필 버튼, 나의 출결 인사 카드, 학습 랭킹 내 순위)을 그 모양으로 바꾼다.
 * 칩 크기는 나의 배지 카드(높이 30px) 기준 값을 칩 높이에 맞춰 비례 축소한다. 저장값이 없으면 마크업 그대로(새싹 학습러).
 * 런타임이 화면을 다 그린 뒤에 칩이 생기므로 MutationObserver로 기다리고, 다시 그려져 원래 모양으로 돌아가면 한 번 더 적용한다.
 */
(function () {
  var KEY = 'selgong.title';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function scale(str, k) { return String(str).replace(/(\d+(?:\.\d+)?)px/g, function (m, n) { return (Math.round(n * k * 100) / 100) + 'px'; }); }
  var busy = false;
  function apply() {
    var d = load();
    if (!d || !d.name || !d.s) return;
    var s = d.s;
    var chips = document.querySelectorAll('[data-mytitle]');
    busy = true;
    try {
      Array.prototype.forEach.call(chips, function (outer) {
        var inner = outer.firstElementChild;
        if (!inner) return;
        if (outer.getAttribute('data-applied') === d.name) return;
        var h = parseFloat(outer.style.height) || 22, k = h / 30;
        outer.style.position = 'relative';
        outer.style.padding = s.pad ? scale(s.pad, k) : '1px';
        outer.style.background = s.outer;
        outer.style.borderRadius = s.rad;
        outer.style.clipPath = scale(s.clip, k);
        inner.style.padding = '0 ' + scale(s.padr, k) + ' 0 ' + scale(s.padl, k);
        inner.style.borderRadius = s.rad;
        inner.style.color = s.ink;
        inner.style.background = s.fill;
        inner.style.boxShadow = s.shadow;
        inner.style.clipPath = scale(s.clipIn, k);
        // 글자(React가 만든 글 노드)는 값만 바꾼다. 별·링은 따로 덧붙이고 다시 적용할 땐 지운다.
        var t = null;
        for (var i = 0; i < inner.childNodes.length; i++) if (inner.childNodes[i].nodeType === 3) { t = inner.childNodes[i]; break; }
        if (t) t.nodeValue = d.name; else inner.appendChild(document.createTextNode(d.name));
        Array.prototype.slice.call(outer.querySelectorAll('[data-tc-extra]')).forEach(function (n) { n.remove(); });
        if (s.rare) {
          var w = Math.round(10 * k * 10) / 10, hh = Math.round(16 * k * 10) / 10;
          var ns = 'http://www.w3.org/2000/svg';
          var svg = document.createElementNS(ns, 'svg');
          svg.setAttribute('width', w); svg.setAttribute('height', hh); svg.setAttribute('viewBox', '3.0 0 9.9 16.0');
          svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('data-tc-extra', '1');
          svg.style.cssText = 'display:block;flex:none';
          var p = document.createElementNS(ns, 'path');
          p.setAttribute('d', 'M8.0 0.0Q8.64 7.36 12.96 8.0Q8.64 8.64 8.0 16.0Q7.36 8.64 3.04 8.0Q7.36 7.36 8.0 0.0Z');
          p.setAttribute('fill', s.ink);
          svg.appendChild(p);
          inner.insertBefore(svg, inner.firstChild);
        }
        if (s.hasRing) {
          var r = document.createElement('span');
          r.setAttribute('aria-hidden', 'true'); r.setAttribute('data-tc-extra', '1');
          r.style.cssText = 'position:absolute;inset:0;pointer-events:none;background:' + s.ringCol + ';clip-path:' + scale(s.ring, k);
          outer.appendChild(r);
        }
        outer.setAttribute('data-applied', d.name);
      });
    } finally { busy = false; }
  }
  var timer = null;
  function soon() { if (busy || timer) return; timer = setTimeout(function () { timer = null; apply(); }, 0); }
  function start() {
    apply();
    new MutationObserver(soon).observe(document.documentElement, { childList: true, subtree: true });
  }
  window.addEventListener('selgong-title', function () {
    Array.prototype.forEach.call(document.querySelectorAll('[data-mytitle]'), function (o) { o.removeAttribute('data-applied'); });
    apply();
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) window.dispatchEvent(new Event('selgong-title')); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
