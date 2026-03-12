/* ─── All JavaScript for Deploy All The Things landing page ─── */

(() => {
  'use strict';

  // ═══════════════════════════════════════════
  // 1. NAVBAR — scroll behaviour & hamburger
  // ═══════════════════════════════════════════
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateActiveNav();
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  // Close mobile menu on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // Active nav link tracking
  const sections = ['hero','overview','methods','comparison','speaker'];
  function updateActiveNav() {
    const scrollY = window.scrollY + 100;
    sections.forEach(id => {
      const el  = document.getElementById(id);
      const lnk = document.querySelector(`.nav-link[href="#${id}"]`);
      if (!el || !lnk) return;
      const inView = scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight;
      lnk.classList.toggle('active', inView);
    });
  }

  // ═══════════════════════════════════════════
  // 2. TERMINAL TYPING ANIMATION
  // ═══════════════════════════════════════════
  const commands = [
    'docker build -t myapp .',
    'kubectl apply -f deploy.yaml',
    'vercel --prod',
    'git push heroku main',
    'aws lambda update-function-code ...',
    'helm upgrade --install myapp ./chart',
    'npm run build && scp ...',
  ];

  const typedEl = document.getElementById('typed-cmd');
  let cmdIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeCmd() {
    const current = commands[cmdIndex];

    if (isDeleting) {
      charIndex--;
    } else {
      charIndex++;
    }

    typedEl.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 40 : 70;

    if (!isDeleting && charIndex === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      cmdIndex = (cmdIndex + 1) % commands.length;
      delay = 400;
    }

    setTimeout(typeCmd, delay);
  }

  // Kick off after a short delay so the hero animation settles
  setTimeout(typeCmd, 1200);

  // ═══════════════════════════════════════════
  // 3. COUNTER ANIMATION (stat cards)
  // ═══════════════════════════════════════════
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const elapsed  = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  }

  // ═══════════════════════════════════════════
  // 4. INTERSECTION OBSERVER — reveal + counters + timeline
  // ═══════════════════════════════════════════
  const observerOpts = { threshold: 0.12 };

  // Generic reveal
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, observerOpts);

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // Stat counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const numEl = e.target.querySelector('.stat-number');
        if (numEl) animateCounter(numEl);
        counterObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-card').forEach(el => counterObserver.observe(el));

  // Timeline items
  const tlObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        tlObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
    tlObserver.observe(el);
  });

  // Method cards + stat cards + speaker reveal
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
        cardObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.method-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = `opacity 0.6s var(--ease-out) ${i * 0.08}s, transform 0.6s var(--ease-out) ${i * 0.08}s, border-color 0.3s, box-shadow 0.3s`;
    cardObserver.observe(card);
  });

  // Speaker card
  const speakerCard = document.querySelector('.speaker-card');
  if (speakerCard) {
    speakerCard.style.opacity = '0';
    speakerCard.style.transform = 'translateY(30px)';
    speakerCard.style.transition = 'opacity 0.8s var(--ease-out), transform 0.8s var(--ease-out)';
    const speakerObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          speakerObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    speakerObs.observe(speakerCard);
  }

  // ═══════════════════════════════════════════
  // 5. METHOD CARD HOVER GLOW EFFECT (mouse tracking)
  // ═══════════════════════════════════════════
  document.querySelectorAll('.method-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      card.style.setProperty('--mx', `${x}%`);
      card.style.setProperty('--my', `${y}%`);
    });

    // Keyboard accessibility
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.dispatchEvent(new Event('click'));
      }
    });
  });

  // ═══════════════════════════════════════════
  // 6. SCROLL HINT — hide on first scroll
  // ═══════════════════════════════════════════
  const scrollHint = document.getElementById('scroll-hint');
  if (scrollHint) {
    window.addEventListener('scroll', function hideHint() {
      scrollHint.style.opacity = '0';
      scrollHint.style.transition = 'opacity 0.5s ease';
      window.removeEventListener('scroll', hideHint);
    }, { passive: true, once: true });
  }

  // ═══════════════════════════════════════════
  // 7. SMOOTH PARALLAX on orbs (subtle)
  // ═══════════════════════════════════════════
  const orb1 = document.querySelector('.orb-1');
  const orb2 = document.querySelector('.orb-2');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (orb1) orb1.style.transform = `translateY(${y * 0.15}px)`;
    if (orb2) orb2.style.transform = `translateY(${-y * 0.1}px)`;
  }, { passive: true });

  // ═══════════════════════════════════════════
  // 8. TABLE ROWS — animated bars on scroll
  // ═══════════════════════════════════════════
  const tableSection = document.getElementById('comparison');
  const tableObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.bar-wrap').forEach((w, i) => {
        setTimeout(() => {
          w.style.opacity = '1';
        }, i * 80);
      });
      tableObserver.disconnect();
    }
  }, { threshold: 0.2 });

  if (tableSection) tableObserver.observe(tableSection);

})();
