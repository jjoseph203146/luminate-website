/* Mobile-only sticky Call / Get a Quote bar. Hidden from layout on large screens. */
(function () {
  if (document.getElementById('mobile-cta-bar')) return;
  if (document.body && document.body.classList.contains('portal-shell')) return;

  var quoteHref = document.getElementById('connect') || document.getElementById('quote') || document.getElementById('start')
    ? (document.getElementById('connect') ? '#connect' : (document.getElementById('quote') ? '#quote' : '#start'))
    : '/contact';

  var bar = document.createElement('nav');
  bar.id = 'mobile-cta-bar';
  bar.className = 'mobile-cta-bar';
  bar.setAttribute('aria-label', 'Call or get a quote');

  var call = document.createElement('a');
  call.href = 'tel:7622279287';
  call.className = 'mobile-cta-call';
  call.textContent = 'Call';
  call.setAttribute('aria-label', 'Call (762) 227-9287');

  var quote = document.createElement('a');
  quote.href = quoteHref;
  quote.className = 'mobile-cta-quote';
  quote.textContent = 'Get a Quote';

  bar.appendChild(call);
  bar.appendChild(quote);
  document.body.appendChild(bar);
  document.body.classList.add('has-mobile-cta');
})();
