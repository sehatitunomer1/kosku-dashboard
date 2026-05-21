// Add Transaction modal (inflow or outflow)

function AddTransactionModal({ initialType, onClose, onSave, tenants }) {
  const { Icon, Button, KATEGORI_OUTFLOW } = window;
  const [tipe, setTipe] = React.useState(initialType || 'inflow');
  const [nominal, setNominal] = React.useState('');
  const [tanggal, setTanggal] = React.useState('2026-05-08');
  const [tenantId, setTenantId] = React.useState(tenants[0]?.id || '');
  const [kategori, setKategori] = React.useState('listrik');
  const [deskripsi, setDeskripsi] = React.useState('');
  const [metode, setMetode] = React.useState('Transfer BCA');

  const formatRP = (v) => {
    const num = v.replace(/\D/g, '');
    if (!num) return '';
    return Number(num).toLocaleString('id-ID');
  };
  const onNominalChange = (e) => setNominal(formatRP(e.target.value));

  const handleSave = () => {
    const num = Number(nominal.replace(/\D/g, ''));
    if (!num) return;
    const tenant = tenants.find(t => t.id === tenantId);
    const tx = {
      id: 'new-' + Date.now(),
      tipe,
      tanggal,
      nominal: num,
      kategori: tipe === 'outflow' ? kategori : null,
      deskripsi: tipe === 'inflow'
        ? `Sewa Mei — ${tenant?.nama || 'Tenant'}`
        : (deskripsi || KATEGORI_OUTFLOW.find(k => k.id === kategori)?.label),
      kamar: tipe === 'inflow' ? tenant?.kamar : null,
      metode,
    };
    onSave(tx);
  };

  return (
    <div className="kosku-modal-backdrop" onClick={onClose}>
      <div className="kosku-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kosku-modal-head">
          <div>
            <h2 className="kosku-modal-title">Catat Transaksi Baru</h2>
            <div className="kosku-section-sub">Tambahkan pemasukan atau pengeluaran kos.</div>
          </div>
          <button className="kosku-iconbtn" onClick={onClose}>
            <Icon name="x" size={16} />
          </button>
        </div>
        <div className="kosku-modal-body">
          <div className="kosku-modal-tabs">
            <button
              className={(tipe === 'inflow' ? 'is-active is-in' : '')}
              onClick={() => setTipe('inflow')}>
              <Icon name="arrow-down-right" size={14} stroke={2.4} />
              Pemasukan (Inflow)
            </button>
            <button
              className={(tipe === 'outflow' ? 'is-active is-out' : '')}
              onClick={() => setTipe('outflow')}>
              <Icon name="arrow-up-right" size={14} stroke={2.4} />
              Pengeluaran (Outflow)
            </button>
          </div>

          {tipe === 'inflow' ? (
            <div className="kosku-field">
              <label className="kosku-field-label">Tenant</label>
              <select className="kosku-select" value={tenantId} onChange={(e) => setTenantId(e.target.value)}>
                {tenants.map(t => (
                  <option key={t.id} value={t.id}>{t.nama} — Kamar {t.kamar}</option>
                ))}
              </select>
            </div>
          ) : (
            <div className="kosku-field">
              <label className="kosku-field-label">Kategori pengeluaran</label>
              <div className="kosku-cat-grid">
                {KATEGORI_OUTFLOW.map(c => (
                  <button
                    key={c.id}
                    type="button"
                    className={'kosku-cat-option' + (kategori === c.id ? ' is-active' : '')}
                    onClick={() => setKategori(c.id)}>
                    <span className="kosku-cat-option-dot" style={{ background: c.color }} />
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="kosku-field">
            <label className="kosku-field-label">Nominal</label>
            <div className="kosku-input-prefix">
              <span>Rp</span>
              <input className="kosku-input" placeholder="0" value={nominal} onChange={onNominalChange} />
            </div>
            <div className="kosku-field-hint">Masukkan jumlah dalam Rupiah, tanpa titik atau koma.</div>
          </div>

          <div className="kosku-field-row">
            <div className="kosku-field" style={{ marginBottom: 0 }}>
              <label className="kosku-field-label">Tanggal</label>
              <input type="date" className="kosku-input" value={tanggal} onChange={(e) => setTanggal(e.target.value)} />
            </div>
            <div className="kosku-field" style={{ marginBottom: 0 }}>
              <label className="kosku-field-label">Metode pembayaran</label>
              <select className="kosku-select" value={metode} onChange={(e) => setMetode(e.target.value)}>
                <option>Transfer BCA</option>
                <option>Transfer Mandiri</option>
                <option>QRIS</option>
                <option>Virtual Account</option>
                <option>Tunai</option>
                <option>Auto-debit</option>
              </select>
            </div>
          </div>

          {tipe === 'outflow' && (
            <div className="kosku-field" style={{ marginTop: 16 }}>
              <label className="kosku-field-label">Keterangan</label>
              <textarea className="kosku-textarea" placeholder="Contoh: Tagihan PLN bulanan, servis pompa air, dll."
                value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} />
            </div>
          )}
        </div>
        <div className="kosku-modal-foot">
          <Button variant="ghost" onClick={onClose}>Batal</Button>
          <Button variant="primary" icon="check" onClick={handleSave}>Simpan transaksi</Button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AddTransactionModal });
