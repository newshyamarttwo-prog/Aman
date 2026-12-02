/* ==========================================================================
   Aman AI — Simple Vanilla JavaScript (UI, Modals, Billing Toggle, Forms)
   ========================================================================== */

function toggleMobileMenu() {
  var menu = document.getElementById('mobileMenu');
  if (menu) menu.classList.toggle('open');
}

function openModal(id) {
  var modal = document.getElementById(id);
  if (modal) modal.hidden = false;
}

function closeModal(id) {
  var modal = document.getElementById(id);
  if (modal) modal.hidden = true;
}

function openAuth(mode) {
  switchAuth(mode);
  openModal('authModal');
}

function switchAuth(mode) {
  var isLogin = mode === 'login';
  var loginForm = document.getElementById('loginForm');
  var registerForm = document.getElementById('registerForm');
  if (!loginForm || !registerForm) return;

  loginForm.hidden = !isLogin;
  registerForm.hidden = isLogin;
  document.getElementById('loginTab').classList.toggle('active', isLogin);
  document.getElementById('registerTab').classList.toggle('active', !isLogin);
  document.getElementById('authTitle').textContent = isLogin
    ? 'Welcome — Sign in or Register'
    : 'Community Registration';
}

function setBilling(cycle) {
  var monthlyBtn = document.getElementById('monthlyBtn');
  var annualBtn = document.getElementById('annualBtn');
  if (monthlyBtn) monthlyBtn.classList.toggle('active', cycle === 'monthly');
  if (annualBtn) annualBtn.classList.toggle('active', cycle === 'annual');

  var prices = document.querySelectorAll('.price');
  prices.forEach(function (el) {
    el.textContent = cycle === 'annual' ? el.dataset.annual : el.dataset.monthly;
  });
}

function openPlanModal(planName) {
  var title = document.getElementById('planModalTitle');
  if (title) title.textContent = planName + ' — Coming Soon';
  openModal('planModal');
}

function openGallery(title, details) {
  var t = document.getElementById('galleryTitle');
  var d = document.getElementById('galleryDetails');
  if (t) t.textContent = title;
  if (d) d.textContent = details;
  openModal('galleryModal');
}

function submitLogin(event) {
  event.preventDefault();
  var user = document.getElementById('loginUser').value.trim();
  var pass = document.getElementById('loginPass').value;
  var msg = document.getElementById('loginMsg');
  msg.hidden = false;
  msg.textContent = user === 'aman' && pass === 'aman123'
    ? 'Signed in as Aman (Kalaiya, Bara).'
    : 'Demo credentials: aman / aman123';
}

function submitRegister(event) {
  event.preventDefault();
  var msg = document.getElementById('regMsg');
  msg.hidden = false;
  msg.textContent = 'Community group registered successfully with Aman AI!';
  event.target.reset();
}

function submitContact(event) {
  event.preventDefault();
  var name = document.getElementById('cName').value.trim();
  var status = document.getElementById('contactStatus');
  status.hidden = false;
  status.textContent = 'Thank you, ' + name + '! Your message has been received by Aman AI (Kalaiya, Bara).';
  event.target.reset();
}
