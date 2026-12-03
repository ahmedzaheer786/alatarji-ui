// Map picker for Add Address and Checkout (front-end design).
// Demo uses Leaflet + OpenStreetMap/Nominatim. ponytail: swap for Google Maps JS + Places once the client's API key exists;
// the backend team saves the hidden latitude/longitude fields with the customer's address.
// Markup: <div class="map-picker" data-address="sel" data-district="sel" data-city="sel" data-postcode="sel"> ...
// Selectors are looked up inside the closest .panel or form; data-city may point to an <input> or a <select>.
(function () {
  if (!window.L) return;
  var lang = document.documentElement.lang || 'ar';
  var norm = function (s) { return (s || '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^ال/, '').trim().toLowerCase(); };

  function nominatim(path) {
    return fetch('https://nominatim.openstreetmap.org/' + path + '&format=json&addressdetails=1&accept-language=' + lang)
      .then(function (r) { return r.json(); });
  }

  function init(box) {
    var scope = box.closest('.panel') || box.closest('form') || document;
    var field = function (key) { var s = box.dataset[key]; return s ? scope.querySelector(s) : null; };
    var mapEl = box.querySelector('.map-picker__map');
    var picked = box.querySelector('[data-picked]');
    var lat = box.querySelector('[data-lat]'), lng = box.querySelector('[data-lng]');

    var map = L.map(mapEl).setView([24.7136, 46.6753], 12); // Riyadh
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
    var marker = L.marker(map.getCenter(), { draggable: true }).addTo(map);
    if (window.ResizeObserver) new ResizeObserver(function () { map.invalidateSize(); }).observe(mapEl); // panels that start hidden

    function setCity(name) {
      var el = field('city');
      if (!el || !name) return;
      if (el.tagName !== 'SELECT') { el.value = name; return; }
      var n = norm(name);
      for (var i = 0; i < el.options.length; i++) {
        var o = norm(el.options[i].text);
        if (o && (o === n || n.indexOf(o) > -1 || o.indexOf(n) > -1)) { el.selectedIndex = i; el.dispatchEvent(new Event('change', { bubbles: true })); return; }
      }
    }
    function set(key, v) { var el = field(key); if (el && v != null) el.value = v; }

    function setPoint(ll) {
      marker.setLatLng(ll);
      lat.value = ll.lat.toFixed(6);
      lng.value = ll.lng.toFixed(6);
      picked.textContent = ll.lat.toFixed(5) + ', ' + ll.lng.toFixed(5);
      mapEl.classList.remove('is-invalid');
      nominatim('reverse?lat=' + ll.lat + '&lon=' + ll.lng).then(function (d) {
        if (!d || !d.address) return;
        var a = d.address;
        picked.textContent = d.display_name;
        set('address', [a.road, a.house_number].filter(Boolean).join(' '));
        set('district', a.suburb || a.neighbourhood || a.quarter || '');
        set('postcode', a.postcode || '');
        setCity(a.city || a.town || a.state);
      }).catch(function () {});
    }

    marker.on('dragend', function () { setPoint(marker.getLatLng()); });
    map.on('click', function (e) { setPoint(e.latlng); });

    box.querySelector('.map-picker__locate').addEventListener('click', function () {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(function (p) {
        var ll = L.latLng(p.coords.latitude, p.coords.longitude);
        map.setView(ll, 16);
        setPoint(ll);
      });
    });

    var input = box.querySelector('.map-picker__search input');
    function search() {
      var q = input.value.trim();
      if (!q) return;
      nominatim('search?limit=1&countrycodes=sa&q=' + encodeURIComponent(q)).then(function (r) {
        if (!r.length) return;
        var ll = L.latLng(+r[0].lat, +r[0].lon);
        map.setView(ll, 16);
        setPoint(ll);
      }).catch(function () {});
    }
    box.querySelector('.map-picker__search-btn').addEventListener('click', search);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); search(); } });
  }

  document.querySelectorAll('.map-picker').forEach(init);

  // Add Address demo form: ask for a pin before saving (backend saves address + coordinates).
  var form = document.querySelector('.address-form');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var m = form.querySelector('.map-picker__map');
    if (!form.querySelector('[data-lat]').value) { m.scrollIntoView({ behavior: 'smooth', block: 'center' }); m.classList.add('is-invalid'); }
  });
})();
