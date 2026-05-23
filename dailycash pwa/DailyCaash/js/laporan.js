/**
 * laporan.js — Monthly report page
 */
const Laporan = (() => {
  const CAT_COLORS = ['#4ade80','#38bdf8','#fbbf24','#f87171','#a78bfa','#fb923c','#34d399','#e879f9','#60a5fa','#f472b6'];

  function render() {
    const now       = new Date();
    const thisMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const monthTxs  = DB.forMonth(thisMonth);

    const inAmt  = monthTxs.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const outAmt = monthTxs.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const net    = inAmt - outAmt;

    document.getElementById('inMonth').textContent  = Utils.formatRp(inAmt);
    document.getElementById('outMonth').textContent = Utils.formatRp(outAmt);
    const netEl = document.getElementById('netMonth');
    netEl.textContent  = (net >= 0 ? '+' : '') + Utils.formatRp(net);
    netEl.style.color  = net >= 0 ? 'var(--accent)' : 'var(--danger)';

    _renderCatChart(monthTxs, outAmt);
    _renderMonthList(monthTxs);
  }

  function _renderCatChart(monthTxs, outAmt) {
    const expTxs = monthTxs.filter(t => t.type === 'expense');
    const catTotals = {};
    expTxs.forEach(t => { catTotals[t.cat] = (catTotals[t.cat] || 0) + t.amount; });
    const sorted = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
    const maxCat = sorted.length ? sorted[0][1] : 1;

    const el = document.getElementById('catChart');
    if (!sorted.length) {
      el.innerHTML = `<div class="empty-state" style="padding:24px">
        <div class="empty-icon">📊</div>
        <div class="empty-title">Belum ada pengeluaran bulan ini</div>
      </div>`;
      return;
    }
    el.innerHTML = sorted.map(([cat, val], i) => {
      const pct = outAmt > 0 ? Math.round(val / outAmt * 100) : 0;
      return `<div class="cat-bar-item">
        <div class="cat-bar-top">
          <span class="cat-name">${cat}</span>
          <span class="cat-pct">${Utils.formatRp(val)} (${pct}%)</span>
        </div>
        <div class="cat-bar-bg">
          <div class="cat-bar-fill" style="width:${(val/maxCat)*100}%;background:${CAT_COLORS[i % CAT_COLORS.length]};"></div>
        </div>
      </div>`;
    }).join('');
  }

  function _renderMonthList(monthTxs) {
    const recent = [...monthTxs]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 15);
    const el = document.getElementById('monthTxList');
    el.innerHTML = recent.length
      ? recent.map(t => Utils.txItemHTML(t, false)).join('')
      : `<div class="empty-state"><div class="empty-icon">📭</div><div class="empty-title">Belum ada transaksi bulan ini</div></div>`;
  }

  return { render };
})();
