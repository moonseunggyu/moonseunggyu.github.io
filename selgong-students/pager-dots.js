/*
 * 모바일 메인 위쪽 "인사 카드 / 오늘의 운세" 좌우 스와이프 칸의 점 표시(원본에 없음).
 * .mRow(가로 스크롤 칸)가 옆으로 움직이면 .mDots 안의 점을 현재 칸에 맞춰 켠다. 점을 누르면 그 칸으로 이동.
 * 화면이 다시 그려져도 되도록 scroll/click은 document에서 받는다.
 */
(function () {
  function slides(row) { return Array.prototype.filter.call(row.children, function (c) { return c.nodeType === 1 && c.offsetWidth > 0 && getComputedStyle(c).position !== 'absolute'; }); }
  function paint(row) {
    var s = slides(row); if (s.length < 2) return;
    var step = s[1].offsetLeft - s[0].offsetLeft || 1;
    var i = Math.max(0, Math.min(s.length - 1, Math.round(row.scrollLeft / step)));
    var dots = row.parentNode.querySelectorAll('.mDots span');
    for (var k = 0; k < dots.length; k++) dots[k].className = k === i ? 'on' : '';
  }
  document.addEventListener('scroll', function (e) {
    var t = e.target; if (t && t.classList && (t.classList.contains('mRow') || t.classList.contains('mPager'))) paint(t);
  }, true);
  document.addEventListener('click', function (e) {
    var d = e.target.closest ? e.target.closest('.mDots span') : null; if (!d) return;
    var box = d.parentNode, row = box.parentNode.querySelector('.mRow, .mPager'); if (!row) return;
    var i = Array.prototype.indexOf.call(box.children, d), s = slides(row);
    if (s[i]) row.scrollTo({ left: s[i].offsetLeft - s[0].offsetLeft, behavior: 'smooth' });
  });
})();
