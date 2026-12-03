/*
 * Static-mode shim: this is a static snapshot of alatarji.com, so there is no
 * OpenCart backend. Answer AJAX calls to dynamic endpoints (index.php?route=...)
 * with an empty success response instead of letting them fail with alerts.
 */
(function ($) {
  if (!$) return;
  function isDynamic(url) {
    return /(^|\/)index\.php(\?|$)|[?&]route=/.test(url || '');
  }
  $.ajaxTransport('+*', function (options) {
    if (!isDynamic(options.url)) return;
    return {
      send: function (headers, complete) {
        var wantsJson = $.inArray('json', options.dataTypes) !== -1;
        setTimeout(function () {
          complete(200, 'OK', { text: wantsJson ? '{}' : '' });
        }, 0);
      },
      abort: function () {}
    };
  });
  // Language switcher: Arabic pages live at the root, English ones in en/,
  // under the same file names.
  function switchLanguage(code) {
    var path = location.pathname;
    var file = path.split('/').pop() || 'index.html';
    var inEnglish = /\/en\/[^\/]*$/.test(path);
    if (code === 'en-gb' && !inEnglish) location.href = 'en/' + file;
    if (code === 'ar' && inEnglish) location.href = '../' + file;
  }
  // Forms would post to the live store; keep the snapshot self-contained.
  $(document).on('submit', 'form', function (e) {
    e.preventDefault();
    if ($(this).hasClass('form-language')) {
      switchLanguage($(this).find('input[name="code"]').val());
    }
  });
})(window.jQuery);
