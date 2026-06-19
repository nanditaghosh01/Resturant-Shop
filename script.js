/* ============================================
   EMBER & GOLD – LUXURY RESTAURANT JS
   ============================================ */
'use strict';

// ============================================
// LOADER
// ============================================
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  if (!fill) return;

  setTimeout(() => {
    fill.style.width = '100%';
  }, 100);

  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    initAllAnimations();
  }, 2200);
});

document.body.style.overflow = 'hidden';

// ============================================
// CUSTOM CURSOR
// ============================================
function initCursor() {
  const cursor = document.getElementById('cursor');
  const glow = document.getElementById('cursorGlow');
  if (!cursor || !glow) return;

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.12;
    glowY += (mouseY - glowY) * 0.12;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  document.querySelectorAll('a, button, .magnetic-btn, .dish-card, .gallery-item, .menu-tab').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('expanded');
      glow.classList.add('expanded');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('expanded');
      glow.classList.remove('expanded');
    });
  });
}

// ============================================
// SCROLL PROGRESS
// ============================================
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = ((window.scrollY / total) * 100) + '%';
  }, { passive: true });
}

// ============================================
// PARTICLES CANVAS
// ============================================
function initParticles() {
  const canvas = document.getElementById('particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });

  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -Math.random() * 0.4 - 0.1,
    r: Math.random() * 2 + 0.5,
    alpha: Math.random() * 0.4 + 0.1,
    color: Math.random() > 0.5 ? '226,162,77' : '199,107,42',
  }));

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.alpha += (Math.random() - 0.5) * 0.01;
      p.alpha = Math.max(0.05, Math.min(0.5, p.alpha));

      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10 || p.x > canvas.width + 10) p.x = Math.random() * canvas.width;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu?.classList.toggle('open');
    document.body.classList.toggle('menu-open');
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      mobileMenu?.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
}

// ============================================
// HERO PARALLAX / MOUSE FOLLOW
// ============================================
function initHeroInteraction() {
  const wrap = document.getElementById('heroImageWrap');
  if (!wrap) return;

  let heroRect = wrap.getBoundingClientRect();
  window.addEventListener('resize', () => heroRect = wrap.getBoundingClientRect());

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    wrap.style.transform = `translateY(${Math.sin(Date.now() / 2000) * -18}px) rotateY(${dx * 4}deg) rotateX(${-dy * 3}deg)`;
  });
}

// ============================================
// SCROLL REVEAL
// ============================================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => observer.observe(el));
}

// ============================================
// ANIMATED COUNTERS
// ============================================
function initCounters() {
  const counters = document.querySelectorAll('.stat-count');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      const suffix = target >= 1000 ? '+' : target === 98 ? '%' : '';
      const duration = 2000;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.floor(eased * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString() + suffix;
      }
      requestAnimationFrame(update);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ============================================
// MENU DATA & SHOWCASE
// ============================================
const menuData = {
  burgers: [
    { name: 'Wagyu Ember Burger', desc: 'A5 Wagyu, smoked gouda, onion jam', price: '₹900', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&q=80' },
    { name: 'Truffle Mushroom Stack', desc: 'Portobello, black truffle aioli, brie', price: '₹800', img: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=200&q=80' },
    { name: 'Lobster Brioche Burger', desc: 'Butter-poached lobster, avocado, saffron mayo', price: '₹1,000', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA1tLRCVLv8jprkZMH6w4Kn9a5LfnCnEzScS7rNy1eM9nd88XBX_ZHH6U&s=10' },
    { name: 'Classic Gold Smash', desc: 'Double smash patty, aged cheddar, secret sauce', price: '₹1,200', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&q=80' },
    { name: 'Pulled Duck Confit', desc: '8-hour slow duck, fig compote, brioche', price: '₹750', img: 'https://images.unsplash.com/photo-1582196016295-f8c8bd4b3a99?w=200&q=80' },
    { name: 'Ember Spicy Crispy', desc: 'Buttermilk fried chicken, ghost pepper glaze', price: '₹1,300', img: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=200&q=80' },
  ],
  pizza: [
    { name: 'Burrata & Fig', desc: 'Fresh burrata, caramelised figs, prosciutto', price: '₹1,100', img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&q=80' },
    { name: 'Black Truffle Bianca', desc: 'White sauce, black truffle, fontina', price: '₹800', img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=200&q=80' },
    { name: 'Nduja & Honey', desc: 'Spicy Nduja, buffalo mozzarella, wild honey', price: '₹900', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&q=80' },
    { name: 'Four Cheese Gold', desc: 'Parmesan, gorgonzola, taleggio, mozzarella', price: '₹1,600', img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&q=80' },
    { name: 'Lobster Bisque Pizza', desc: 'Lobster reduction base, claw meat, chive', price: '₹850', img: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=200&q=80' },
    { name: 'Wild Mushroom Foresta', desc: 'Porcini, shiitake, truffle oil drizzle', price: '₹950', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=200&q=80' },
  ],
  pasta: [
    { name: 'Black Truffle Tagliolini', desc: 'Hand-rolled, 24hr truffle, aged Parmesan', price: '₹600', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80' },
    { name: 'Lobster Spaghetti', desc: 'Half lobster, cherry tomato, bottarga', price: '₹700', img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=200&q=80' },
    { name: 'Squid Ink Linguine', desc: 'Crab, squid ink, lemon, capers', price: '₹850', img: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&q=80' },
    { name: 'Cacio e Pepe Gold', desc: 'Spaghetti, Pecorino, Parmesan, tellicherry pepper', price: '₹550', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=200&q=80' },
    { name: 'Pappardelle Cinghiale', desc: 'Wild boar ragù, fresh pasta, rosemary', price: '₹1,000', img: 'https://images.unsplash.com/photo-1551183053-bf91798d9b52?w=200&q=80' },
    { name: 'Ricotta Gnudi', desc: 'Ricotta dumplings, sage butter, walnuts', price: '₹1,500', img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=200&q=80' },
  ],
  desserts: [
    { name: 'Dark Chocolate Fondant', desc: 'Valrhona ganache, vanilla gelato, gold leaf', price: '₹800', img: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=200&q=80' },
    { name: 'Burnt Basque Cheesecake', desc: 'Caramelised crust, seasonal berry compote', price: '₹900', img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=200&q=80' },
    { name: 'Mango Passion Tart', desc: 'Alphonso mango, passionfruit curd, meringue', price: '₹1,000', img: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=200&q=80' },
    { name: 'Saffron Panna Cotta', desc: 'Kesar, rose water, pistachio brittle', price: '₹1,100', img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=200&q=80' },
    { name: 'Tarte Tatin', desc: 'Caramelised apple, flaky pastry, crème fraîche', price: '₹1,200', img: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=200&q=80' },
    { name: 'Petit Fours Ensemble', desc: 'Chef\'s selection of 6 miniature confections', price: '₹900', img: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=200&q=80' },
  ],
  drinks: [
    { name: 'Ember Sour', desc: 'Mezcal, amber sugar, lemon, egg white foam', price: '₹800', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=200&q=80' },
    { name: 'Golden Negroni', desc: 'Gin, saffron Campari, sweet vermouth', price: '₹750', img: 'https://images.unsplash.com/photo-1551751299-1b51cab2694c?w=200&q=80' },
    { name: 'Rose & Fig Spritz', desc: 'Sparkling rosé, fig syrup, elderflower', price: '₹650', img: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=200&q=80' },
    { name: 'Charcoal Lemonade', desc: 'Activated charcoal, yuzu, honey, mint', price: '₹450', img: 'https://images.unsplash.com/photo-1562702673-be47a6a90f03?w=200&q=80' },
    { name: 'Vintage Champagne', desc: 'Moët & Chandon Brut Impérial, 2020', price: '₹2,400', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&q=80' },
    { name: 'Masala Chai Martini', desc: 'Vodka, chai concentrate, cardamom cream', price: '₹700', img: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=200&q=80' },
  ],
};

function initMenu() {
  const tabs = document.querySelectorAll('.menu-tab');
  const container = document.getElementById('menuItems');
  if (!container) return;

  function renderMenu(cat) {
    const items = menuData[cat] || [];
    container.innerHTML = '';
    container.style.animation = 'none';
    container.offsetHeight; // reflow
    container.style.animation = '';

    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'menu-item';
      div.innerHTML = `
        <div class="menu-item-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="menu-item-info">
          <div class="menu-item-name">${item.name}</div>
          <div class="menu-item-desc">${item.desc}</div>
        </div>
        <div class="menu-item-price">${item.price}</div>
      `;
      container.appendChild(div);
    });
  }

  renderMenu('burgers');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMenu(tab.dataset.cat);
    });
  });
}

// ============================================
// TESTIMONIALS SLIDER
// ============================================
function initTestimonials() {
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testiDots');
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoTimer;
  let isDragging = false;
  let dragStart = 0;
  let dragCurrent = 0;

  function getVisible() {
    return window.innerWidth <= 640 ? 1 : window.innerWidth <= 900 ? 2 : 3;
  }

  function getMaxIndex() {
    return Math.max(0, total - getVisible());
  }

  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i <= getMaxIndex(); i++) {
      const dot = document.createElement('div');
      dot.className = 'testi-dot' + (i === current ? ' active' : '');
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    }
  }

  function updateDots() {
    if (!dotsContainer) return;
    dotsContainer.querySelectorAll('.testi-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
  }

  function goTo(index) {
    current = Math.max(0, Math.min(index, getMaxIndex()));
    const cardW = cards[0]?.offsetWidth || 0;
    const gap = 24;
    track.style.transform = `translateX(-${current * (cardW + gap)}px)`;
    updateDots();
  }

  function next() { goTo(current >= getMaxIndex() ? 0 : current + 1); }
  function prev() { goTo(current <= 0 ? getMaxIndex() : current - 1); }

  prevBtn?.addEventListener('click', () => { prev(); resetAuto(); });
  nextBtn?.addEventListener('click', () => { next(); resetAuto(); });

  function startAuto() { autoTimer = setInterval(next, 4000); }
  function resetAuto() { clearInterval(autoTimer); startAuto(); }

  // Drag / Touch
  function onDragStart(x) { isDragging = true; dragStart = x; track.style.transition = 'none'; }
  function onDragMove(x) {
    if (!isDragging) return;
    dragCurrent = x;
    const diff = dragCurrent - dragStart;
    const cardW = cards[0]?.offsetWidth || 0;
    const gap = 24;
    const base = current * (cardW + gap);
    track.style.transform = `translateX(${-(base - diff)}px)`;
  }
  function onDragEnd() {
    if (!isDragging) return;
    isDragging = false;
    track.style.transition = '';
    const diff = dragCurrent - dragStart;
    if (diff < -50) next();
    else if (diff > 50) prev();
    else goTo(current);
    resetAuto();
  }

  track.addEventListener('mousedown', e => onDragStart(e.clientX));
  document.addEventListener('mousemove', e => onDragMove(e.clientX));
  document.addEventListener('mouseup', onDragEnd);
  track.addEventListener('touchstart', e => onDragStart(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchmove', e => onDragMove(e.touches[0].clientX), { passive: true });
  track.addEventListener('touchend', onDragEnd);

  window.addEventListener('resize', () => { buildDots(); goTo(0); });

  buildDots();
  startAuto();
}

// ============================================
// RESERVATION FORM
// ============================================
function initReservation() {
  const btn = document.getElementById('resSubmit');
  const form = document.getElementById('resForm');
  const success = document.getElementById('resSuccess');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const name = document.getElementById('resName')?.value.trim();
    const email = document.getElementById('resEmail')?.value.trim();
    const guests = document.getElementById('resGuests')?.value;
    const date = document.getElementById('resDate')?.value;
    const time = document.getElementById('resTime')?.value;

    if (!name || !email || !guests || !date || !time) {
      btn.style.background = 'linear-gradient(135deg, #c0392b, #e74c3c)';
      btn.querySelector('span').textContent = 'Please fill all required fields';
      setTimeout(() => {
        btn.style.background = '';
        btn.querySelector('span').textContent = 'Confirm Reservation';
      }, 2000);
      return;
    }

    btn.querySelector('span').textContent = 'Confirming…';
    btn.disabled = true;

    setTimeout(() => {
      if (form) form.style.display = 'none';
      if (success) success.style.display = 'block';
    }, 1200);
  });
}

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// MAGNETIC BUTTONS
// ============================================
function initMagnetic() {
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ============================================
// NEWSLETTER
// ============================================
function initNewsletter() {
  const btn = document.getElementById('newsletterBtn');
  const input = document.getElementById('newsletterEmail');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    const val = input.value.trim();
    if (!val || !val.includes('@')) {
      input.style.borderColor = '#e74c3c';
      setTimeout(() => input.style.borderColor = '', 1500);
      return;
    }
    btn.textContent = '✓';
    btn.style.background = 'linear-gradient(135deg, #2ecc71, #27ae60)';
    input.value = '';
    input.placeholder = 'You\'re on the list!';
    setTimeout(() => {
      btn.textContent = '→';
      btn.style.background = '';
      input.placeholder = 'Your email address';
    }, 3000);
  });
}

// ============================================
// RIPPLE EFFECT
// ============================================
function initRipples() {
  document.querySelectorAll('.btn-primary, .btn-ghost, .dish-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        width: ${size}px; height: ${size}px;
        left: ${e.clientX - rect.left - size / 2}px;
        top: ${e.clientY - rect.top - size / 2}px;
        background: rgba(255,255,255,0.25);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  const style = document.createElement('style');
  style.textContent = `@keyframes rippleEffect { to { transform: scale(4); opacity: 0; } }`;
  document.head.appendChild(style);
}

// ============================================
// FLOATING ANIMATION FOR HERO (continuous)
// ============================================
function initHeroFloat() {
  const wrap = document.getElementById('heroImageWrap');
  if (!wrap) return;

  let t = 0;
  let mouseRotY = 0, mouseRotX = 0;
  let targetRotY = 0, targetRotX = 0;

  document.addEventListener('mousemove', (e) => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    targetRotY = ((e.clientX - cx) / cx) * 5;
    targetRotX = -((e.clientY - cy) / cy) * 3;
  });

  function tick() {
    t += 0.016;
    mouseRotY += (targetRotY - mouseRotY) * 0.05;
    mouseRotX += (targetRotX - mouseRotX) * 0.05;
    const floatY = Math.sin(t * 0.5) * 15;
    wrap.style.transform = `translateY(${floatY}px) rotateY(${mouseRotY}deg) rotateX(${mouseRotX}deg)`;
    requestAnimationFrame(tick);
  }
  tick();
}

// ============================================
// AMBIENT BACKGROUND GLOW (follows mouse)
// ============================================
function initAmbientGlow() {
  const hero = document.querySelector('.hero-bg-glow');
  if (!hero) return;

  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    hero.style.left = (x - 25) + '%';
    hero.style.top = (y - 25) + '%';
  });
}

// ============================================
// ADD HOVER GLOW TO DISH CARDS
// ============================================
function initCardGlow() {
  document.querySelectorAll('.dish-card, .stat-card, .testimonial-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `
        radial-gradient(circle at ${x}px ${y}px, rgba(226,162,77,0.06), var(--glass-bg) 50%)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });
}

// ============================================
// SECTION ENTRANCE ANIMATIONS
// ============================================
function initStaggeredEntrance() {
  document.querySelectorAll('.dish-card, .stat-card').forEach((card, i) => {
    if (!card.classList.contains('reveal-up')) {
      card.classList.add('reveal-up');
      card.dataset.delay = (i % 4) * 100;
    }
  });
}

// ============================================
// MASTER INIT
// ============================================
function initAllAnimations() {
  initCursor();
  initScrollProgress();
  initParticles();
  initNavbar();
  initHeroFloat();
  initAmbientGlow();
  initScrollReveal();
  initCounters();
  initMenu();
  initTestimonials();
  initReservation();
  initBackToTop();
  initMagnetic();
  initNewsletter();
  initRipples();
  initCardGlow();
  initStaggeredEntrance();

  // Trigger reveal for visible elements
  setTimeout(() => {
    document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('visible');
      }
    });
  }, 100);
}

// Fallback if load already fired
if (document.readyState === 'complete') {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  if (fill) fill.style.width = '100%';
  setTimeout(() => {
    loader?.classList.add('hidden');
    document.body.style.overflow = '';
    initAllAnimations();
  }, 800);
}