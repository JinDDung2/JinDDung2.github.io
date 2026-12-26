(function () {
  // 그림은 기본 상태가 완성된 모습이고, 화면에 들어올 때만 움직임을 더한다.
  if ('IntersectionObserver' in window) {
    var play = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); play.unobserve(e.target); }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('.visual, .bars, .people').forEach(function (el) { play.observe(el); });

    // 현재 보고 있는 섹션을 메뉴에 표시
    var links = {};
    document.querySelectorAll('[data-spy] a[href*="#"]').forEach(function (a) { links[a.hash.slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
        links[e.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }
  var copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', function () {
      navigator.clipboard.writeText(copy.dataset.copy).then(function () {
        copy.textContent = '복사했어요';
        setTimeout(function () { copy.textContent = '복사'; }, 1800);
      }).catch(function () { copy.textContent = '복사 실패'; });
    });
  }
})();
