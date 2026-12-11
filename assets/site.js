(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle) toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // If an image can't load, show the person's initials instead
  document.querySelectorAll('img[data-fallback]').forEach(function (img) {
    function swap() {
      var d = document.createElement('div');
      d.className = 'avatar' + (img.className ? ' ' + img.className : '');
      d.textContent = img.getAttribute('data-fallback');
      img.replaceWith(d);
    }
    if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener('error', swap);
  });

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // Contact form -> WhatsApp
  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = new FormData(form);
    var msg = 'Hola, soy ' + f.get('nombre') + '. Consulta sobre ' + f.get('servicio') + ':\n' + f.get('mensaje');
    window.open('https://wa.me/59899843591?text=' + encodeURIComponent(msg), '_blank');
  });
})();
