// Mobile menu
const nav = document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// News category filter
const chips = document.querySelectorAll('.chip');
const cards = document.querySelectorAll('.card');
chips.forEach(chip => chip.addEventListener('click', () => {
  chips.forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  const cat = chip.dataset.cat;
  cards.forEach(card => card.classList.toggle('hide', cat !== 'all' && card.dataset.cat !== cat));
}));

// Contact form (demo only - connect to your backend/email service)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formMsg').textContent = 'Thank you! Your message has been sent.';
  e.target.reset();
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
