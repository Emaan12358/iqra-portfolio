// ============================================
// MAIN JS - Typewriter + Scroll + Nav
// ============================================

// Typewriter Effect
const roles = [
  'CS Student 🎓',
  'Web Developer 💻',
  'React Enthusiast ⚛️',
  'UI/UX Learner 🎨',
  'Problem Solver 🧩'
];
let roleIndex = 0, charIndex = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typeWrite() {
  if (!tw) return;
  const current = roles[roleIndex];
  if (!deleting) {
    tw.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeWrite, 1800);
      return;
    }
  } else {
    tw.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeWrite, deleting ? 60 : 100);
}
typeWrite();

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Mobile menu toggle
function toggleMenu() {
  document.querySelector('.nav-links').classList.toggle('open');
}

// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Active nav link for current page
const current = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  if (link.getAttribute('href').includes(current)) {
    link.classList.add('active');
  } else {
    link.classList.remove('active');
  }
});
