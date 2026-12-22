/* Correo de contacto (provisional: Igor lo cambiará). Es la única constante que hay que tocar. */
const CONTACT_EMAIL = 'blockout@canteraslife.com';

(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STORE_KEY = 'igor-landing-lang';
  var lang = 'es';
  var t = function (k) { return (window.I18N[lang] && window.I18N[lang][k]) || ''; };

  /* ---------- Idioma ---------- */
  function initialLang() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (e) {}
    return (navigator.language || 'es').toLowerCase().indexOf('es') === 0 ? 'es' : 'en';
  }

  function applyLang(next) {
    lang = next;
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)); });
    document.querySelectorAll('.mail').forEach(function (el) {
      el.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent(t('mail_subject_general')) + '&body=' + encodeURIComponent(t('mail_body'));
    });
    document.querySelectorAll('.lang__btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    document.title = t(root.dataset.metaTitle || 'meta_title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = t(root.dataset.metaDesc || 'meta_desc');
    document.querySelectorAll('.bubble.is-on').forEach(function (b) { b.classList.remove('is-on'); });
    document.querySelectorAll('[data-src-' + lang + ']').forEach(function (img) { img.src = img.getAttribute('data-src-' + lang); });
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) {}
  }

  document.querySelectorAll('.lang__btn').forEach(function (b) {
    b.addEventListener('click', function () { applyLang(b.dataset.lang); });
  });
  applyLang(initialLang());

  /* ---------- Mascotas que hablan (un bocadillo por escena) ---------- */
  var turns = {};
  var timers = {};
  function speak(trigger) {
    var key = trigger.dataset.quips;
    var bubble = document.getElementById(trigger.dataset.bubble);
    if (!bubble) return;
    var quips = t(key).split('|').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!quips.length) return;
    var i = turns[key] || 0;
    turns[key] = i + 1;
    bubble.classList.remove('is-on');
    void bubble.offsetWidth; // reinicia la entrada del bocadillo
    if (trigger.dataset.side) bubble.dataset.side = trigger.dataset.side;
    bubble.textContent = quips[i % quips.length];
    bubble.classList.add('is-on');
    clearTimeout(timers[bubble.id]);
    timers[bubble.id] = setTimeout(function () { bubble.classList.remove('is-on'); }, 4200);
  }
  document.querySelectorAll('[data-quips]').forEach(function (el) {
    el.addEventListener('click', function () { speak(el); });
  });

  /* Saludo de entrada de la jirafa */
  var jirafa = document.querySelector('.mascot--jirafa');
  if (jirafa) setTimeout(function () { speak(jirafa); }, 900);

  /* ---------- Entradas al hacer scroll; la mascota de cada ficha habla al llegar ---------- */
  /* Las piezas de cada ficha entran por separado, cuando se ven de verdad (en móvil quedan muy abajo) */
  document.querySelectorAll('.project__text, .deck, .gamelist, .testlist, .cameo, .about__text, .about__scene, .about__facts').forEach(function (el) { el.classList.add('part'); });
  var reveals = document.querySelectorAll('.reveal, .part');
  if (!('IntersectionObserver' in window) || reduce) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
        var cameo = en.target.querySelector('.cameo');
        if (cameo) setTimeout(function () { speak(cameo); }, 800);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) {
      if (el.closest('.index__grid')) {
        var pos = Array.prototype.indexOf.call(el.parentElement.children, el);
        el.style.animationDelay = (pos * 80) + 'ms';
      }
      io.observe(el);
    });
  }

  /* ---------- Visor de capturas: mazo que se baraja solo ---------- */
  document.querySelectorAll('.deck').forEach(function (deck) {
    var stage = deck.querySelector('.deck__stage');
    var cards = Array.prototype.slice.call(deck.querySelectorAll('.deck__card'));
    var dots = Array.prototype.slice.call(deck.querySelectorAll('.deck__dot'));
    var n = cards.length;
    var current = 0;
    var busy = false;
    var timer = null;
    var visible = false;
    var paused = false;

    function layout() {
      cards.forEach(function (c, i) {
        var pos = (i - current + n) % n;
        c.dataset.pos = pos < 3 ? String(pos) : 'hide';
        c.setAttribute('aria-hidden', String(pos !== 0));
      });
      dots.forEach(function (d, i) { d.setAttribute('aria-current', String(i === current)); });
    }

    function go(dir, target) {
      if (busy || n < 2) return;
      var next = typeof target === 'number' ? target : (current + dir + n) % n;
      if (next === current) return;
      if (reduce) { current = next; layout(); return; }
      busy = true;
      if (dir >= 0) {
        // la de delante sale volando por la izquierda y vuelve al fondo
        var leaving = cards[current];
        leaving.dataset.pos = 'out';
        current = next;
        setTimeout(function () {
          cards.forEach(function (c, i) {
            if (c === leaving) return;
            var pos = (i - current + n) % n;
            c.dataset.pos = pos < 3 ? String(pos) : 'hide';
          });
          dots.forEach(function (d, i) { d.setAttribute('aria-current', String(i === current)); });
        }, 60);
        setTimeout(function () { layout(); busy = false; }, 480);
      } else {
        // la anterior entra desde la derecha y se pone delante
        var entering = cards[next];
        entering.dataset.pos = 'in';
        void entering.offsetWidth;
        current = next;
        layout();
        setTimeout(function () { busy = false; }, 500);
      }
    }

    function stop() { clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (reduce || paused || !visible) return;
      timer = setInterval(function () { go(1); }, 3200);
    }

    deck.querySelector('.deck__arrow--prev').addEventListener('click', function () { go(-1); start(); });
    deck.querySelector('.deck__arrow--next').addEventListener('click', function () { go(1); start(); });
    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { go(i > current ? 1 : -1, i); start(); });
    });

    // Deslizar con el dedo (o arrastrar con el ratón); un toque simple pasa a la siguiente
    var startX = null;
    stage.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    stage.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      go(Math.abs(dx) > 40 && dx > 0 ? -1 : 1);
      start();
    });
    stage.addEventListener('pointercancel', function () { startX = null; });

    // Se para al pasar el ratón, al enfocar y cuando no está en pantalla
    deck.addEventListener('mouseenter', function () { paused = true; stop(); });
    deck.addEventListener('mouseleave', function () { paused = false; start(); });
    deck.addEventListener('focusin', function () { paused = true; stop(); });
    deck.addEventListener('focusout', function () { paused = false; start(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.4 }).observe(deck);
    }

    layout();
  });
})();
