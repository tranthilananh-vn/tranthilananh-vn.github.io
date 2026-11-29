/* Scroll reveal: elements fade in and slide up as they enter the screen.
   Switched off automatically for people who prefer reduced motion. */
(function () {
  var root = document.documentElement;
  if (!root.classList.contains('js-motion') || !('IntersectionObserver' in window)) {
    root.classList.remove('js-motion');
    return;
  }

  var targets = document.querySelectorAll(
    '.hero > *, .section-head, .prose, .entry, .col, .cert, .gallery a, .btn-row, .more'
  );

  var io = new IntersectionObserver(function (entries) {
    var step = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      // Items that appear together are staggered a little (hero, grids, gallery)
      e.target.style.setProperty('--d', Math.min(step, 7) * 90 + 'ms');
      step += 1;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  Array.prototype.forEach.call(targets, function (el) { io.observe(el); });
  root.classList.add('motion-ready');
})();
