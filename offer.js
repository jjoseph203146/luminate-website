(function () {
  var btn = document.getElementById('mobileMenuBtn');
  var menu = document.getElementById('mobileMenu');
  if (btn && menu) {
    btn.addEventListener('click', function () {
      var open = menu.classList.toggle('hidden') === false;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.innerHTML = open ? '&#10005;' : '&#9776;';
    });
  }

  var els = document.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 18% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  var form = document.getElementById('contactForm');
  if (!form) return;

  var formToken = null, tokenAt = 0, tokenPromise = null;
  function loadToken() {
    if (!tokenPromise) {
      tokenPromise = fetch('/api/contact', { headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) { formToken = d.token || null; tokenAt = Date.now(); })
        .catch(function () { formToken = null; })
        .then(function () { tokenPromise = null; });
    }
    return tokenPromise;
  }
  function field(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }
  var formFallback = "We couldn't send your message right now. Please email jacob@luminatewebdesign.com and we'll get back to you.";
  async function ensureToken() {
    if (!formToken) await loadToken();
    if (!formToken) return;
    var wait = 3300 - (Date.now() - tokenAt);
    if (wait > 0) await new Promise(function (r) { setTimeout(r, wait); });
  }
  form.addEventListener('focusin', function () { if (!formToken) loadToken(); });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    var name = document.getElementById('f-name');
    var email = document.getElementById('f-email');
    var message = document.getElementById('f-message');
    var errorBox = document.getElementById('form-error');
    errorBox.classList.add('hidden');

    var valid = true;
    [name, email, message].forEach(function (f) {
      f.classList.remove('err');
      if (!f.value.trim()) { f.classList.add('err'); valid = false; }
    });
    if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      email.classList.add('err'); valid = false;
    }
    if (!valid) return;

    var btnSubmit = document.getElementById('contactSubmitBtn');
    btnSubmit.disabled = true;
    btnSubmit.textContent = 'Sending…';

    fetch('https://www.luminateos.app/api/leads/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name.value.trim(),
        businessName: field('f-business'),
        email: email.value.trim(),
        phone: field('f-phone'),
        projectType: field('f-type'),
        package: field('f-package'),
        budget: field('f-budget'),
        message: (field('f-about') ? 'About their business: ' + field('f-about') + '\n\n' : '') + (field('f-package') ? 'Package: ' + field('f-package') + '\n\n' : '') + (field('f-budget') ? 'Budget range: ' + field('f-budget') + '\n\n' : '') + message.value.trim()
      })
    }).catch(function () {});

    try {
      await ensureToken();
      var res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          token: formToken,
          botcheck: !!form.querySelector('[name=botcheck]').checked,
          name: name.value.trim(),
          email: email.value.trim(),
          business: field('f-business'),
          phone: field('f-phone'),
          about: field('f-about'),
          projectType: field('f-type'),
          package: field('f-package'),
          budget: field('f-budget'),
          message: message.value.trim()
        })
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.ok && data.ok) {
        form.classList.add('hidden');
        document.getElementById('contactThanks').classList.remove('hidden');
        if (window.luminateTrack) {
          window.luminateTrack('generate_lead', {
            form_name: form.getAttribute('data-form-name') || 'offer',
            page_location: location.href
          });
        }
      } else {
        if (String(data.error || '').indexOf('token_') === 0) formToken = null;
        btnSubmit.disabled = false;
        btnSubmit.textContent = 'Send project details';
        errorBox.textContent = data.message || formFallback;
        errorBox.classList.remove('hidden');
      }
    } catch (err) {
      btnSubmit.disabled = false;
      btnSubmit.textContent = 'Send project details';
      errorBox.textContent = formFallback;
      errorBox.classList.remove('hidden');
    }
  });
})();
