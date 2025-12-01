// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link, .hero-cta a, .logo-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('#')) return;

    event.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;

    window.scrollTo({
      top: target.offsetTop - 72,
      behavior: 'smooth',
    });

    // Update active state on header nav only
    if (link.classList.contains('nav-link')) {
      document.querySelectorAll('.nav-link').forEach((nav) => nav.classList.remove('active'));
      link.classList.add('active');
    }

    // Close mobile nav if open
    const nav = document.querySelector('.nav');
    const toggle = document.querySelector('.nav-toggle');
    if (nav && toggle && nav.classList.contains('is-open')) {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
    }
  });
});

// Mobile navigation toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav');

if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open');
  });
}

// Simple contact form handling (front-end only)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(contactForm);
    const name = (data.get('name') || '').toString().trim();

    // Very light validation (HTML5 required attributes already help)
    if (!name) {
      formStatus.textContent = 'Please enter your name.';
      formStatus.classList.remove('success');
      formStatus.classList.add('error');
      return;
    }

    // You can replace this with a real backend / email service later
    formStatus.textContent = `Thank you, ${name}. We have received your message.`;
    formStatus.classList.remove('error');
    formStatus.classList.add('success');
    contactForm.reset();
  });
}

// Set current year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear().toString();
}


