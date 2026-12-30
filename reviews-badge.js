// Update the homepage Google reviews badge from /api/google-reviews.
// Hardcoded 5.0 / 13 stay in the markup if the request fails.
(function () {
  var badge = document.getElementById('google-reviews-badge');
  if (!badge) return;

  function formatRating(n) {
    var x = Number(n);
    if (!isFinite(x)) return '5.0';
    return (Math.round(x * 10) / 10).toFixed(1);
  }

  function formatCount(n) {
    var x = parseInt(n, 10);
    if (!isFinite(x) || x < 0) return '13';
    return String(x);
  }

  function apply(rating, count) {
    var ratingEl = badge.querySelector('[data-reviews-rating]');
    var labelEl = badge.querySelector('[data-reviews-label]');
    var r = formatRating(rating);
    var c = formatCount(count);
    var noun = c === '1' ? 'Google review' : 'Google reviews';
    if (ratingEl) ratingEl.textContent = r;
    if (labelEl) labelEl.textContent = r + ' stars from ' + c + ' ' + noun;
  }

  fetch('/api/google-reviews', { headers: { Accept: 'application/json' } })
    .then(function (res) { return res.ok ? res.json() : null; })
    .then(function (data) {
      if (!data) return;
      apply(data.rating, data.user_ratings_total);
    })
    .catch(function () {});
})();
