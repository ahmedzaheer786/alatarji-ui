// Information pages (About, Factory, History, Vision, Bank accounts, Delivery...): lays out the admin-written
// content like the reference "Our Story" page. Only regroups what is already there, no text is added.
// Title -> hero card; text before the first heading -> intro (with a photo collage if the page has a gallery);
// 2+ short sections in a row -> cards; long sections -> heading beside text; lists/tables -> cards; gallery -> grid.
(function () {
  var c = document.querySelector('#information-information #content');
  if (!c || c.dataset.info) return;
  c.dataset.info = '1';
  var SHORT = 1100; // characters: sections up to this length sit side by side as cards

  function el(tag, cls, kids) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    (kids || []).forEach(function (k) { e.appendChild(k); });
    return e;
  }
  function text(n) { return (n.textContent || '').replace(/\s+/g, ' ').trim(); }
  function isHeading(n, tags) { return n.nodeType === 1 && tags.indexOf(n.tagName) > -1; }

  // tidy the CMS markup: <h1> used as a wrapper for paragraphs/lists, empty paragraphs, spacer headings
  [].slice.call(c.querySelectorAll('h1, h2, h3, h4, h5, h6')).forEach(function (h) {
    if (h.querySelector('p, ul, ol, div, table')) { while (h.firstChild) h.parentNode.insertBefore(h.firstChild, h); h.remove(); }
  });
  [].slice.call(c.children).forEach(function (n) {
    if (!text(n) && !n.querySelector('img, table, iframe')) n.remove();
  });
  [].slice.call(c.querySelectorAll('a')).forEach(function (a) { // "© Mishal Muzaffar Atarji" / "alatarji.com" source links
    if (/^(©|alatarji\.com|al-jazirah\.com)/i.test(text(a))) a.classList.add('info-src');
  });

  // gallery (theme banner block pasted into the page)
  var imgs = [].slice.call(c.querySelectorAll('.banners-sec img'));
  var shots = imgs.map(function (img) { var a = img.closest('a') || img; return a; });
  [].slice.call(c.querySelectorAll('.banners-sec')).forEach(function (s) { s.remove(); });

  // headings like "Our History | Three Generations of Oud" -> small kicker + main line
  function heading(h) {
    var parts = text(h).split(/\s+\|\s+/);
    if (parts.length === 2) {
      h.textContent = '';
      h.appendChild(el('span', 'info-kicker', [document.createTextNode(parts[0])]));
      h.appendChild(document.createTextNode(parts[1]));
    }
    return h;
  }

  // paragraphs: "Title<br>text" -> mini card, bold-only -> sub heading, lists of "<strong>Name</strong> — text" -> cards
  function dress(nodes) {
    var out = [], run = null;
    nodes.forEach(function (n) {
      var titled = n.tagName === 'P' && n.firstChild && n.firstChild.nodeType === 3 && n.firstChild.nextSibling &&
        n.firstChild.nextSibling.tagName === 'BR' && text({ textContent: n.firstChild.textContent }).length < 50;
      if (titled) {
        var t = n.firstChild.textContent.trim(); n.firstChild.remove(); n.firstChild.remove();
        var card = el('div', 'info-card', [el('h4', '', [document.createTextNode(t)]), n]);
        if (!run) { run = el('div', 'info-cards'); out.push(run); }
        run.appendChild(card);
        return;
      }
      run = null;
      if (n.tagName === 'P' && n.children.length === 1 && /^(STRONG|B)$/.test(n.firstElementChild.tagName) && text(n) === text(n.firstElementChild))
        n.classList.add('info-sub');
      if (/^(UL|OL)$/.test(n.tagName)) n.classList.add('info-list');
      if (n.tagName === 'DIV' && n.querySelector('table')) n.classList.add('info-table');
      out.push(n);
    });
    return out;
  }

  var nodes = [].slice.call(c.childNodes).filter(function (n) { return n.nodeType === 1; });
  var title = nodes[0] && nodes[0].tagName === 'H1' ? nodes.shift() : null;

  // intro: everything before the first h2/h3
  var intro = [];
  while (nodes.length && !isHeading(nodes[0], ['H2', 'H3'])) intro.push(nodes.shift());
  // sections
  var secs = [];
  nodes.forEach(function (n) {
    if (isHeading(n, ['H2', 'H3', 'H4'])) secs.push({ tag: n.tagName, h: n, body: [] });
    else if (secs.length) secs[secs.length - 1].body.push(n);
  });
  var frag = document.createDocumentFragment();

  if (title) {
    title.classList.add('info-title');
    frag.appendChild(el('header', 'info-hero', [title]));
  }
  if (intro.length || shots.length) {
    var introBody = el('div', 'info-intro__text', dress(intro.map(function (n) {
      if (n.tagName === 'H1') { var h = el('h2', 'info-lead-title'); h.innerHTML = n.innerHTML; return h; }
      return n;
    })));
    var introBox = el('section', 'info-intro' + (shots.length ? ' has-media' : ''), [introBody]);
    if (shots.length >= 3) introBox.appendChild(el('div', 'info-collage', shots.splice(0, 3)));
    if (intro.length || introBox.children.length > 1) frag.appendChild(introBox);
  }

  for (var i = 0; i < secs.length; i++) {
    var s = secs[i];
    var len = text({ textContent: s.body.map(text).join(' ') }).length;
    var run = [s];
    while (secs[i + 1] && secs[i + 1].tag === s.tag && text({ textContent: secs[i + 1].body.map(text).join(' ') }).length < SHORT && len < SHORT) run.push(secs[++i]);
    if (run.length > 1) {
      var grid = el('div', 'info-cards info-cards--' + (run.length % 3 && run.length % 2 === 0 ? 2 : 3));
      run.forEach(function (r, k) {
        var card = el('article', 'info-card', [el('span', 'info-num', [document.createTextNode(('0' + (k + 1)).slice(-2))]), heading(r.h)].concat(dress(r.body)));
        grid.appendChild(card);
      });
      frag.appendChild(el('section', 'info-sec info-sec--cards', [grid]));
    } else {
      frag.appendChild(el('section', 'info-sec', [el('div', 'info-sec__head', [heading(s.h)]), el('div', 'info-sec__body', dress(s.body))]));
    }
  }
  // a closing bold line ("Atarji. Every fragrance tells a story.") becomes the signature band
  var last = frag.lastChild && frag.lastChild.querySelector('.info-sub:last-child');
  if (last && last.parentNode.lastElementChild === last) { last.classList.replace('info-sub', 'info-quote'); frag.appendChild(last); }

  if (shots.length) frag.appendChild(el('section', 'info-gallery', shots));
  c.textContent = '';
  c.appendChild(frag);
})();
