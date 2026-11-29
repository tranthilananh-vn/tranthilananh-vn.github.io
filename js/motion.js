/* Scroll reveal: elements fade in and slide up as they enter the screen.
   Self-contained: it adds its own styles, so it works even if other scripts touch the <html> class.
   Turned off for people who prefer reduced motion; add ?motion=on to the page address to force it. */
(function () {
  var root = document.documentElement;
  var force = /[?&]motion=on/.test(location.search);
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ((reduce && !force) || !('IntersectionObserver' in window)) {
    root.classList.remove('js-motion');
    return;
  }

  var style = document.createElement('style');
  style.textContent =
    '.mo-hide{opacity:0;transform:translateY(28px);' +
    'transition:opacity .8s ease var(--d,0ms),transform .8s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}' +
    '.mo-hide.is-in{opacity:1!important;transform:none!important}';
  document.head.appendChild(style);

  var targets = document.querySelectorAll(
    '.hero > *, .section-head, .prose, .entry, .col, .cert, .gallery a, .btn-row, .more'
  );

  var io = new IntersectionObserver(function (entries) {
    var step = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.style.setProperty('--d', Math.min(step, 7) * 90 + 'ms');
      step += 1;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('mo-hide');
    io.observe(el);
  });

  root.classList.add('motion-ready');
  root.setAttribute('data-motion', 'on');
})();
