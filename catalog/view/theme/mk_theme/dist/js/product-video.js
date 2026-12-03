// Product card videos (like almajed4oud.com): load when the card scrolls into view, play muted on loop, pause off-screen.
(function () {
  var videos = document.querySelectorAll('video.product-video[data-src]');
  if (!('IntersectionObserver' in window)) return; // old browsers keep the image
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        var p = v.play();
        if (p) p.catch(function () {});
      } else {
        v.pause();
      }
    });
  }, { threshold: 0.25 });
  videos.forEach(function (v) {
    v.muted = true; // required for autoplay on iOS/Chrome
    v.addEventListener('playing', function () { v.classList.add('is-playing'); });
    io.observe(v);
  });
})();
