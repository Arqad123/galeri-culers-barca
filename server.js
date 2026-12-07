    require('dotenv').config();
    const express = require('express');
    const multer = require('multer');
    const os = require('os');
    const { simpan, daftar, ambil, BUCKET } = require('./lib/storage');

    const app = express();
require('./lib/auth')(app, { brand: 'Cules Not Decul', warna: '#a50044', slogan: 'Arsip foto nobar dan laporan laga komunitas Cules Not Decul. Musim 2025/26: Barca juara LaLiga, Madrid sibuk mengurus berkas Negreira.', loginBg: 'repeating-linear-gradient(90deg,#a50044 0 80px,#004d98 80px 160px)', aksi: {'/unggah':'Mengunggah berkas'} });
    const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static(__dirname + '/public'));
    const PORT = process.env.PORT || 8090;
    const HOST = process.env.HOST || '0.0.0.0';
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const tgl = d => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    const SIDE = `<div class="bx"><h3>Laga Paling Dikenang</h3><div class="in"><div style="text-align:center;padding:6px 0 10px"><div style="font-size:12px;color:#666">LaLiga &middot; 26 Oktober 2024 &middot; Santiago Bernab&eacute;u</div><div style="font:800 34px/1.2 Georgia,serif;margin:6px 0"><span style="color:#999">RMA</span> 0&ndash;4 <span style="color:#a50044">FCB</span></div><div style="font-size:12px">Lewandowski 2, Lamine Yamal, Raphinha</div></div><div style="background:#14213d;color:#edbb00;border-radius:8px;padding:10px 12px;font-size:13px">Bernab&eacute;u terdiam, tribun putih kosong sebelum peluit akhir. Malam itu Madrid baru sadar: yang 4 itu bukan jumlah trofi, tapi jumlah gol.</div></div></div>
<div class="bx"><h3>Rekap El Cl&aacute;sico Terakhir</h3><div class="in" style="font:13px/1.7 Consolas,monospace">
Real Madrid 0&ndash;4 Barca &middot; LaLiga, Okt 2024<br>Real Madrid 2&ndash;5 Barca &middot; Supercopa, Jan 2025<br>
Barca 3&ndash;2 Real Madrid &middot; Final Copa, Apr 2025<br>Barca 4&ndash;3 Real Madrid &middot; LaLiga, Mei 2025<br>
Barca 3&ndash;2 Real Madrid &middot; Supercopa, Jan 2026<br>Barca 2&ndash;0 Real Madrid &middot; LaLiga, Mei 2026 (juara!)</div></div>
<div class="bx"><h3>Lemari Trofi 2025/26</h3><div class="in">Barca: LaLiga &amp; Supercopa.<br>Real Madrid: <b>0</b>. Lemarinya dipakai buat simpan berkas aduan Negreira.</div></div>
<div class="bx"><h3>Pojok Negreira</h3><div class="in">Tiap kalah Cl&aacute;sico, Madrid tidak evaluasi taktik, tapi buka lagi map &ldquo;Negreira&rdquo;. Bandingnya sudah ditolak, skor 4&ndash;0 dan 5&ndash;2 tetap tercatat. Wasit tidak ikut cetak gol, Pak.</div></div>`;

    function halaman(isi) {
      return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Cules Not Decul</title><link rel="stylesheet" href="/style.css"></head><body>
      <header><b>Cules Not Decul<small>Komunitas Cules &middot; Arsip Foto &amp; Laporan Laga FC Barcelona</small></b><div class="m">Server ${esc(os.hostname())}<br>Bucket ${esc(BUCKET)}</div></header><section class="hero barca"><div class="hin"><div><h2>M&eacute;s que un club</h2><p>Arsip foto nobar dan laporan laga komunitas Cules Not Decul. Musim 2025/26: Barca juara LaLiga, Madrid sibuk mengurus berkas Negreira.</p><div class="chips"><span>Visca el Bar&ccedil;a</span><span>Juara LaLiga 2025/26</span><span>6 Cl&aacute;sico terakhir: 6 menang</span></div></div><img src="/logo.png" alt="Logo" style="height:150px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.3))" onerror="this.style.display='none';this.nextElementSibling.style.display='block'"><svg viewBox="0 0 150 150" style="display:none"><defs><clipPath id="sh"><path d="M20 12h110v58c0 38-28 62-55 72C48 132 20 108 20 70z"/></clipPath></defs><g clip-path="url(#sh)"><rect x="0" y="0" width="150" height="150" fill="#004d98"/><rect x="38" y="40" width="18" height="110" fill="#a50044"/><rect x="74" y="40" width="18" height="110" fill="#a50044"/><rect x="110" y="40" width="18" height="110" fill="#a50044"/><rect x="0" y="12" width="150" height="30" fill="#edbb00"/></g><path d="M20 12h110v58c0 38-28 62-55 72C48 132 20 108 20 70z" fill="none" stroke="#edbb00" stroke-width="5"/><text x="75" y="34" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="17" fill="#14213d">CND</text></svg></div></section>
      <div class="grid"><main>${isi}</main><aside>${SIDE}</aside></div></body></html>`;
    }

    app.get('/', async (req, res) => {
      let baris = '', info = req.query.ok ? '<div class="note">Berkas berhasil disimpan.</div>' : '';
      try {
        const objek = await daftar('laga/');
        baris = objek.map(o => {
          const [, kode, f] = o.Key.split('/');
          const [jenis, nama] = f.split('~');
          return `<tr><td class="k">${esc(kode)}</td><td>${esc(nama.replace(/_/g, ' '))}</td><td><span class="tag">${esc(jenis)}</span></td>
            <td>${tgl(o.LastModified)}</td><td>${(o.Size / 1024).toFixed(1)} KB</td><td><a href="/unduh?key=${encodeURIComponent(o.Key)}">Unduh</a></td></tr>`;
        }).join('') || '<tr><td colspan="6" style="color:#777">Belum ada berkas.</td></tr>';
      } catch (e) {
        info = `<div class="note err"><b>Penyimpanan tidak dapat dihubungi.</b><br>${esc(e.name || '')}: ${esc(e.message)}</div>`;
      }
      let stat = '';
      try { const o = await daftar('laga/'); const kb = o.reduce((a, x) => a + x.Size, 0) / 1024;
        stat = `<div class="stats"><div><b>${o.length}</b><span>Total berkas</span></div><div><b>${new Set(o.map(x => x.Key.split('/')[1])).size}</b><span>Kode Laga berbeda</span></div><div><b>${kb.toFixed(1)} KB</b><span>Ruang terpakai</span></div></div>`; } catch (e) {}
      res.send(halaman(`<h1>Arsip Laga &amp; Nobar</h1><p class="sub">Unggah foto nobar dan laporan pertandingan. Utamakan laga melawan Madrid, stoknya banyak.</p>${stat}${info}
        <form method="post" action="/unggah" enctype="multipart/form-data"><fieldset><legend>Unggah Arsip</legend><div class="row">
          <div><label>Kode Laga</label><input name="kode" placeholder="CLA-2026-05" required></div>
          <div><label>Judul</label><input name="nama" required></div>
          <div><label>Kategori</label><select name="jenis"><option>El Clasico</option><option>LaLiga</option><option>Liga Champions</option><option>Nobar</option></select></div>
          <div><label>Berkas (PDF/gambar, maks 10 MB)</label><input type="file" name="berkas" accept=".pdf,image/*" required></div>
        </div><button>Simpan</button></fieldset></form>
        <table><tr><th>Kode Laga</th><th>Judul</th><th>Kategori</th><th>Diunggah</th><th>Ukuran</th><th></th></tr>${baris}</table>`));
    });

    app.post('/unggah', upload.single('berkas'), async (req, res) => {
      try {
        const kode = (req.body.kode || 'X').replace(/[^A-Za-z0-9-]/g, '');
        const nama = (req.body.nama || '-').replace(/[^A-Za-z0-9 ]/g, '').replace(/ /g, '_');
        const asli = req.file.originalname.replace(/[^A-Za-z0-9._]/g, '_');
        await simpan(`laga/${kode}/${req.body.jenis}~${nama}~${Date.now()}_${asli}`, req.file.buffer, req.file.mimetype);
        res.redirect('/?ok=1');
      } catch (e) {
        res.status(500).send(halaman(`<h1>Gagal menyimpan</h1><div class="note err">${esc(e.name || '')}: ${esc(e.message)}</div><a href="/">&larr; Kembali</a>`));
      }
    });

    app.get('/unduh', async (req, res) => {
      try {
        const o = await ambil(req.query.key);
        res.setHeader('Content-Type', o.ContentType || 'application/octet-stream');
        res.setHeader('Content-Disposition', `attachment; filename="${req.query.key.split('_').pop()}"`);
        o.Body.pipe(res);
      } catch (e) { res.status(404).send('Berkas tidak ditemukan'); }
    });

    app.get('/health', (req, res) => res.json({ status: 'ok', host: os.hostname() }));
    app.listen(PORT, HOST, () => console.log(`Cules Not Decul berjalan di http://${HOST}:${PORT}`));
