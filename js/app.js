// js/app.js - GioTech — Soluciones Tecnológicas
document.addEventListener('DOMContentLoaded', function() {

  // ── CANVAS RED TECNOLÓGICA EN EL HERO ──────────────────────
  (function initHeroTechCanvas() {
    var canvas = document.getElementById('heroTechCanvas');
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var ctx = canvas.getContext('2d');
    var nodes = [];
    var width = 0;
    var height = 0;
    var rafId = null;
    var isVisible = true;
    var mouse = { x: -9999, y: -9999 };

    function resize() {
      var rect = canvas.parentElement.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var count = width < 768 ? 18 : 34;
      if (nodes.length !== count) {
        nodes = [];
        for (var i = 0; i < count; i++) {
          nodes.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.36,
            vy: (Math.random() - 0.5) * 0.36,
            r: 1.6 + Math.random() * 1.8,
            accent: i % 4 === 0
          });
        }
      }
    }

    function draw() {
      if (!isVisible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      var lineRgb = '168, 85, 247';
      var nodeMain = 'rgba(192, 132, 252, 0.58)';
      var nodeAlt  = 'rgba(56, 189, 248, 0.62)';
      var maxDist = width < 768 ? 115 : 155;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        for (var j = i + 1; j < nodes.length; j++) {
          var m = nodes[j];
          var dx = n.x - m.x;
          var dy = n.y - m.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            var alpha = (1 - dist / maxDist) * 0.24;
            ctx.strokeStyle = 'rgba(' + lineRgb + ',' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }

        var mdx = n.x - mouse.x;
        var mdy = n.y - mouse.y;
        var mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 170) {
          var mAlpha = (1 - mDist / 170) * 0.34;
          ctx.strokeStyle = 'rgba(' + lineRgb + ',' + mAlpha.toFixed(3) + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = n.accent ? nodeAlt : nodeMain;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    }

    canvas.parentElement.addEventListener('mousemove', function(e) {
      var rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }, { passive: true });

    canvas.parentElement.addEventListener('mouseleave', function() {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      var heroObs = new IntersectionObserver(function(entries) {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId) draw();
      }, { threshold: 0.02 });
      heroObs.observe(canvas.parentElement);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    draw();
  })();

  // ── AÑO DINÁMICO EN FOOTER ──────────────────────────────────
  document.querySelectorAll('.footer-year').forEach(function(el) {
    el.textContent = new Date().getFullYear();
  });

  // ── PROGRESS BAR DE SCROLL ──────────────────────────────────
  var progressBar = document.createElement('div');
  progressBar.id = 'scrollProgress';
  document.body.appendChild(progressBar);

  // ── BACK TO TOP ─────────────────────────────────────────────
  var backTop = document.createElement('button');
  backTop.id = 'backToTop';
  backTop.type = 'button';
  backTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
  backTop.setAttribute('aria-label', 'Volver al inicio');
  document.body.appendChild(backTop);

  backTop.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── LISTENER DE SCROLL UNIFICADO (rAF) ──────────────────────
  var navbar = document.querySelector('.navbar-giotech');
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-link-custom[href^="#"]');
  var ticking = false;

  function onScrollUpdate() {
    ticking = false;
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = pct + '%';

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 40);
    }

    backTop.classList.toggle('visible', scrollTop > 400);

    if (sections.length && navLinks.length) {
      var probeY = scrollTop + 130;
      var activeId = '';
      sections.forEach(function(section) {
        if (probeY >= section.offsetTop && probeY < section.offsetTop + section.offsetHeight) {
          activeId = section.id;
        }
      });
      navLinks.forEach(function(link) {
        link.classList.toggle('active', activeId !== '' && link.getAttribute('href') === '#' + activeId);
      });
    }
  }

  window.addEventListener('scroll', function() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollUpdate);
    }
  }, { passive: true });
  onScrollUpdate();

  // ── CIERRE SEGURO DEL MENÚ MÓVIL + SMOOTH SCROLL ────────────
  function closeMobileNav() {
    var navMobile = document.getElementById('navMobile');
    if (navMobile && navMobile.classList.contains('show') && window.bootstrap && bootstrap.Collapse) {
      var bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMobile, { toggle: false });
      if (bsCollapse) bsCollapse.hide();
    }
  }

  document.querySelectorAll('.navbar-mobile-link').forEach(function(link) {
    link.addEventListener('click', closeMobileNav);
  });

  document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (href === '#') {
        if (!this.getAttribute('onclick') && !this.hasAttribute('data-wa')) {
          e.preventDefault();
        }
        return;
      }
      if (href && href.length > 1) {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          closeMobileNav();
        }
      }
    });
  });

  // ── INTERSECTION OBSERVER — REVEAL SUAVE SIN PARPADEO ───────
  if ('IntersectionObserver' in window) {
    var revealTargets = document.querySelectorAll('.demo-card, .stat-card, .cotizador-card, .detail-card, .identity-card');
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealTargets.forEach(function(el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('reveal-on-scroll');
        observer.observe(el);
      }
    });
  }

  // ── TOOLTIPS BOOTSTRAP ──────────────────────────────────────
  if (window.bootstrap && bootstrap.Tooltip) {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function(el) {
      new bootstrap.Tooltip(el, { trigger: 'hover' });
    });
  }

  // ── TOAST NOTIFICACIÓN ──────────────────────────────────────
  window.mostrarToast = function(msg, tipo) {
    var existing = document.getElementById('gioToast');
    if (existing) existing.remove();

    var bg = tipo === 'success'
      ? 'linear-gradient(135deg, #6d28d9, #a855f7)'
      : 'linear-gradient(135deg, #ef4444, #f97316)';

    var toast = document.createElement('div');
    toast.id = 'gioToast';
    toast.setAttribute('role', 'status');
    toast.style.cssText = [
      'position:fixed', 'bottom:100px', 'left:50%', 'transform:translateX(-50%) translateY(20px)',
      'background:' + bg, 'color:#ffffff', 'font-weight:700', 'padding:0.85rem 1.7rem',
      'border-radius:50px', 'font-size:0.9rem', 'z-index:1060', 'opacity:0',
      'transition:all 0.35s ease', 'box-shadow:0 10px 32px rgba(0,0,0,0.4)',
      'font-family:Poppins,sans-serif', 'white-space:nowrap',
      'display:inline-flex', 'align-items:center', 'gap:0.5rem'
    ].join(';');

    var icon = document.createElement('i');
    icon.className = 'bi bi-check-circle-fill';
    toast.appendChild(icon);
    toast.appendChild(document.createTextNode(msg));
    document.body.appendChild(toast);

    requestAnimationFrame(function() {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });
    setTimeout(function() {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(function() { toast.remove(); }, 350);
    }, 3000);
  };

  // ── EFECTO RIPPLE EN BOTONES ────────────────────────────────
  document.querySelectorAll('.btn-primary-giotech, .btn-whatsapp, .btn-outline-giotech').forEach(function(btn) {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function(e) {
      var rect = btn.getBoundingClientRect();
      var ripple = document.createElement('span');
      var size = Math.max(rect.width, rect.height);
      ripple.style.cssText = [
        'position:absolute', 'border-radius:50%',
        'width:' + size + 'px', 'height:' + size + 'px',
        'left:' + (e.clientX - rect.left - size / 2) + 'px',
        'top:' + (e.clientY - rect.top - size / 2) + 'px',
        'background:rgba(255,255,255,0.22)', 'transform:scale(0)',
        'animation:rippleAnim 0.5s linear', 'pointer-events:none'
      ].join(';');
      btn.appendChild(ripple);
      setTimeout(function() { ripple.remove(); }, 550);
    });
  });

});
