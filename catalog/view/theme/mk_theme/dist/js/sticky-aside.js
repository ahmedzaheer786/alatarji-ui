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
  // Reference-style filter widgets on top of the existing markup (no change to how filtering works):
  // category list gets a -/+ toggle, a search box and "More" after 8 items; brand options show their name.
  var ar = (document.documentElement.lang || '').indexOf('ar') === 0;
  var T = ar ? { search: 'بحث', more: 'المزيد', less: 'أقل' } : { search: 'Search', more: 'More', less: 'Less' };
  var LIMIT = 8;
  var cats = document.querySelector('#column-left .cats-aside');
  if (cats) {
    var head = cats.querySelector('.aside-head');
    var list = cats.querySelector('.acc-list');
    var items = [].slice.call(list.children);
    [].forEach.call(list.querySelectorAll('.sub-acc-list .acc-a'), function (a) { // "-- Men perfumes" -> "Men perfumes"
      a.textContent = a.textContent.replace(/^\s*-+\s*/, '');
    });
    head.insertAdjacentHTML('beforeend', '<i class="toggle-icon"></i>');
    head.addEventListener('click', function () { cats.classList.toggle('is-collapsed'); });
    head.insertAdjacentHTML('afterend', '<input type="search" class="form-control cats-search" placeholder="' + T.search + '" aria-label="' + T.search + '">');
    var input = cats.querySelector('.cats-search');
    var more = document.createElement('a');
    more.href = '#'; more.className = 'cats-more'; more.textContent = T.more;
    list.after(more);
    var open = false;
    function render() {
      var q = input.value.trim().toLowerCase();
      items.forEach(function (li, i) {
        var hit = !q || li.textContent.toLowerCase().indexOf(q) > -1;
        li.hidden = !hit || (!q && !open && i >= LIMIT);
        [].forEach.call(li.querySelectorAll('.sub-acc-list > li'), function (sub) {
          sub.hidden = !!q && sub.textContent.toLowerCase().indexOf(q) < 0 && li.firstElementChild.textContent.toLowerCase().indexOf(q) < 0;
        });
      });
      more.hidden = !!q || items.length <= LIMIT;
      more.textContent = open ? T.less : T.more;
    }
    input.addEventListener('input', render);
    more.addEventListener('click', function (e) { e.preventDefault(); open = !open; render(); });
    render();
  }
  [].forEach.call(document.querySelectorAll('#column-left .tf-filter-value.image label'), function (label) {
    var img = label.querySelector('img');
    if (!img || !img.title || label.querySelector('.tf-value-name')) return;
    var name = document.createElement('span');
    name.className = 'tf-value-name'; name.textContent = img.title;
    label.appendChild(name);
  });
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
