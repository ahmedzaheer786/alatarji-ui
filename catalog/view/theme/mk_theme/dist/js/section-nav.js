// Reference layout: product slider arrows sit in the section heading row, right after the title.
// Moves the existing Swiper buttons (their click handlers move with them); slider config is unchanged.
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
  if (nav.children.length) head.querySelector('.sec-title').after(nav);
});
