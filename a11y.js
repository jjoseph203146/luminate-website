(function () {
  var skip = document.querySelector('.skip-link');
  var main = document.getElementById('main-content');
  if (skip && main) {
    skip.addEventListener('click', function (event) {
      event.preventDefault();
      if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
      main.focus();
    });
  }

  var btn = document.getElementById('mobileMenuBtn');
  var menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;

  if (!btn.getAttribute('aria-controls')) btn.setAttribute('aria-controls', 'mobileMenu');
  if (!btn.getAttribute('aria-label') || btn.getAttribute('aria-label') === 'Menu') {
    btn.setAttribute('aria-label', 'Open menu');
  }

  function isOpen() {
    return !menu.classList.contains('hidden');
  }

  function closeMenu() {
    if (!isOpen()) return;
    menu.classList.add('hidden');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
    btn.innerHTML = '&#9776;';
    btn.focus();
  }

  btn.addEventListener('click', function () {
    window.setTimeout(function () {
      var open = isOpen();
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (open) {
        var first = menu.querySelector('a, button');
        if (first) first.focus();
      }
    }, 0);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });
})();
