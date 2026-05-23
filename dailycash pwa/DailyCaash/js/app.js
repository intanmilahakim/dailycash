/**
 * app.js — Utilities & app initialisation
 */

// ════════════════════════════════════
// UTILITIES
// ════════════════════════════════════
const Utils = (() => {
  const CAT_EMOJI = {
    Makanan:    '🍔', Transport:  '🚗', Belanja:   '🛍️',
    Pendidikan: '📚', Hiburan:    '🎮', Kesehatan: '💊',
    Tagihan:    '💡', Gaji:       '💼', Beasiswa:  '🎓',
    Lainnya:    '📦',
  };
  const DAY_NAMES   = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const MONTH_NAMES = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];

  function formatRp(n) {
    if (n >= 1_000_000) return 'Rp ' + (n / 1_000_000).toFixed(1).replace('.0','') + 'jt';
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  function formatDate(str) {
    const d         = new Date(str + 'T00:00:00');
    const today     = todayStr();
    const yest      = new Date(); yest.setDate(yest.getDate() - 1);
    const yesterday = yest.toISOString().split('T')[0];
    if (str === today)     return 'Hari ini';
    if (str === yesterday) return 'Kemarin';
    return `${DAY_NAMES[d.getDay()]}, ${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
  }

  function todayStr() { return new Date().toISOString().split('T')[0]; }
  function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function txItemHTML(t, withActions = false) {
    const emoji = CAT_EMOJI[t.cat] || '💵';
    const deleteBtn = withActions
      ? `<button class="tx-delete-btn" onclick="event.stopPropagation(); _deleteTx(${t.id})">Hapus</button>`
      : '';
    return `<div class="tx-item" ${withActions ? `onclick="Modal.open(${t.id})"` : ''}>
      <div class="tx-icon ${t.type}">${emoji}</div>
      <div class="tx-info">
        <div class="tx-name">${t.desc}</div>
        <div class="tx-meta">${t.cat} · ${formatDate(t.date)}</div>
      </div>
      <div>
        <div class="tx-amount ${t.type}">${t.type === 'income' ? '+' : '-'}${formatRp(t.amount)}</div>
        ${deleteBtn}
      </div>
    </div>`;
  }

  return { formatRp, formatDate, todayStr, capitalize, txItemHTML };
})();

// ════════════════════════════════════
// GLOBAL HELPER (dipanggil dari HTML)
// ════════════════════════════════════
function _deleteTx(id) {
  UI.alert('🗑️', 'Hapus Transaksi', 'Transaksi ini akan dihapus permanen.', () => {
    DB.remove(id);
    TxList.render(TxList.currentFilter());
    Dashboard.render();
    UI.toast('🗑️ Transaksi dihapus');
  });
}

// ════════════════════════════════════
// APP INIT
// ════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  // Set tanggal default di form modal
  document.getElementById('txDate').value = Utils.todayStr();

  // Coba auto-login dari sesi yang tersimpan
  Auth.tryAutoLogin();
});
