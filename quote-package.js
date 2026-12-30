// Prefill the quote form package from ?package= or a [data-package] link.
(function () {
  var PACKAGES = {
    launch: { label: 'Launch', service: 'Website Design & Build' },
    growth: { label: 'Growth', service: 'Website Design & Build' },
    'custom-systems': { label: 'Custom Systems', service: 'Custom Business Software' },
    custom: { label: 'Custom Systems', service: 'Custom Business Software' },
    personal: { label: 'Personal Website', service: 'Personal Website' },
    essential: { label: 'Essential Care', service: 'Ongoing Management' },
    professional: { label: 'Professional Care', service: 'Ongoing Management' },
    'growth-care': { label: 'Growth Care', service: 'Ongoing Management' },
    care: { label: 'Essential Care', service: 'Ongoing Management' }
  };

  function applyPackage(slug, updateUrl) {
    var info = PACKAGES[String(slug || '').toLowerCase()];
    if (!info) return;
    var pkg = document.getElementById('f-package');
    var type = document.getElementById('f-type');
    if (pkg) pkg.value = info.label;
    if (type && info.service) type.value = info.service;
    if (updateUrl && window.history && history.replaceState) {
      var url = new URL(window.location.href);
      url.searchParams.set('package', String(slug).toLowerCase() === 'custom' ? 'custom-systems' : String(slug).toLowerCase());
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }

  var params = new URLSearchParams(window.location.search);
  var fromQuery = params.get('package');
  if (fromQuery) applyPackage(fromQuery, false);

  document.querySelectorAll('[data-package]').forEach(function (el) {
    el.addEventListener('click', function () {
      applyPackage(el.getAttribute('data-package'), true);
    });
  });
})();
