// Redesigned homepage: hero slider, product/reel rails, offers-by-budget tabs. Swiper 6 (already on the page).
(function () {
  if (!window.Swiper) return;
  var hero = document.querySelector('.rd-hero');
  if (hero) {
    var cur = hero.querySelector('.rd-hero__cur');
    new Swiper(hero.querySelector('.swiper-container'), {
      loop: true, speed: 700, autoplay: { delay: 6000, disableOnInteraction: false },
      pagination: { el: hero.querySelector('.rd-hero__dots'), clickable: true },
      navigation: { nextEl: hero.querySelector('.rd-next'), prevEl: hero.querySelector('.rd-prev') },
      on: { slideChange: function (s) { if (cur) cur.textContent = ('0' + (s.realIndex + 1)).slice(-2); } }
    });
  }

  var bs = document.querySelector('.rd-bslider');
  if (bs) new Swiper(bs.querySelector('.swiper-container'), {
    loop: true, speed: 600, autoplay: { delay: 5000, disableOnInteraction: false },
    pagination: { el: bs.querySelector('.rd-bslider__dots'), clickable: true },
    breakpoints: { 0: { slidesPerView: 1, spaceBetween: 12 }, 768: { slidesPerView: 2, spaceBetween: 16 } }
  });

  [].forEach.call(document.querySelectorAll('.rd-home .rd-rail'), function (rail) {
    var sec = rail.closest('.rd-sec');
    var reels = rail.classList.contains('rd-rail--reels');
    var swiper = new Swiper(rail.querySelector('.swiper-container'), {
      watchOverflow: true,
      navigation: { nextEl: sec.querySelector('.rd-head .rd-next'), prevEl: sec.querySelector('.rd-head .rd-prev') },
      breakpoints: reels
        ? { 0: { slidesPerView: 1.6, spaceBetween: 12 }, 600: { slidesPerView: 2.6, spaceBetween: 16 }, 992: { slidesPerView: 4, spaceBetween: 24 }, 1200: { slidesPerView: 5, spaceBetween: 24 } }
        : { 0: { slidesPerView: 1.7, spaceBetween: 12 }, 600: { slidesPerView: 2.5, spaceBetween: 16 }, 992: { slidesPerView: 3, spaceBetween: 24 }, 1200: { slidesPerView: 4, spaceBetween: 24 } }
    });

    var tabs = sec.querySelectorAll('.rd-tab');
    if (!tabs.length) return;
    var ranges = [[0, Infinity], [0, 50], [50, 150], [150, Infinity]];
    [].forEach.call(tabs, function (tab) {
      tab.addEventListener('click', function () {
        [].forEach.call(tabs, function (t) { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', t === tab); });
        var r = ranges[+tab.dataset.budget];
        [].forEach.call(rail.querySelectorAll('.swiper-slide'), function (s) {
          var p = parseFloat(s.dataset.price) || 0;
          s.classList.toggle('is-hidden', !(p >= r[0] && p < r[1]));
        });
        swiper.update(); swiper.slideTo(0, 0);
      });
    });
  });
})();
