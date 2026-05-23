/**
 * dashboard.js — Dashboard page rendering
 */
const Dashboard = (() => {

  function render() {
    _renderBalance();
    _renderMiniChart();
    _renderRecent();
  }

  function _renderBalance() {
    const totIn  = DB.totalByType('income');
    const totOut = DB.totalByType('expense');
    const saldo  = totIn - totOut;

    const saldoEl = document.getElementById('totalSaldo');
    saldoEl.textContent = Utils.formatRp(saldo);
    saldoEl.style.color = saldo >= 0 ? 'var(--accent)' : 'var(--danger)';
    document.getElementById('totalIn').textContent  = Utils.formatRp(totIn);
    document.getElementById('totalOut').textContent = Utils.formatRp(totOut);
  }

  function _renderMiniChart() {
    const chart = document.getElementById('miniChart');
    const days  = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    const dayLabels = ['Min','Sen','Sel','Rab','Kam','Jum','Sab'];

    const maxVal = Math.max(...days.map(day => {
      const inc = DB.forDate(day).filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
      const exp = DB.forDate(day).filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
      return Math.max(inc, exp);
    }), 1);

    chart.innerHTML = days.map(day => {
      const inc  = DB.forDate(day).filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
      const exp  = DB.forDate(day).filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
      const incH = Math.max((inc / maxVal) * 70, inc > 0 ? 8 : 0);
      const expH = Math.max((exp / maxVal) * 70, exp > 0 ? 8 : 0);
      const d    = new Date(day + 'T00:00:00');
      return `<div class="bar-wrap">
        <div style="display:flex;gap:2px;align-items:flex-end;flex:1;justify-content:flex-end;width:100%;">
          <div class="bar income"  style="height:${incH}px;width:45%;"></div>
          <div class="bar expense" style="height:${expH}px;width:45%;"></div>
        </div>
        <div class="bar-label">${dayLabels[d.getDay()]}</div>
      </div>`;
    }).join('');
  }

  function _renderRecent() {
    const recent = DB.getAll()
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
    const list = document.getElementById('recentList');
    if (!recent.length) {
      list.innerHTML = `<div class="empty-state">
        <div class="empty-icon">🧾</div>
        <div class="empty-title">Belum ada transaksi</div>
        <div class="empty-sub">Tap tombol + untuk menambah</div>
      </div>`;
      return;
    }
    list.innerHTML = recent.map(t => Utils.txItemHTML(t, false)).join('');
  }

  return { render };
})();
