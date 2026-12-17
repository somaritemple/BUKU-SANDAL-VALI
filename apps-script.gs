// Buku Sandal: sinkron ke Google Sheet (gratis).
// Tempel SELURUH kode ini di Google Sheet → Extensions (Ekstensi) → Apps Script, lalu Deploy sebagai Web app.
// Kode rahasia di bawah harus sama dengan yang ada di aplikasi (Pengaturan → Google Sheet).
const SECRET = '__KEY__';
const SIZES = [36, 37, 38, 39, 40, 41];

function doGet() {
  return out({ ok: true, info: 'Buku Sandal aktif. Sambungkan dari aplikasi.' });
}

function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (err) { return out({ ok: false, error: 'Permintaan tidak valid' }); }
  if (!req || req.key !== SECRET) return out({ ok: false, error: 'Kode rahasia salah' });
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const stored = readState(ss);
    if (req.action === 'ping') return out({ ok: true, tx: stored ? stored.tx.length : 0 });
    if (req.action !== 'sync' || !req.state) return out({ ok: false, error: 'Aksi tidak dikenal' });
    const merged = stored ? mergeState(stored, req.state) : mergeState(req.state, { tx: [] });
    delete merged.lastBackup;
    const json = JSON.stringify(merged);
    if (!stored || json !== JSON.stringify(stored)) {
      writeState(ss, json);
      writeReadable(ss, merged);
    }
    return out({ ok: true, state: merged });
  } finally {
    lock.releaseLock();
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Gabungkan dua salinan data. Transaksi digabung per id (yang terbaru menang),
// transaksi yang dihapus tidak kembali, produk/channel/password ikut yang terakhir diubah.
// Kalau sama baru, salinan "a" yang dipakai.
function mergeState(a, b) {
  const tm = t => t.u || t.at || 0;
  const meta = (b.metaU || 0) > (a.metaU || 0) ? b : a;
  const deleted = Object.assign({}, a.deleted || {});
  const bd = b.deleted || {};
  for (const k in bd) deleted[k] = Math.max(deleted[k] || 0, bd[k]);
  const map = {};
  (a.tx || []).concat(b.tx || []).forEach(t => { const o = map[t.id]; if (!o || tm(t) > tm(o)) map[t.id] = t; });
  const tx = Object.keys(map).map(k => map[k]).filter(t => !(deleted[t.id] >= tm(t)));
  return {
    products: meta.products || [], channels: meta.channels || [], consPrices: meta.consPrices || {},
    ownerPw: meta.ownerPw || '', staffPw: meta.staffPw || '', metaU: meta.metaU || 0,
    tx: tx, deleted: deleted, lastBackup: a.lastBackup || null
  };
}

// Data lengkap disimpan di sheet tersembunyi "_data" (jangan diubah manual).
function readState(ss) {
  const sh = ss.getSheetByName('_data');
  if (!sh || sh.getLastRow() === 0) return null;
  const v = sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(r => String(r[0]).slice(1)).join('');
  return v ? JSON.parse(v) : null;
}
function writeState(ss, json) {
  let sh = ss.getSheetByName('_data');
  if (!sh) { sh = ss.insertSheet('_data'); sh.hideSheet(); }
  sh.clearContents();
  const parts = [];
  for (let i = 0; i < json.length; i += 40000) parts.push(['x' + json.slice(i, i + 40000)]);
  sh.getRange(1, 1, parts.length, 1).setValues(parts);
}

// Sheet yang mudah dibaca: Transaksi, Stok Sekarang, Produk
function writeReadable(ss, S) {
  const chans = S.channels || [], prods = S.products || [];
  const chName = id => { if (id === 'UTAMA') return 'Stok Utama'; const c = chans.find(c => c.id === id); return c ? c.name : (id || ''); };
  const prod = id => prods.find(p => p.id === id);
  const pName = id => { const p = prod(id); return p ? p.name + (p.color ? ' - ' + p.color : '') : '(produk terhapus)'; };
  const txt = v => (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v;
  const JENIS = { jual: 'Penjualan', uang: 'Uang masuk', masuk: 'Barang masuk', kirim: 'Kirim konsinyasi', retur: 'Retur konsinyasi', adjust: 'Stok opname', biaya: 'Pengeluaran' };
  const tx = S.tx.slice().sort((x, y) => x.date < y.date ? -1 : x.date > y.date ? 1 : (x.at || 0) - (y.at || 0));

  const rows = [['Tanggal', 'Jenis', 'Channel / Lokasi', 'Ke', 'Kode', 'Produk'].concat(SIZES.map(String), ['Total pasang', 'Harga', 'Diskon', 'Potongan %', 'Jumlah (Rp)', 'Kategori', 'Catatan', 'Dicatat oleh'])];
  tx.forEach(t => {
    const q = t.qty || {}, tot = SIZES.reduce((a, s) => a + (+q[s] || 0), 0), p = prod(t.pid);
    const from = (t.type === 'jual' || t.type === 'uang') ? chName(t.ch) : t.type === 'kirim' ? 'Stok Utama' : t.type === 'retur' ? chName(t.store) : t.loc ? chName(t.loc) : '';
    const to = t.type === 'kirim' ? chName(t.store) : t.type === 'retur' ? 'Stok Utama' : '';
    let jumlah = '';
    if (t.type === 'jual') { const g = tot * (+t.price || 0) - (+t.disc || 0); jumlah = g - Math.round(g * (+t.fee || 0) / 100); }
    if (t.type === 'uang' || t.type === 'biaya') jumlah = +t.amount || 0;
    rows.push([t.date, JENIS[t.type] || t.type, txt(from), txt(to), txt(p ? p.code || '' : ''), t.pid ? txt(pName(t.pid)) : '']
      .concat(SIZES.map(s => q[s] || ''), [tot || '', t.type === 'jual' ? +t.price || 0 : '', t.type === 'jual' ? +t.disc || 0 : '', t.type === 'jual' ? +t.fee || 0 : '', jumlah, txt(t.cat || ''), txt(t.note || ''), t.by === 'staff' ? 'Staff' : 'Pemilik']));
  });
  putSheet(ss, 'Transaksi', rows);

  const st = {};
  const add = (loc, pid, q, sign) => SIZES.forEach(s => { const v = +(q && q[s]) || 0; if (!v) return; const k = loc + '|' + pid; st[k] = st[k] || {}; st[k][s] = (st[k][s] || 0) + sign * v; });
  tx.forEach(t => {
    if (t.type === 'masuk' || t.type === 'adjust') add(t.loc, t.pid, t.qty, 1);
    else if (t.type === 'kirim') { add('UTAMA', t.pid, t.qty, -1); add(t.store, t.pid, t.qty, 1); }
    else if (t.type === 'retur') { add(t.store, t.pid, t.qty, -1); add('UTAMA', t.pid, t.qty, 1); }
    else if (t.type === 'jual') add(t.loc, t.pid, t.qty, -1);
  });
  const locs = ['UTAMA'].concat(chans.filter(c => c.type === 'konsinyasi').map(c => c.id));
  const srows = [['Lokasi', 'Kode', 'Produk'].concat(SIZES.map(String), ['Total'])];
  locs.forEach(l => prods.forEach(p => {
    const q = st[l + '|' + p.id];
    if (!q || !SIZES.some(s => q[s])) return;
    srows.push([l === 'UTAMA' ? 'Stok Utama (Renon + Online + Shopee)' : txt(chName(l)), txt(p.code || ''), txt(pName(p.id))]
      .concat(SIZES.map(s => q[s] || 0), [SIZES.reduce((a, s) => a + (q[s] || 0), 0)]));
  }));
  putSheet(ss, 'Stok Sekarang', srows);

  putSheet(ss, 'Produk', [['Kode', 'Nama', 'Warna', 'HPP', 'Harga jual']].concat(prods.map(p => [txt(p.code || ''), txt(p.name), txt(p.color || ''), +p.hpp || 0, +p.price || 0])));
}

function putSheet(ss, name, rows) {
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  sh.clearContents();
  const w = Math.max.apply(null, rows.map(r => r.length));
  const data = rows.map(r => r.concat(new Array(w - r.length).fill('')));
  sh.getRange(1, 1, data.length, w).setValues(data);
  sh.getRange(1, 1, 1, w).setFontWeight('bold').setBackground('#f3e6dd');
  sh.setFrozenRows(1);
}
