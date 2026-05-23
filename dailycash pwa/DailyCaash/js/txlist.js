/**
 * txlist.js — Full transaction list page
 */
const TxList = (() => {
  let _filter = 'all';

  function currentFilter() { return _filter; }

  function filter(f, btn) {
    _filter = f;
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    render(f);
  }

  function render(f = _filter) {
    _filter = f;
    let txs = DB.getAll();
    if (f === 'income')  txs = txs.filter(t => t.type === 'income');
    if (f === 'expense') txs = txs.filter(t => t.type === 'expense');
    txs.sort((a, b) => new Date(b.date) - new Date(a.date));

    const container = document.getElementById('fullTxList');
    if (!txs.length) {
      container.innerHTML = `<div class="empty-state">
        <div class="empty-icon">📭</div>
        <div class="empty-title">Tidak ada transaksi</div>
        <div class="empty-sub">Belum ada data untuk kategori ini</div>
      </div>`;
      return;
    }

    // Group by date
    const groups = {};
    txs.forEach(t => {
      if (!groups[t.date]) groups[t.date] = [];
      groups[t.date].push(t);
    });

    container.innerHTML = Object.entries(groups)
      .map(([date, items]) =>
        `<div class="tx-date-group">
          <div class="tx-date-label">${Utils.formatDate(date)}</div>
          ${items.map(t => Utils.txItemHTML(t, true)).join('')}
        </div>`
      ).join('');
  }

  return { render, filter, currentFilter };
})();
