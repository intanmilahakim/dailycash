/**
 * db.js — Data layer
 * Penyimpanan GANDA: localStorage (cepat) + IndexedDB (backup permanen)
 * Data TIDAK akan hilang meski browser di-refresh, ditutup, atau dibuka ulang.
 */
const DB = (() => {
  const KEY_TX      = 'dc_transactions';
  const KEY_USER    = 'dc_user';
  const IDB_NAME    = 'DailyCashDB';
  const IDB_VERSION = 1;
  const IDB_STORE   = 'transactions';

  let _transactions = [];
  let _idb = null; // IndexedDB instance

  // ════════════════════════════════════
  // IndexedDB — backup permanen
  // ════════════════════════════════════
  function _openIDB() {
    return new Promise((resolve, reject) => {
      if (_idb) { resolve(_idb); return; }
      const req = indexedDB.open(IDB_NAME, IDB_VERSION);
      req.onupgradeneeded = e => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = e => { _idb = e.target.result; resolve(_idb); };
      req.onerror   = () => resolve(null); // graceful fallback
    });
  }

  async function _idbSaveAll(txs) {
    try {
      const db = await _openIDB();
      if (!db) return;
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const st = tx.objectStore(IDB_STORE);
      st.clear();
      txs.forEach(t => st.put(t));
    } catch (e) { /* silent */ }
  }

  async function _idbLoadAll() {
    try {
      const db = await _openIDB();
      if (!db) return null;
      return new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, 'readonly');
        const st = tx.objectStore(IDB_STORE);
        const req = st.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror   = () => resolve(null);
      });
    } catch (e) { return null; }
  }

  // ════════════════════════════════════
  // LOAD — baca localStorage dulu, fallback ke IndexedDB
  // ════════════════════════════════════
  async function load() {
    // 1. Coba dari localStorage
    const raw = localStorage.getItem(KEY_TX);
    if (raw) {
      try {
        _transactions = JSON.parse(raw);
        // Sinkronkan ke IndexedDB juga
        _idbSaveAll(_transactions);
        return;
      } catch (e) { /* corrupt, lanjut ke backup */ }
    }

    // 2. Fallback: ambil dari IndexedDB
    const idbData = await _idbLoadAll();
    if (idbData && idbData.length > 0) {
      _transactions = idbData;
      // Pulihkan ke localStorage
      localStorage.setItem(KEY_TX, JSON.stringify(_transactions));
      console.log('[DailyCash] Data dipulihkan dari IndexedDB backup (' + idbData.length + ' transaksi)');
    } else {
      _transactions = [];
    }
  }

  // ════════════════════════════════════
  // SAVE — tulis ke localStorage DAN IndexedDB
  // ════════════════════════════════════
  function save() {
    try {
      localStorage.setItem(KEY_TX, JSON.stringify(_transactions));
    } catch (e) {
      console.warn('[DailyCash] localStorage penuh, hanya IndexedDB');
    }
    _idbSaveAll(_transactions); // async backup
  }

  // ════════════════════════════════════
  // CRUD
  // ════════════════════════════════════
  function getAll() { return [..._transactions]; }

  function getById(id) { return _transactions.find(t => t.id === id) || null; }

  function add(tx) {
    const record = {
      id:     Date.now(),
      type:   tx.type,
      amount: parseFloat(tx.amount),
      desc:   tx.desc.trim(),
      cat:    tx.cat,
      date:   tx.date,
    };
    _transactions.push(record);
    save();
    return record;
  }

  function update(id, fields) {
    const idx = _transactions.findIndex(t => t.id === id);
    if (idx < 0) return false;
    _transactions[idx] = {
      ..._transactions[idx],
      type:   fields.type,
      amount: parseFloat(fields.amount),
      desc:   fields.desc.trim(),
      cat:    fields.cat,
      date:   fields.date,
    };
    save();
    return true;
  }

  function remove(id) {
    _transactions = _transactions.filter(t => t.id !== id);
    save();
  }

  function clear() {
    _transactions = [];
    save();
  }

  // ════════════════════════════════════
  // AGGREGATES
  // ════════════════════════════════════
  function totalByType(type) {
    return _transactions.filter(t => t.type === type).reduce((s, t) => s + t.amount, 0);
  }

  function forMonth(yearMonth) {
    return _transactions.filter(t => t.date.startsWith(yearMonth));
  }

  function forDate(dateStr) {
    return _transactions.filter(t => t.date === dateStr);
  }

  // ════════════════════════════════════
  // EXPORT CSV
  // ════════════════════════════════════
  function exportCSV() {
    if (!_transactions.length) { UI.toast('⚠️ Tidak ada data untuk diexport'); return; }
    const header = 'Tanggal,Keterangan,Kategori,Jenis,Jumlah\n';
    const rows = [..._transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .map(t =>
        `${t.date},"${t.desc.replace(/"/g, '""')}",${t.cat},` +
        `${t.type === 'income' ? 'Pemasukan' : 'Pengeluaran'},${t.amount}`
      ).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url;
    a.download = `dailycash_${Utils.todayStr()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    UI.toast('📤 Data berhasil diexport (' + _transactions.length + ' transaksi)');
  }

  // ════════════════════════════════════
  // SESSION
  // ════════════════════════════════════
  function saveSession(username) { localStorage.setItem(KEY_USER, username); }
  function loadSession()         { return localStorage.getItem(KEY_USER); }
  function clearSession()        { localStorage.removeItem(KEY_USER); }

  return {
    load, save, getAll, getById, add, update, remove, clear,
    totalByType, forMonth, forDate, exportCSV,
    saveSession, loadSession, clearSession,
  };
})();
