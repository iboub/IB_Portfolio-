/* ═══════════════════════════════════════════
   PORTFOLIO — Ibrahima BOYE
   ═══════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─── DOM REFS ─── */
  const navbar      = document.getElementById('navbar');
  const navToggle   = document.getElementById('navToggle');
  const navLinks    = document.getElementById('navLinks');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const videoPlayer = document.getElementById('cvVideo');
  const playBtn     = document.getElementById('videoPlayBtn');
  const contactForm = document.getElementById('contactForm');

  /* ─── MOBILE NAV BACKDROP ─── */
  const backdrop = document.createElement('div');
  backdrop.className = 'nav-backdrop';
  document.body.appendChild(backdrop);

  function openMenu() {
    navLinks.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    backdrop.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    backdrop.classList.remove('visible');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  backdrop.addEventListener('click', closeMenu);

  allNavLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  /* ─── NAVBAR SCROLL STATE ─── */
  function handleScroll() {
    var scrollY = window.scrollY;
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ─── ACTIVE NAV LINK HIGHLIGHT ─── */
  var sections = document.querySelectorAll('section[id]');

  function setActiveNav() {
    var scrollY = window.scrollY + window.innerHeight / 3;
    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');
      var link = document.querySelector('.nav-link[href="#' + id + '"]');
      if (link) {
        if (scrollY >= top && scrollY < top + height) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });
  }
  window.addEventListener('scroll', setActiveNav, { passive: true });

  /* ─── INTERSECTION OBSERVER — REVEAL ─── */
  var revealElements = document.querySelectorAll('.reveal');

  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach(function (el) {
    revealObserver.observe(el);
  });

  /* ─── VIDEO PLAY OVERLAY ─── */
  if (playBtn && videoPlayer) {
    playBtn.addEventListener('click', function () {
      videoPlayer.play();
      playBtn.classList.add('hidden');
    });

    videoPlayer.addEventListener('pause', function () {
      playBtn.classList.remove('hidden');
    });

    videoPlayer.addEventListener('ended', function () {
      playBtn.classList.remove('hidden');
    });

    videoPlayer.addEventListener('play', function () {
      playBtn.classList.add('hidden');
    });
  }

  /* ─── CONTACT FORM ─── */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var submitBtn = document.getElementById('formSubmit');
      var originalText = submitBtn.textContent;
      submitBtn.textContent = 'Envoyé ✓';
      submitBtn.style.pointerEvents = 'none';
      submitBtn.style.opacity = '0.7';

      setTimeout(function () {
        contactForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.pointerEvents = '';
        submitBtn.style.opacity = '';
      }, 2500);
    });
  }

  /* ─── HERO PARTICLE CANVAS ─── */
  var canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var width, height, particles, animId;

  var PARTICLE_COUNT = 60;
  var CONNECTION_DIST = 140;

  function resize() {
    var hero = canvas.parentElement;
    width = canvas.width = hero.offsetWidth;
    height = canvas.height = hero.offsetHeight;
  }

  function createParticles() {
    particles = [];
    for (var i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];

      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap
      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      // Dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(168, 85, 247, ' + p.alpha + ')';
      ctx.fill();

      // Connections
      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < CONNECTION_DIST) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(124, 58, 237, ' + (0.12 * (1 - dist / CONNECTION_DIST)) + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animId = requestAnimationFrame(drawParticles);
  }

  /* Only run particles if not prefers-reduced-motion */
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function startParticles() {
    resize();
    createParticles();
    drawParticles();
  }

  function stopParticles() {
    cancelAnimationFrame(animId);
    ctx.clearRect(0, 0, width, height);
  }

  if (!prefersReduced.matches) {
    startParticles();
    window.addEventListener('resize', function () {
      cancelAnimationFrame(animId);
      resize();
      createParticles();
      drawParticles();
    });
  }

  prefersReduced.addEventListener('change', function (e) {
    if (e.matches) {
      stopParticles();
    } else {
      startParticles();
    }
  });

})();
