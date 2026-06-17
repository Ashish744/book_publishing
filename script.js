/* ── Loader ── */
const loader = document.getElementById('loader');
if (loader) {
  window.addEventListener('load', () => {
    setTimeout(() => { loader.classList.add('done'); }, 1900);
  });
}

/* ── Cursor glow ── */
const glow = document.getElementById('cursorGlow');
if (glow) {
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
const backTop = document.getElementById('backTop');
if (navbar && backTop) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    backTop.classList.toggle('show', window.scrollY > 400);
  });
}

/* ── Hamburger ── */
const ham = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (ham && navLinks) {
  ham.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = ham.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navLinks.classList.remove('open');
  }));
}

/* ── Scroll reveal ── */
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
if ('IntersectionObserver' in window && reveals.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseFloat(entry.target.style.transitionDelay || 0) * 1000;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach(el => observer.observe(el));
}

/* ── Floating particles ── */
function spawnParticle() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left = Math.random() * 100 + 'vw';
  p.style.animationDuration = (8 + Math.random() * 12) + 's';
  p.style.animationDelay = (Math.random() * 4) + 's';
  p.style.width = p.style.height = (2 + Math.random() * 4) + 'px';
  hero.appendChild(p);
  setTimeout(() => p.remove(), 20000);
}
setInterval(spawnParticle, 1200);

/* ── Active nav link highlight ── */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === '#' + current) a.style.color = 'var(--gold)';
  });
});

/* ── Typewriter cycling headline ── */
const words = ['Published', 'Celebrated', 'Discovered', 'Remembered'];
let wi = 0, ci = 0, deleting = false;
const target = document.querySelector('.hero-headline em');
function typeIt() {
  if (!target) return;

  const word = words[wi];
  if (!deleting) {
    target.textContent = word.slice(0, ++ci);
    if (ci === word.length) { deleting = true; setTimeout(typeIt, 2000); return; }
  } else {
    target.textContent = word.slice(0, --ci);
    if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
  }
  setTimeout(typeIt, deleting ? 60 : 100);
}
if (target) setTimeout(typeIt, 2200);

/* ── Contact form validation and feedback ── */
const contactForm = document.getElementById('contactForm');
const fullNameInput = document.getElementById('fullName');

if (contactForm && fullNameInput) {
  fullNameInput.addEventListener('input', () => {
    fullNameInput.value = fullNameInput.value.replace(/[^A-Za-z\s'-]/g, '');
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const btn = contactForm.querySelector('.btn-primary');
    const span = btn.querySelector('span');
    span.textContent = 'Message Sent ✓';
    btn.style.background = 'var(--sage)';
    contactForm.reset();

    setTimeout(() => {
      span.textContent = 'Send Message →';
      btn.style.background = '';
    }, 3000);
  });
}

/* ── Footer newsletter feedback ── */
document.querySelectorAll('.newsletter-form').forEach(form => {
  const input = form.querySelector('input[type="email"]');
  const button = form.querySelector('button');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!input.checkValidity()) {
      input.reportValidity();
      return;
    }

    button.textContent = 'Subscribed ✓';
    button.style.background = 'var(--sage)';
    input.value = '';

    setTimeout(() => {
      button.textContent = 'Subscribe';
      button.style.background = '';
    }, 3000);
  });
});
