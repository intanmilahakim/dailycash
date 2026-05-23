/**
 * ui.js — UI helpers (toast, alert, etc.)
 */
const UI = (() => {
  let _alertCb = null;

  function toast(msg, duration = 2500) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), duration);
  }

  function alert(icon, title, msg, onConfirm = null, confirmLabel = 'Hapus', confirmClass = 'alert-confirm') {
    document.getElementById('alertIcon').textContent  = icon;
    document.getElementById('alertTitle').textContent = title;
    document.getElementById('alertMsg').textContent   = msg;
    _alertCb = onConfirm;

    const btn = document.getElementById('alertConfirmBtn');
    btn.textContent = confirmLabel;
    btn.className   = 'alert-btn ' + confirmClass;
    btn.onclick = () => { closeAlert(); if (_alertCb) _alertCb(); };

    // Hide cancel if no callback (info-only)
    document.querySelector('.alert-cancel').style.display = onConfirm ? '' : 'none';

    document.getElementById('alertOverlay').classList.add('open');
  }

  function closeAlert() {
    document.getElementById('alertOverlay').classList.remove('open');
    document.querySelector('.alert-cancel').style.display = '';
  }

  return { toast, alert, closeAlert };
})();
