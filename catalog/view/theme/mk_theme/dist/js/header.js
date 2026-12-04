// New header: compact sticky bar on scroll, phone drawer menu with sub-menu toggles, account menu.
(function () {
  var header = document.querySelector('.rd-header');
  if (!header) return;
  var body = document.body;

  function setMenu(open) {
    body.classList.toggle('rd-menu-open', open);
    header.querySelector('.rd-burger').setAttribute('aria-expanded', open);
  }
  header.querySelector('.rd-burger').addEventListener('click', function () { setMenu(true); });
  header.querySelector('.rd-menu__close').addEventListener('click', function () { setMenu(false); });
  header.querySelector('.rd-menu-overlay').addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); acc.classList.remove('is-open'); } });

  [].forEach.call(header.querySelectorAll('.rd-dd-toggle'), function (btn) {
    btn.addEventListener('click', function () {
      var li = btn.parentNode;
      li.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', li.classList.contains('is-open'));
    });
  });

  var acc = header.querySelector('.rd-acc');
  acc.querySelector('.rd-icon').addEventListener('click', function (e) { e.stopPropagation(); acc.classList.toggle('is-open'); });
  document.addEventListener('click', function (e) { if (!acc.contains(e.target)) acc.classList.remove('is-open'); });

  // language / currency pickers: open on click (the forms submit through common.js)
  [].forEach.call(header.querySelectorAll('.rd-pick'), function (p) {
    p.querySelector('.setting-anchor').addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !p.classList.contains('is-open');
      [].forEach.call(header.querySelectorAll('.rd-pick'), function (o) { o.classList.remove('is-open'); });
      p.classList.toggle('is-open', open);
    });
  });
  document.addEventListener('click', function () {
    [].forEach.call(header.querySelectorAll('.rd-pick'), function (o) { o.classList.remove('is-open'); });
  });

  // past the utility bar + menu: only the logo/search/icons row stays (like the reference), menu slides away
  var ticking = false;
  function onScroll() {
    header.classList.toggle('is-stuck', window.scrollY > header.offsetHeight);
    ticking = false;
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
})();
