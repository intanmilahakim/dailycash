/**
 * profile.js — Profile page actions
 */
const Profile = (() => {

  function editName() {
    const current = document.getElementById('profileName').textContent;
    const name = window.prompt('Nama tampilan:', current);
    if (name && name.trim()) {
      const trimmed = name.trim();
      document.getElementById('profileName').textContent   = trimmed;
      document.getElementById('greetName').innerHTML       = trimmed + ' <span>👋</span>';
      document.getElementById('bigAvatar').textContent     = trimmed[0].toUpperCase();
      document.getElementById('userAvatar').textContent    = trimmed[0].toUpperCase();
      UI.toast('✅ Profil diperbarui');
    }
  }

  function clearAll() {
    UI.alert('🗑️', 'Hapus Semua Data', 'Semua transaksi akan dihapus permanen. Tindakan ini tidak dapat dibatalkan.', () => {
      DB.clear();
      Dashboard.render();
      TxList.render('all');
      UI.toast('🗑️ Semua data dihapus');
    });
  }

  function about() {
    UI.alert(
      '💰',
      'DailyCash v1.0',
      'Aplikasi manajemen keuangan pribadi berbasis mobile.\n\nDibuat oleh: Intan Mila Hakim (2024592010117)\nProgram Studi Teknologi Informasi Semester 6\nInstitut Teknologi dan Kesehatan Aspirasi · 2025/2026',
      null,
      'Tutup',
      'alert-cancel'
    );
  }

  return { editName, clearAll, about };
})();
