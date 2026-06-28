// ── YEAR IN FOOTER ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── NAVBAR: add shadow on scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

// ── MOBILE MENU TOGGLE ──
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── SCROLL REVEAL ──
// Add the "reveal" class to any element you want to animate in.
// It fades + slides up when it enters the viewport.
const revealElements = document.querySelectorAll(
  '.section-title, .section-label, .about-text, .stat-card, ' +
  '.skill-group, .project-card, .contact-item, .contact-intro'
);

revealElements.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate only once
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach(el => observer.observe(el));
