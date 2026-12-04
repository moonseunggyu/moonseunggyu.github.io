/*
 * 화면이 '조립되는' 모습 감추기
 * 이 화면들은 브라우저에서 런타임(support.js)이 틀을 읽어 그린다. 그 사이 빈 화면 → 한꺼번에 등장 → 글꼴 교체로 글자·상자가 밀리는 모습이 보였다.
 * - 그리기와 글꼴(Pretendard) 준비가 끝날 때까지 본문을 투명하게 두었다가 0.15초 동안 살짝 나타나게 한다.
 * - 아무리 늦어도 1.5초 뒤에는 무조건 보여 준다(스크립트 오류·느린 네트워크 대비).
 * - <head>에서 support.js보다 먼저 불러야 한다. 글꼴 미리 받기(<link rel="preload">)와 @font-face의 font-display:block은 각 화면에 있다.
 */
(function () {
  var de = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var st = document.createElement('style');
  st.textContent = 'html.pgWait body{opacity:0}' + (reduce ? '' : 'body{transition:opacity .15s ease-out}');
  (document.head || de).appendChild(st);
  de.classList.add('pgWait');
  var done = false;
  function show() {
    if (done) return;
    done = true;
    requestAnimationFrame(function () { de.classList.remove('pgWait'); });
  }
  setTimeout(show, 1500);
  var t0 = Date.now();
  (function wait() {
    if (done) return;
    // 런타임이 그린 화면(#dc-root 안의 header)이 생기면 글꼴을 기다렸다가 보여 준다.
    var root = document.getElementById('dc-root');
    if (root && root.querySelector('header')) {
      var ready = document.fonts && document.fonts.load ? document.fonts.load('16px Pretendard').then(function () { return document.fonts.ready; }) : null;
      if (ready) ready.then(show, show); else show();
      return;
    }
    if (Date.now() - t0 < 1500) requestAnimationFrame(wait);
  })();
  // 뒤로 가기로 돌아왔을 때(bfcache)는 바로 보이게
  window.addEventListener('pageshow', function (e) { if (e.persisted) { done = true; de.classList.remove('pgWait'); } });
})();
