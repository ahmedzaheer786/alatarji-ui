// Sidebar (filters/menu) sticks while the products scroll, without its own scrollbar.
// Fits the screen: sticks just under the fixed navbar. Taller than the screen: scrolls with the page until its
// bottom is visible, then sticks there. CSS (fullwidth.css) does the sticking; this only sets the offset.
(function () {
  // Category list joins the filter panel (above the Apply button), so the phone slide-in panel is complete
  // like the reference drawer; on desktop it shows in the same place as before, under the filters.
  var cats = document.querySelector('#column-left .cats-aside');
  var groups = document.querySelector('#column-left .tf-filter .tf-list-filter-group');
  if (cats && groups) {
    var apply = groups.querySelector('.tf-filter-apply');
    groups.insertBefore(cats, apply ? apply.parentNode : null);
  }
})();

(function () {
  var el = document.getElementById('column-left');
  if (!el || !window.matchMedia) return;
  var NAV = 64, GAP = 16;
  var first = el.firstElementChild;
  function update() {
    var lead = first ? parseFloat(getComputedStyle(first).marginTop) || 0 : 0; // panel's own top margin
    el.style.top = Math.min(NAV - lead, innerHeight - el.offsetHeight - GAP) + 'px';
  }
  update();
  addEventListener('resize', update);
  if (window.ResizeObserver) new ResizeObserver(update).observe(el); // filter groups opening/closing
})();
