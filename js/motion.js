/* Scroll reveal and count-up numbers.
   Self-contained: it adds its own styles, so it works even if other scripts touch the <html> class.
   Turned off for people who prefer reduced motion (numbers then show their final value);
   add ?motion=on to the page address to force it. */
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

  /* ---- reveal ---- */
  var targets = document.querySelectorAll(
    '.hero > *, .section-head, .prose, .entry, .col, .cert, .card, .gallery a, .btn-row, .more, .pcontrols'
  );

  var io = new IntersectionObserver(function (entries) {
    var step = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var delay = Math.min(step, 7) * 90;
      step += 1;
      el.style.setProperty('--d', delay + 'ms');
      el.classList.add('is-in');
      io.unobserve(el);
      // After the animation, hand the element back to its normal styles (so hover effects stay snappy)
      setTimeout(function () {
        el.classList.remove('mo-hide', 'is-in');
        el.style.removeProperty('--d');
      }, delay + 1000);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('mo-hide');
    io.observe(el);
  });

  /* ---- count-up numbers: <span data-count="8" data-dec="0">8</span> ---- */
  function run(el) {
    var end = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var dur = 1100, t0 = null;
    function frame(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(dec);
      if (p < 1) requestAnimationFrame(frame); else el.textContent = end.toFixed(dec);
    }
    requestAnimationFrame(frame);
  }
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      run(e.target);
    });
  }, { threshold: 0.6 });
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
    el.textContent = (0).toFixed(parseInt(el.getAttribute('data-dec') || '0', 10));
    cio.observe(el);
  });

  root.classList.add('motion-ready');
  root.setAttribute('data-motion', 'on');
})();
