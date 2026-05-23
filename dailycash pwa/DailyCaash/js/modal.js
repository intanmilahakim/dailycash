/**
 * modal.js — Add / Edit transaction bottom sheet
 */
const Modal = (() => {
  let _editingId   = null;
  let _currentType = 'income';

  function open(id = null) {
    _editingId = id;
    if (id) {
      const tx = DB.getById(id);
      if (tx) {
        setType(tx.type);
        document.getElementById('txAmount').value = tx.amount;
        document.getElementById('txDesc').value   = tx.desc;
        document.getElementById('txCat').value    = tx.cat;
        document.getElementById('txDate').value   = tx.date;
        document.getElementById('modalTitle').textContent = 'Edit Transaksi';
      }
    } else {
      setType('income');
      document.getElementById('txAmount').value = '';
      document.getElementById('txDesc').value   = '';
      document.getElementById('txCat').value    = 'Makanan';
      document.getElementById('txDate').value   = Utils.todayStr();
      document.getElementById('modalTitle').textContent = 'Tambah Transaksi';
    }
    document.getElementById('addModal').classList.add('open');
  }

  function close() {
    document.getElementById('addModal').classList.remove('open');
    _editingId = null;
  }

  function closeOverlay(e) {
    if (e.target === document.getElementById('addModal')) close();
  }

  function setType(type) {
    _currentType = type;
    const btnI = document.getElementById('btnIncome');
    const btnE = document.getElementById('btnExpense');
    const saveBtn = document.getElementById('saveBtn');
    btnI.className = 'type-btn' + (type === 'income' ? ' active-in' : '');
    btnE.className = 'type-btn' + (type === 'expense' ? ' active-out' : '');
    saveBtn.className = 'btn-save' + (type === 'expense' ? ' expense-btn' : '');
  }

  function save() {
    const amount = parseFloat(document.getElementById('txAmount').value);
    const desc   = document.getElementById('txDesc').value.trim();
    const cat    = document.getElementById('txCat').value;
    const date   = document.getElementById('txDate').value;

    if (!amount || amount <= 0) { UI.toast('⚠️ Masukkan jumlah yang valid'); return; }
    if (!desc)                  { UI.toast('⚠️ Masukkan keterangan');         return; }
    if (!date)                  { UI.toast('⚠️ Pilih tanggal');               return; }

    if (_editingId) {
      DB.update(_editingId, { type: _currentType, amount, desc, cat, date });
      UI.toast('✅ Transaksi diperbarui');
    } else {
      DB.add({ type: _currentType, amount, desc, cat, date });
      UI.toast('✅ Transaksi disimpan');
    }

    close();
    _refreshCurrentPage();
  }

  function _refreshCurrentPage() {
    // Re-render whichever page is active
    if (document.getElementById('pageDashboard').classList.contains('active')) Dashboard.render();
    if (document.getElementById('pageTranaksi').classList.contains('active'))  TxList.render(TxList.currentFilter());
    if (document.getElementById('pageLaporan').classList.contains('active'))   Laporan.render();
  }

  return { open, close, closeOverlay, setType, save };
})();
