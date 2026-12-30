// Mobile menu
(function(){
  var btn = document.getElementById('mobileMenuBtn');
  var menu = document.getElementById('mobileMenu');
  btn.addEventListener('click', function(){
    var open = menu.classList.toggle('hidden') === false;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.innerHTML = open ? '&#10005;' : '&#9776;';
  });
  menu.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', function(){
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '&#9776;';
    });
  });
})();

// Personal Website CTA — preselect the dropdown, anchor scroll already handles the rest
(function(){
  var cta = document.getElementById('personalCta');
  var select = document.getElementById('f-type');
  if (!cta || !select) return;
  cta.addEventListener('click', function(){
    select.value = 'Personal Website';
  });
})();

// Preselect the service when arriving from another page (e.g. /?service=website#connect)
(function(){
  var select = document.getElementById('f-type');
  var service = new URLSearchParams(window.location.search).get('service');
  var map = { website: 'Website Design & Build', custom: 'Custom Business Software', care: 'Ongoing Management', personal: 'Personal Website' };
  if (select && map[service]) select.value = map[service];

  // Service-card links on this page: preselect the form's service.
  document.querySelectorAll('[data-service]').forEach(function(a){
    a.addEventListener('click', function(){ if (select) select.value = a.getAttribute('data-service'); });
  });
})();

// Testimonials
(function(){
  var track = document.getElementById('testiTrack');

  track.querySelectorAll('.testi-toggle').forEach(function(btn){
    btn.addEventListener('click', function(){
      var card = btn.closest('[data-testi]');
      var expanded = !card.querySelector('.testi-full').classList.contains('hidden');
      card.querySelectorAll('.testi-full').forEach(function(el){ el.classList.toggle('hidden', expanded); });
      card.querySelector('.testi-excerpt').classList.toggle('hidden', !expanded);
      btn.textContent = expanded ? 'Read full review' : 'Show less';
    });
  });

  var prevBtn = document.getElementById('testiPrev');
  var nextBtn = document.getElementById('testiNext');
  function scrollByCard(dir){
    var card = track.querySelector('[data-testi]');
    var amount = card ? (card.offsetWidth + 20) : 400;
    track.scrollBy({ left: dir * amount, behavior: 'smooth' });
  }
  prevBtn.addEventListener('click', function(){ scrollByCard(-1); });
  nextBtn.addEventListener('click', function(){ scrollByCard(1); });
})();

// FAQ accordion
(function(){
  var el = document.getElementById('faq');
  el.querySelectorAll('.faq-q').forEach(function(btn){
    btn.addEventListener('click', function(){
      var item = btn.closest('.faq-item');
      var open = item.querySelector('.faq-a').classList.toggle('hidden') === false;
      var spans = btn.querySelectorAll('span');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      item.classList.toggle('floating', open);
      item.classList.toggle('border-transparent', open);
      item.classList.toggle('surface', !open);
      spans[0].classList.toggle('text-accent', open);
      spans[0].classList.toggle('text-dim2', !open);
      spans[2].textContent = open ? '\u25B4' : '\u25BE';
      spans[2].classList.toggle('bg-[rgba(232,226,212,.16)]', open);
      spans[2].classList.toggle('bg-white/5', !open);
    });
  });
})();

// Reveal
(function(){
  // Reveal as soon as any part is within 18% of the viewport (not when 10% of a tall block is visible),
  // and always reveal anything already scrolled past, so fast scrolling never shows blank gaps.
  var els = document.querySelectorAll('[data-reveal]');
  if(!('IntersectionObserver' in window)){ els.forEach(function(el){el.classList.add('in');}); return; }
  var io = new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting||e.boundingClientRect.top<0){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px 18% 0px'});
  els.forEach(function(el){io.observe(el);});
})();

// Contact form
(function(){
  var form = document.getElementById('contactForm');
  if(!form) return;

  // Anti-bot form token: fetched lazily the first time someone starts typing (no request on plain page views).
  // The server only accepts it a few seconds after it was issued, which real people always satisfy.
  var formToken = null, tokenAt = 0, tokenPromise = null;
  function loadToken(){
    if(!tokenPromise){
      tokenPromise = fetch('/api/contact', {headers:{'Accept':'application/json'}})
        .then(function(r){ return r.json(); })
        .then(function(d){ formToken = d.token || null; tokenAt = Date.now(); })
        .catch(function(){ formToken = null; })
        .then(function(){ tokenPromise = null; });
    }
    return tokenPromise;
  }
  var formFallback = "We couldn't send your message right now. Please email jacob@luminatewebdesign.com and we'll get back to you.";
  async function ensureToken(){
    if(!formToken) await loadToken();
    if(!formToken) return;
    var wait = 3300 - (Date.now() - tokenAt);
    if(wait > 0) await new Promise(function(r){ setTimeout(r, wait); });
  }
  form.addEventListener('focusin', function(){ if(!formToken) loadToken(); });

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    var name = document.getElementById('f-name');
    var email = document.getElementById('f-email');
    var message = document.getElementById('f-message');
    var errorBox = document.getElementById('form-error');
    errorBox.classList.add('hidden');

    var valid = true;
    [name, email, message].forEach(function(f){
      f.classList.remove('err');
      if(!f.value.trim()){ f.classList.add('err'); valid = false; }
    });
    if(email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())){
      email.classList.add('err'); valid = false;
    }
    if(!valid) return;

    var btn = document.getElementById('contactSubmitBtn');
    btn.disabled = true;
    btn.textContent = 'Sending…';

    // Puts the inquiry into the Luminate OS v2 Leads pipeline and pushes a
    // notification to the owner's phone. Fire-and-forget on purpose: this is
    // a redundant channel alongside the email notification below, so a slow response or a
    // failure here must never delay or break the visitor's actual submission.
    // Use the www address exactly: luminateos.app redirects to it, and a browser's cross-site
    // check fails if the request has to follow a redirect.
    fetch('https://www.luminateos.app/api/leads/create', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        name: name.value.trim(),
        businessName: document.getElementById('f-business').value.trim(),
        email: email.value.trim(),
        phone: document.getElementById('f-phone').value.trim(),
        projectType: document.getElementById('f-type').value,
        package: document.getElementById('f-package') ? document.getElementById('f-package').value : '',
        budget: document.getElementById('f-budget') ? document.getElementById('f-budget').value : '',
        message: (document.getElementById('f-about').value.trim()
          ? 'About their business: ' + document.getElementById('f-about').value.trim() + '\n\n'
          : '') + (document.getElementById('f-package') && document.getElementById('f-package').value
          ? 'Package: ' + document.getElementById('f-package').value + '\n\n'
          : '') + (document.getElementById('f-budget') && document.getElementById('f-budget').value
          ? 'Budget range: ' + document.getElementById('f-budget').value + '\n\n'
          : '') + message.value.trim()
      })
    }).catch(function(){});

    try {
      // Email notification (to the owner, plus a confirmation to the visitor) is sent server-side through Resend.
      await ensureToken();
      var res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type':'application/json','Accept':'application/json'},
        body: JSON.stringify({
          token: formToken,
          botcheck: !!form.querySelector('[name=botcheck]').checked,
          name: name.value.trim(),
          email: email.value.trim(),
          business: document.getElementById('f-business').value.trim(),
          phone: document.getElementById('f-phone').value.trim(),
          about: document.getElementById('f-about').value.trim(),
          projectType: document.getElementById('f-type').value,
          package: document.getElementById('f-package') ? document.getElementById('f-package').value : '',
          budget: document.getElementById('f-budget') ? document.getElementById('f-budget').value : '',
          message: message.value.trim()
        })
      });
      var data = await res.json().catch(function(){ return {}; });
      if(res.ok && data.ok){
        form.classList.add('hidden');
        document.getElementById('contactThanks').classList.remove('hidden');
        // Only a real /api/contact success. Invalid fields return earlier; failures stay in the else branch.
        if(window.luminateTrack) window.luminateTrack('generate_lead', {form_name:'homepage', page_location:location.href});
      } else {
        if(String(data.error || '').indexOf('token_') === 0){ formToken = null; }
        btn.disabled = false;
        btn.textContent = 'Send project details';
        errorBox.textContent = data.message || formFallback;
        errorBox.classList.remove('hidden');
      }
    } catch(err) {
      btn.disabled = false;
      btn.textContent = 'Send project details';
      errorBox.textContent = formFallback;
      errorBox.classList.remove('hidden');
    }
  });
})();
