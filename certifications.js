/* Certifications on the homepage About section.
   Append entries to /data/certifications.json:
   { "name": "", "issuer": "", "year": "", "link": "", "badge": "" }
   link and badge are optional. An empty list hides the whole area. */
(function () {
  var root = document.getElementById('certifications');
  if (!root) return;

  function text(value) {
    return typeof value === 'string' ? value.trim() : '';
  }

  function render(list) {
    if (!Array.isArray(list) || !list.length) {
      root.hidden = true;
      root.setAttribute('hidden', '');
      return;
    }
    var heading = document.createElement('h3');
    heading.className = 'serif text-[22px] sm:text-[26px] font-600 track-tight text-ink';
    heading.textContent = 'Certifications';
    root.appendChild(heading);

    var grid = document.createElement('ul');
    grid.className = 'mt-5 grid sm:grid-cols-2 gap-4';
    list.forEach(function (item) {
      if (!item || !text(item.name)) return;
      var li = document.createElement('li');
      li.className = 'surface rounded-2xl p-5 flex gap-4 items-start';
      var badge = text(item.badge);
      if (badge) {
        var img = document.createElement('img');
        img.src = badge;
        img.alt = '';
        img.width = 48;
        img.height = 48;
        img.className = 'w-12 h-12 rounded-xl object-contain flex-none bg-white/5';
        li.appendChild(img);
      }
      var body = document.createElement('div');
      var name = document.createElement('p');
      name.className = 'text-[15px] font-700 text-ink';
      var link = text(item.link);
      if (link) {
        var a = document.createElement('a');
        a.href = link;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.className = 'text-ink underline decoration-[rgba(232,226,212,.35)] underline-offset-4 hover:decoration-accent';
        a.textContent = text(item.name);
        a.setAttribute('aria-label', text(item.name) + ' (opens in a new tab)');
        name.appendChild(a);
      } else {
        name.textContent = text(item.name);
      }
      body.appendChild(name);
      var meta = [text(item.issuer), text(item.year)].filter(Boolean).join(' · ');
      if (meta) {
        var p = document.createElement('p');
        p.className = 'text-[13px] text-dim mt-1';
        p.textContent = meta;
        body.appendChild(p);
      }
      li.appendChild(body);
      grid.appendChild(li);
    });
    if (!grid.children.length) {
      root.hidden = true;
      root.setAttribute('hidden', '');
      return;
    }
    root.appendChild(grid);
    root.hidden = false;
    root.removeAttribute('hidden');
  }

  fetch('/data/certifications.json', { headers: { Accept: 'application/json' } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(render)
    .catch(function () {
      root.hidden = true;
      root.setAttribute('hidden', '');
    });
})();
