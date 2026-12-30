/* Homepage results scroller.
   To add a result, append an object to /data/results.json and add the same
   card in the #resultsTrack list in index.html so the claim stays visible
   without JavaScript. Use only a measured claim that already appears on
   that client's published case study page.
   Cards are prerendered in index.html. This file loads /data/results.json,
   re-renders the track from that list, and wires Previous/Next, keyboard,
   and end-state buttons. */
(function () {
  var section = document.getElementById('outcomes');
  var track = document.getElementById('resultsTrack');
  var prevBtn = document.getElementById('resultsPrev');
  var nextBtn = document.getElementById('resultsNext');
  var status = document.getElementById('resultsStatus');
  if (!section || !track || !prevBtn || !nextBtn) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function safeHref(href) {
    var value = text(href);
    return /^\/[A-Za-z0-9/_-]*$/.test(value) ? value : '/case-studies';
  }

  function safeSrc(src) {
    var value = text(src);
    return /^\/[A-Za-z0-9/_.-]+$/.test(value) ? value : '';
  }

  function cardFromData(item) {
    if (!item || !text(item.client) || !text(item.headline) || !text(item.href)) return null;
    var image = item.image || {};
    var src = safeSrc(image.src);
    var link = document.createElement('a');
    link.href = safeHref(item.href);
    link.className = 'results-card card-hover surface rounded-2xl';
    link.setAttribute('data-result-card', text(item.id) || text(item.client));

    if (src) {
      var media = document.createElement('div');
      media.className = 'results-card-media';
      var img = document.createElement('img');
      img.src = src;
      img.alt = text(image.alt) || (text(item.client) + ' website');
      if (image.width) img.width = Number(image.width) || 1200;
      if (image.height) img.height = Number(image.height) || 800;
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);
      link.appendChild(media);
    }

    var body = document.createElement('div');
    body.className = 'results-card-body';

    var client = document.createElement('p');
    client.className = 'results-card-client';
    client.textContent = text(item.client);
    body.appendChild(client);

    var headline = document.createElement('h3');
    headline.className = 'results-card-headline';
    headline.textContent = text(item.headline);
    body.appendChild(headline);

    if (text(item.supporting)) {
      var copy = document.createElement('p');
      copy.className = 'results-card-copy';
      copy.textContent = text(item.supporting);
      body.appendChild(copy);
    }

    var more = document.createElement('span');
    more.className = 'results-card-link';
    more.textContent = text(item.linkLabel) || 'Read the case study';
    body.appendChild(more);

    link.appendChild(body);
    return link;
  }

  function render(list) {
    if (!Array.isArray(list) || !list.length) return;
    var cards = list.map(cardFromData).filter(Boolean);
    if (!cards.length) return;
    track.textContent = '';
    cards.forEach(function (card) { track.appendChild(card); });
  }

  function cards() {
    return Array.prototype.slice.call(track.querySelectorAll('[data-result-card], .results-card'));
  }

  function maxScroll() {
    return Math.max(0, track.scrollWidth - track.clientWidth);
  }

  function atStart() {
    return track.scrollLeft <= 4;
  }

  function atEnd() {
    return track.scrollLeft >= maxScroll() - 4;
  }

  function currentIndex() {
    var items = cards();
    if (!items.length) return 0;
    var left = track.scrollLeft;
    var best = 0;
    var bestDist = Infinity;
    items.forEach(function (card, index) {
      var dist = Math.abs(card.offsetLeft - track.offsetLeft - left);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    return best;
  }

  function announce() {
    if (!status) return;
    var items = cards();
    var index = currentIndex();
    var card = items[index];
    if (!card) return;
    var name = card.querySelector('.results-card-client');
    status.textContent = 'Result ' + (index + 1) + ' of ' + items.length + (name ? ': ' + name.textContent : '');
  }

  function updateButtons() {
    var start = atStart();
    var end = atEnd() || maxScroll() <= 4;
    prevBtn.disabled = start;
    nextBtn.disabled = end;
    prevBtn.setAttribute('aria-disabled', start ? 'true' : 'false');
    nextBtn.setAttribute('aria-disabled', end ? 'true' : 'false');
  }

  function scrollByCard(dir) {
    var items = cards();
    if (!items.length) return;
    var index = currentIndex();
    var next = Math.max(0, Math.min(items.length - 1, index + dir));
    var target = items[next];
    var left = target.offsetLeft - track.offsetLeft;
    track.scrollTo({
      left: left,
      behavior: reduceMotion.matches ? 'auto' : 'smooth'
    });
  }

  function onKey(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByCard(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByCard(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      track.scrollTo({ left: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    } else if (event.key === 'End') {
      event.preventDefault();
      track.scrollTo({ left: maxScroll(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  function bind() {
    section.classList.add('results-ready');
    prevBtn.addEventListener('click', function () { scrollByCard(-1); });
    nextBtn.addEventListener('click', function () { scrollByCard(1); });
    track.addEventListener('keydown', onKey);
    track.addEventListener('scroll', function () {
      updateButtons();
    }, { passive: true });
    track.addEventListener('scrollend', announce);
    window.addEventListener('resize', updateButtons);
    track.addEventListener('focusin', function (event) {
      var card = event.target.closest('.results-card');
      if (!card) return;
      var left = card.offsetLeft - track.offsetLeft;
      var right = left + card.offsetWidth;
      if (left < track.scrollLeft || right > track.scrollLeft + track.clientWidth) {
        track.scrollTo({
          left: left,
          behavior: reduceMotion.matches ? 'auto' : 'smooth'
        });
      }
    });
    updateButtons();
    announce();
  }

  fetch('/data/results.json', { headers: { Accept: 'application/json' } })
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(function (list) {
      if (list) render(list);
    })
    .catch(function () {})
    .then(bind);
})();
