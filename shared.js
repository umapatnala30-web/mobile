// Fade in on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('in'), i * 80);
  });
}, { threshold: 0.08 });
document.querySelectorAll('.fade').forEach(el => io.observe(el));

// Download tabs
function dlTab(btn, id) {
  document.querySelectorAll('.dl-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.dl-panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

// Login tabs
function loginTab(btn, id) {
  document.querySelectorAll('.ltab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.ltcont').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(id).classList.add('active');
}

// Send OTP
function sendOtp() {
  const f = document.getElementById('otp-field');
  const v = document.getElementById('otp-verify');
  const b = document.getElementById('otp-send');
  if (f) f.style.display = 'block';
  if (v) v.style.display = 'block';
  if (b) { b.textContent = 'OTP Sent ✓'; b.style.background = '#1a5c2a'; }
}

// Login success
function doLogin(e) {
  e.preventDefault();
  const box = document.querySelector('.login-body');
  box.innerHTML = '<div style="text-align:center;padding:36px 0"><div style="font-size:52px;margin-bottom:14px">✅</div><h3 style="font-family:Playfair Display,serif;color:#1a5c2a;font-size:22px;margin-bottom:8px">Login Successful!</h3><p style="color:#6b6b6b;font-size:14px;margin-bottom:20px">Welcome back! Redirecting to your member dashboard...</p><a href="index.html" class="btn btn-g">Back to Home</a></div>';
}

// Register success
function doRegister(e) {
  e.preventDefault();
  const form = document.getElementById('reg-form');
  const success = document.getElementById('reg-success');
  if (form) form.style.display = 'none';
  if (success) success.style.display = 'block';
}

// Map interaction
function initMap() {
  document.querySelectorAll('.dist-shape').forEach(s => {
    s.addEventListener('click', function () {
      const d = this.dataset;
      const box = document.getElementById('map-sel');
      if (!box) return;
      box.innerHTML = `<h3>📍 ${d.name}</h3>
        <p style="font-size:13px;color:#6b6b6b;margin-bottom:10px">Main crops: ${d.crops}</p>
        <div class="sd-g">
          <div class="sd-i"><span class="sd-num">${Number(d.members).toLocaleString()}</span><div class="sd-lbl">Members</div></div>
          <div class="sd-i"><span class="sd-num">${d.villages}</span><div class="sd-lbl">Villages</div></div>
        </div>
        <div style="margin-top:14px"><a href="register.html" class="btn btn-g" style="font-size:12px;padding:8px 16px">Register from ${d.name}</a></div>`;
    });

    s.addEventListener('mouseenter', function () {
      const svg = this.closest('svg');
      const b = this.getBBox();
      const x = b.x + b.width / 2 - 70, y = b.y - 62;
      const get = id => svg.getElementById(id);
      if (get('tt-bg')) { get('tt-bg').setAttribute('x', x); get('tt-bg').setAttribute('y', y); get('tt-bg').setAttribute('opacity', '0.92'); }
      if (get('tt-name')) { get('tt-name').setAttribute('x', x + 8); get('tt-name').setAttribute('y', y + 18); get('tt-name').setAttribute('opacity', '1'); get('tt-name').textContent = this.dataset.name; }
      if (get('tt-mem')) { get('tt-mem').setAttribute('x', x + 8); get('tt-mem').setAttribute('y', y + 34); get('tt-mem').setAttribute('opacity', '1'); get('tt-mem').textContent = this.dataset.members + ' members'; }
      if (get('tt-vil')) { get('tt-vil').setAttribute('x', x + 8); get('tt-vil').setAttribute('y', y + 49); get('tt-vil').setAttribute('opacity', '1'); get('tt-vil').textContent = this.dataset.villages + ' villages'; }
      this.style.opacity = '0.72';
    });

    s.addEventListener('mouseleave', function () {
      const svg = this.closest('svg');
      ['tt-bg', 'tt-name', 'tt-mem', 'tt-vil'].forEach(id => {
        const el = svg.getElementById(id);
        if (el) el.setAttribute('opacity', '0');
      });
      this.style.opacity = '1';
    });
  });
}

if (document.querySelector('.dist-shape')) initMap();

// Counter animation
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const dur = 1500, start = performance.now();
      const run = now => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = Math.floor(p * target).toLocaleString() + suffix;
        if (p < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
      cio.unobserve(el);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
