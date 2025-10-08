// Mobile nav toggle
const toggleBtn = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggleBtn && nav) {
  toggleBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
    const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!expanded));
  });
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Back to top
const toTop = document.getElementById('toTop');
if (toTop) toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// Newsletter
const nl = document.getElementById('newsletterForm');
if (nl) {
  nl.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('nlEmail').value.trim();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) { alert('Please enter a valid email.'); return; }
    alert('Subscribed! Welcome to StartRight updates.');
    nl.reset();
  });
}

// Contact form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get('name')||'').trim();
    const email = String(data.get('email')||'').trim();
    const message = String(data.get('message')||'').trim();
    const bud = String(data.get('budget')||'').trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !validEmail || message.length < 5 || !bud) {
      alert('Please fill all fields with a valid email and a message (5+ chars).');
      return;
    }
    alert('Thanks! Your message was sent.');
    contactForm.reset();
  });
}

// Pricing toggle (monthly/yearly)
const togglePlan = document.getElementById('togglePlan');
if (togglePlan) {
  const prices = document.querySelectorAll('.price');
  const update = () => {
    prices.forEach(p => {
      const month = p.getAttribute('data-month');
      const year = p.getAttribute('data-year');
      p.textContent = togglePlan.checked ? year : month;
    });
  };
  togglePlan.addEventListener('change', update);
  update();
}

// Tools mini-apps
const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
  calcBtn.addEventListener('click', () => {
    const h = parseFloat(document.getElementById('tHours').value || '0');
    const r = parseFloat(document.getElementById('tRate').value || '0');
    const out = document.getElementById('calcOut');
    const total = Math.max(0, Math.round(h * r));
    if (out) out.textContent = '£' + total.toLocaleString();
  });
}
const headlineBtn = document.getElementById('headlineBtn');
if (headlineBtn) {
  headlineBtn.addEventListener('click', () => {
    const kw = (document.getElementById('kw').value || 'your business').trim();
    const out = document.getElementById('headlineOut');
    if (out) out.textContent = `Launch a standout ${kw} brand in one week.`;
  });
}
