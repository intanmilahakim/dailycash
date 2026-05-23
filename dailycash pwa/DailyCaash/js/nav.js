/**
 * nav.js — Page navigation
 */
const Nav = (() => {
  const PAGE_IDS = {
    dashboard: 'pageDashboard',
    transaksi: 'pageTranaksi',
    laporan:   'pageLaporan',
    profil:    'pageProfil',
  };
  const TITLES = {
    dashboard: 'Dashboard',
    transaksi: 'Transaksi',
    laporan:   'Laporan',
    profil:    'Profil',
  };

  function go(name) {
    // Hide all pages
    Object.values(PAGE_IDS).forEach(id => {
      document.getElementById(id).classList.remove('active');
    });
    // Deactivate all nav items
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));

    // Show target
    document.getElementById(PAGE_IDS[name]).classList.add('active');
    const navEl = document.getElementById('nav-' + name);
    if (navEl) navEl.classList.add('active');
    document.getElementById('pageTitle').textContent = TITLES[name] || name;

    // Refresh page-specific data
    if (name === 'dashboard') Dashboard.render();
    if (name === 'transaksi') TxList.render('all');
    if (name === 'laporan')   Laporan.render();
  }

  return { go };
})();
