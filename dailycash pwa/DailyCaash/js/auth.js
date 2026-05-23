/**
 * auth.js — Login / logout logic
 */
const Auth = (() => {
  const USERS = {
    admin: 'admin123',
    intan: 'aspirasi2025',
  };

  let _currentUser = null;

  function currentUser() { return _currentUser; }

  function login() {
    const u     = document.getElementById('loginUser').value.trim().toLowerCase();
    const p     = document.getElementById('loginPass').value;
    const errEl = document.getElementById('loginError');

    if (!u || !p) {
      errEl.textContent = '⚠️ Username dan password wajib diisi';
      return;
    }
    if (!USERS[u] || USERS[u] !== p) {
      errEl.textContent = '❌ Username atau password salah';
      document.getElementById('loginPass').value = '';
      return;
    }
    errEl.textContent = '';
    _currentUser = u;
    DB.saveSession(u);
    // load() adalah async — tunggu selesai baru tampilkan app
    DB.load().then(() => _onLoggedIn(u));
  }

  function logout() {
    UI.alert('🚪', 'Keluar', 'Yakin ingin keluar dari aplikasi?\nData kamu tetap tersimpan.', () => {
      _currentUser = null;
      DB.clearSession();
      document.getElementById('appScreen').classList.remove('active');
      document.getElementById('loginScreen').classList.add('active');
      document.getElementById('loginUser').value = '';
      document.getElementById('loginPass').value = '';
    });
  }

  function _onLoggedIn(u) {
    document.getElementById('loginScreen').classList.remove('active');
    document.getElementById('appScreen').classList.add('active');

    const name = Utils.capitalize(u);
    document.getElementById('greetName').innerHTML     = name + ' <span>👋</span>';
    document.getElementById('profileName').textContent = name;
    document.getElementById('userAvatar').textContent  = u[0].toUpperCase();
    document.getElementById('bigAvatar').textContent   = u[0].toUpperCase();

    Nav.go('dashboard');
  }

  function tryAutoLogin() {
    const saved = DB.loadSession();
    if (saved && USERS[saved]) {
      _currentUser = saved;
      // Tunggu data selesai dimuat sebelum tampilkan app
      DB.load().then(() => _onLoggedIn(saved));
    }
  }

  // Enter key pada form login
  document.addEventListener('keydown', e => {
    if (e.key === 'Enter' &&
        document.getElementById('loginScreen').classList.contains('active')) {
      login();
    }
  });

  return { login, logout, currentUser, tryAutoLogin };
})();
