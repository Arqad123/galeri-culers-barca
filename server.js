    require('dotenv').config();
    const express = require('express');
    const multer = require('multer');
    const os = require('os');
    const { simpan, daftar, ambil, BUCKET } = require('./lib/storage');

    const app = express();
require('./lib/auth')(app, { brand: 'Penya Culers Makassar', warna: '#a50044', slogan: 'Arsip foto nobar dan laporan laga Penya Culers Makassar. Musim 2025/26: Barca juara LaLiga, Madrid sibuk mengurus berkas Negreira.', loginBg: 'repeating-linear-gradient(90deg,#a50044 0 80px,#004d98 80px 160px)', aksi: {'/unggah':'Mengunggah berkas'} });
    const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
    app.use(express.urlencoded({ extended: true }));
    app.use(express.static(__dirname + '/public'));
    const PORT = process.env.PORT || 8090;
    const HOST = process.env.HOST || '0.0.0.0';
    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const tgl = d => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
    const SIDE = `<div class="bx"><h3>Rekap El Cl&aacute;sico Terakhir</h3><div class="in" style="font:13px/1.7 Consolas,monospace">
Real Madrid 0&ndash;4 Barca &middot; LaLiga, Okt 2024<br>Real Madrid 2&ndash;5 Barca &middot; Supercopa, Jan 2025<br>
Barca 3&ndash;2 Real Madrid &middot; Final Copa, Apr 2025<br>Barca 4&ndash;3 Real Madrid &middot; LaLiga, Mei 2025<br>
Barca 3&ndash;2 Real Madrid &middot; Supercopa, Jan 2026<br>Barca 2&ndash;0 Real Madrid &middot; LaLiga, Mei 2026 (juara!)</div></div>
<div class="bx"><h3>Lemari Trofi 2025/26</h3><div class="in">Barca: LaLiga &amp; Supercopa.<br>Real Madrid: <b>0</b>. Lemarinya dipakai buat simpan berkas aduan Negreira.</div></div>
<div class="bx"><h3>Pojok Negreira</h3><div class="in">Tiap kalah Cl&aacute;sico, Madrid tidak evaluasi taktik, tapi buka lagi map &ldquo;Negreira&rdquo;. Bandingnya sudah ditolak, skor 4&ndash;0 dan 5&ndash;2 tetap tercatat. Wasit tidak ikut cetak gol, Pak.</div></div>`;

    function halaman(isi) {
      return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>Penya Culers Makassar</title><link rel="stylesheet" href="/style.css"></head><body>
      <header><b>Penya Culers Makassar<small>Arsip Foto &amp; Laporan Pertandingan FC Barcelona</small></b><div class="m">Server ${esc(os.hostname())}<br>Bucket ${esc(BUCKET)}</div></header><section class="hero barca"><div class="hin"><div><h2>M&eacute;s que un club</h2><p>Arsip foto nobar dan laporan laga Penya Culers Makassar. Musim 2025/26: Barca juara LaLiga, Madrid sibuk mengurus berkas Negreira.</p><div class="chips"><span>Visca el Bar&ccedil;a</span><span>Juara LaLiga 2025/26</span><span>6 Cl&aacute;sico terakhir: 6 menang</span></div></div><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="60" fill="none" stroke="#fff" stroke-width="8"/><polygon points="75,45 101,64 91,94 59,94 49,64"/><path d="M75 15v30M131 60l-30 4M111 125l-20-31M39 125l20-31M19 60l30 4" stroke="#fff" stroke-width="6"/></svg></div></section>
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
      res.send(halaman(`<h1>Arsip Laga &amp; Nobar</h1><p class="sub">Unggah foto nobar dan laporan pertandingan. Utamakan laga melawan Madrid, stoknya banyak.</p>${info}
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
    app.listen(PORT, HOST, () => console.log(`Penya Culers Makassar berjalan di http://${HOST}:${PORT}`));
