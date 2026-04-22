// ===== VELTRUSA CLIENT — SCRIPT.JS =====

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    triggerReveal();
  }, 2200);
});

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const trail = document.getElementById('cursorTrail');
let mx = 0, my = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx - 5 + 'px';
  cursor.style.top = my - 5 + 'px';
  setTimeout(() => {
    trail.style.left = mx - 15 + 'px';
    trail.style.top = my - 15 + 'px';
  }, 80);
});

document.addEventListener('mousedown', () => {
  cursor.style.transform = 'scale(1.8)';
  cursor.style.background = 'var(--accent2)';
});
document.addEventListener('mouseup', () => {
  cursor.style.transform = 'scale(1)';
  cursor.style.background = 'var(--accent)';
});

// ===== PARTICLES =====
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.3;
    this.vy = (Math.random() - 0.5) * 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.size = Math.random() * 1.5 + 0.5;
    this.color = Math.random() > 0.6 ? '#00d4ff' : '#7b2fff';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.fillStyle = this.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  // Draw connections
  particles.forEach((a, i) => {
    particles.slice(i + 1).forEach(b => {
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.save();
        ctx.globalAlpha = (1 - dist / 100) * 0.08;
        ctx.strokeStyle = '#00d4ff';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
        ctx.restore();
      }
    });
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== HAMBURGER =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
function closeMobile() { mobileMenu.classList.remove('open'); }

// ===== TYPING ANIMATION =====
const commands = [
  'enable killAura',
  'set reach 3.5',
  'enable esp',
  'load profile "pro"',
  'enable aimAssist',
  'set velocity 0.2',
  'enable scaffold',
];
let cmdIndex = 0, charIndex = 0, isDeleting = false;
const typingEl = document.getElementById('typingText');

function typeLoop() {
  const current = commands[cmdIndex];
  if (!isDeleting) {
    typingEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typingEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      cmdIndex = (cmdIndex + 1) % commands.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 50 : 90);
}
setTimeout(typeLoop, 3000);

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const start = performance.now();
  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target).toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target.toLocaleString();
  }
  requestAnimationFrame(update);
}

// ===== INTERSECTION OBSERVER =====
function triggerReveal() {
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
      // Animate counters in stats
      el.querySelectorAll('.stat-num').forEach(counter => animateCounter(counter));
    }, i * 150);
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => {
        el.classList.add('visible');
        el.querySelectorAll('.stat-num').forEach(counter => animateCounter(counter));
      }, parseInt(delay));
      observer.unobserve(el);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.module-card, .feature-item').forEach(el => observer.observe(el));

// ===== TAB SWITCHING =====
function switchTab(tab) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.form-body').forEach(f => f.classList.add('hidden'));

  if (tab === 'register') {
    document.querySelectorAll('.tab')[0].classList.add('active');
    document.getElementById('registerForm').classList.remove('hidden');
  } else {
    document.querySelectorAll('.tab')[1].classList.add('active');
    document.getElementById('loginForm').classList.remove('hidden');
  }
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = 'toast ' + type + ' show';
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ===== REGISTER HANDLER =====
function handleRegister() {
  const inputs = document.querySelectorAll('#registerForm .form-input');
  const username = inputs[0].value.trim();
  const email = inputs[1].value.trim();
  const password = inputs[2].value.trim();

  if (!username || !email || !password) {
    showToast('⚠ Please fill in all required fields.', 'error');
    shakeForm();
    return;
  }
  if (!email.includes('@')) {
    showToast('⚠ Please enter a valid email address.', 'error');
    return;
  }
  if (password.length < 6) {
    showToast('⚠ Password must be at least 6 characters.', 'error');
    return;
  }

  // Simulate registration
  const btn = document.querySelector('#registerForm .btn-submit span');
  btn.textContent = 'Creating Account...';
  setTimeout(() => {
    btn.textContent = 'Create Account';
    inputs.forEach(i => i.value = '');
    showToast(`✓ Welcome to Veltrusa, ${username}! Account created.`, 'success');
    launchParticleBurst();
  }, 1500);
}

// ===== LOGIN HANDLER =====
function handleLogin() {
  const inputs = document.querySelectorAll('#loginForm .form-input');
  const user = inputs[0].value.trim();
  const pass = inputs[1].value.trim();

  if (!user || !pass) {
    showToast('⚠ Please enter your credentials.', 'error');
    shakeForm();
    return;
  }

  const btn = document.querySelector('#loginForm .btn-submit span');
  btn.textContent = 'Authenticating...';
  setTimeout(() => {
    btn.textContent = 'Login';
    showToast('✓ Login successful! Welcome back.', 'success');
  }, 1200);
}

// ===== SHAKE FORM =====
function shakeForm() {
  const card = document.querySelector('.reg-form-card');
  card.style.animation = 'shake 0.4s ease';
  setTimeout(() => card.style.animation = '', 400);
}
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `@keyframes shake {
  0%,100%{transform:translateX(0)}
  20%,60%{transform:translateX(-8px)}
  40%,80%{transform:translateX(8px)}
}`;
document.head.appendChild(shakeStyle);

// ===== PARTICLE BURST ON REGISTER =====
function launchParticleBurst() {
  const burst = document.createElement('div');
  burst.style.cssText = `
    position:fixed; top:50%; left:50%;
    transform:translate(-50%,-50%);
    width:200px; height:200px;
    pointer-events:none; z-index:9999;
  `;
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    const angle = (i / 20) * 360;
    const dist = 80 + Math.random() * 60;
    dot.style.cssText = `
      position:absolute; top:50%; left:50%;
      width:6px; height:6px; border-radius:50%;
      background: ${Math.random() > 0.5 ? '#00d4ff' : '#7b2fff'};
      box-shadow: 0 0 8px currentColor;
      animation: burstDot 0.8s ease forwards;
      --tx: ${Math.cos(angle * Math.PI / 180) * dist}px;
      --ty: ${Math.sin(angle * Math.PI / 180) * dist}px;
    `;
    burst.appendChild(dot);
  }
  const burstStyle = document.createElement('style');
  burstStyle.textContent = `@keyframes burstDot {
    from{transform:translate(-50%,-50%) translate(0,0); opacity:1}
    to{transform:translate(-50%,-50%) translate(var(--tx),var(--ty)); opacity:0}
  }`;
  document.head.appendChild(burstStyle);
  document.body.appendChild(burst);
  setTimeout(() => { document.body.removeChild(burst); }, 900);
}

// ===== SMOOTH SCROLL FOR NAV LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== CARD HOVER PARALLAX =====
document.querySelectorAll('.module-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    card.style.transform = `translateY(-5px) rotateX(${-y}deg) rotateY(${x}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});
