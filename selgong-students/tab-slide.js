/*
 * 상단 메뉴 선택 박스 미끄러짐 (SlideTabs 참고, 모양은 원본 사각 박스 그대로 · 둥글게 하지 않음)
 * 원본은 메뉴마다 다른 화면이라, 누르면 새 화면에서 흰 반투명 박스가 새 자리에 바로 찍혀 끊겨 보인다.
 * 이 스크립트는 현재 메뉴의 박스(배경 rgba(255,255,255,.16))를 따로 떼어 낸 박스 하나로 바꾸고,
 * - 다른 메뉴를 누르면 박스가 그 메뉴까지 옆으로 부드럽게 미끄러진 뒤(0.3초) 화면을 넘긴다. 마우스를 올리기만 해서는 움직이지 않는다.
 * 스크립트가 안 돌면 원본 모양이 그대로 남는다. Ctrl/Cmd/Shift 클릭은 기본 동작, 움직임 줄이기 설정이면 바로 이동.
 */
(function () {
  var DUR = 300, EASE = 'cubic-bezier(.4,0,.2,1)';
  function init(nav) {
    if (nav.__ts) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
    // 현재 메뉴 = 반투명 흰 배경이 있는 링크. 브라우저는 .16을 "0.16"으로 바꿔 적으므로 둘 다 받는다.
    var cur = links.filter(function (a) { return /255,\s*255,\s*255,\s*0?\.16/.test(a.style.background || a.getAttribute('style') || ''); })[0];
    if (!cur) return;
    nav.__ts = true;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var box = document.createElement('span');
    box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:absolute;left:0;top:0;bottom:0;pointer-events:none;z-index:0;background:' + (cur.style.background || 'rgba(255,255,255,.16)') + ';will-change:transform,width';
    if (getComputedStyle(nav).position === 'static') nav.style.position = 'relative';
    links.forEach(function (a) { a.style.position = 'relative'; a.style.zIndex = '1'; });
    var at = null;
    var place = function (a) { at = a; box.style.width = a.offsetWidth + 'px'; box.style.transform = 'translateX(' + a.offsetLeft + 'px)'; };
    place(cur);
    nav.appendChild(box);
    cur.style.background = 'transparent';
    // 처음 자리는 움직임 없이, 그다음부터 부드럽게
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (!reduce) box.style.transition = 'transform ' + DUR + 'ms ' + EASE + ', width ' + DUR + 'ms ' + EASE;
    }); });
    var going = false;
    links.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || reduce) return;
        if (a === cur) return; // 같은 메뉴(하위 화면에서 누름)는 박스가 그대로라 바로 이동
        e.preventDefault();
        if (going) return;
        going = true;
        var wait = DUR;
        place(a);
        setTimeout(function () { location.href = a.href; }, wait);
      });
    });
    // 글꼴이 늦게 들어오면 자리 다시 맞추기, 뒤로 가기로 돌아오면 제자리로
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!going) place(at || cur); });
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      going = false;
      var t = box.style.transition; box.style.transition = 'none'; place(cur);
      requestAnimationFrame(function () { requestAnimationFrame(function () { box.style.transition = t; }); });
    });
  }
  function boot() {
    var tries = 0;
    (function find() {
      var nav = document.querySelector('header nav[aria-label="주 메뉴"]');
      if (nav && nav.querySelector('a') && nav.offsetWidth > 0) init(nav);
      else if (tries++ < 600) requestAnimationFrame(find);
    })();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
