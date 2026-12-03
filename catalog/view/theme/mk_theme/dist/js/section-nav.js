// Reference layout: product slider arrows sit in the section heading row, right after the title.
// Moves the existing Swiper buttons (their click handlers move with them); slider config is unchanged.
// Runs on jQuery ready, after main.js has built the product-page slider (it looks the buttons up inside the slider).
function moveSectionNav() {
document.querySelectorAll('.products-slider-sec').forEach(function (sec) {
  var head = sec.querySelector('.sec-head');
  var slider = sec.querySelector('.products-slider');
  if (!head || !slider) return;
  var nav = document.createElement('div');
  nav.className = 'sec-nav';
  // previous first, then next: reads "< >" in English and "→ ←" in Arabic (flex follows the page direction)
  ['.swiper-button-prev', '.swiper-button-next'].forEach(function (sel) {
    var el = slider.querySelector(':scope > ' + sel);
    if (el) nav.appendChild(el);
  });
  // each chevron points to the side its button sits on (reference: RTL next = left/<, prev = right/>)
  var rtl = document.documentElement.dir === 'rtl';
  [].forEach.call(nav.querySelectorAll('.lnr'), function (i) {
    var next = i.parentNode.classList.contains('swiper-button-next');
    i.className = 'lnr lnr-chevron-' + (next !== rtl ? 'right' : 'left');
  });
  if (nav.children.length) head.querySelector('.sec-title').after(nav);
});
}
if (window.jQuery) jQuery(moveSectionNav); else moveSectionNav();
