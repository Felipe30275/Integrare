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

  // Contact form -> email (FormSubmit)
  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var status = form.querySelector('.form-status');
    var btn = form.querySelector('button[type=submit]');
    btn.disabled = true; btn.textContent = 'Enviando…';
    status.className = 'form-status'; status.textContent = '';
    fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form)
    }).then(function (r) { return r.json().then(function (d) { if (!r.ok || String(d.success) === 'false') throw d; }); })
      .then(function () {
        form.reset();
        status.className = 'form-status ok';
        status.textContent = '¡Gracias! Recibimos tu consulta y te respondemos dentro de las 24 horas hábiles.';
      })
      .catch(function () {
        status.className = 'form-status err';
        status.textContent = 'No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp al 099 843 591.';
      })
      .finally(function () { btn.disabled = false; btn.textContent = 'Enviar consulta'; });
  });
})();
