// Tenant Portal view (separate role)

function TenantPortalView() {
  const { Icon, Card, Button, Badge, RP, Avatar, ACTIVE_TENANT } = window;
  const t = ACTIVE_TENANT;
  return (
    <div className="kosku-tenant-portal">
      <div className="kosku-portal-hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="kosku-portal-hero-greeting">Selamat datang kembali,</div>
          <div className="kosku-portal-hero-name">{t.nama}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, color: 'rgba(251,246,239,0.7)' }}>
            <Icon name="home" size={14} />
            <span style={{ fontSize: 13 }}>{t.kos} · Kamar {t.kamar}</span>
          </div>
        </div>
        <div className="kosku-portal-status" style={{ position: 'relative', zIndex: 1 }}>
          <div className="kosku-portal-status-label">Tagihan Berikutnya</div>
          <div className="kosku-portal-status-val">{RP(t.sewa)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8, color: 'rgba(251,246,239,0.65)', fontSize: 12.5 }}>
            <Icon name="calendar" size={14} />
            Jatuh tempo {t.jatuhTempo}
          </div>
          <Button variant="accent" icon="wallet" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
            Bayar sekarang
          </Button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16, marginTop: 24 }}>
        <Card padding={0}>
          <div className="kosku-table-card-head">
            <div>
              <h2 className="kosku-section-title">Riwayat Pembayaran</h2>
              <p className="kosku-section-sub">5 bulan terakhir, semua lunas tepat waktu.</p>
            </div>
            <Button variant="quiet" size="sm" icon="download">Unduh kwitansi</Button>
          </div>
          <table className="kosku-table">
            <thead>
              <tr>
                <th>Periode</th>
                <th>Tanggal bayar</th>
                <th>Status</th>
                <th className="num">Nominal</th>
              </tr>
            </thead>
            <tbody>
              {t.riwayat.map((r, i) => (
                <tr key={i}>
                  <td><strong>{r.bulan}</strong></td>
                  <td className="kosku-muted">{r.tanggal}</td>
                  <td><Badge tone="positive"><span className="status-dot lunas" />Lunas</Badge></td>
                  <td className="num is-positive">{RP(r.nominal)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="kosku-stack">
          <Card padding={22}>
            <div className="kosku-stat-label">Status Bulan Ini</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '14px 0 4px' }}>
              <div style={{
                width: 44, height: 44, borderRadius: 14,
                background: 'var(--positive-soft)', color: 'var(--positive)',
                display: 'grid', placeItems: 'center'
              }}>
                <Icon name="check" size={22} stroke={2.6} />
              </div>
              <div>
                <div style={{ fontSize: 18, fontWeight: 800, fontFamily: 'var(--font-display)' }}>Sudah Lunas</div>
                <div className="kosku-section-sub" style={{ margin: 0 }}>Dibayar 03 Mei 2026 via {t.metodeTerakhir}</div>
              </div>
            </div>
          </Card>

          <Card padding={22}>
            <div className="kosku-stat-label">Pengelola Kos</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
              <Avatar name="Bu Lestari" size={42} />
              <div>
                <div style={{ fontWeight: 700 }}>Bu Lestari Wijaya</div>
                <div className="kosku-section-sub" style={{ margin: 0 }}>Online · respon ~1 jam</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
              <Button variant="ghost" size="sm" style={{ flex: 1, justifyContent: 'center' }}>Chat</Button>
              <Button variant="quiet" size="sm" style={{ flex: 1, justifyContent: 'center' }}>Telpon</Button>
            </div>
          </Card>

          <Card padding={22}>
            <div className="kosku-stat-label">Cepat</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 12 }}>
              <Button variant="quiet" iconRight="right" style={{ justifyContent: 'space-between', padding: '10px 14px' }}>
                <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Icon name="report" size={16} />Lapor kerusakan
                </span>
              </Button>
              <Button variant="quiet" iconRight="right" style={{ justifyContent: 'space-between', padding: '10px 14px' }}>
                <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Icon name="calendar" size={16} />Perpanjang sewa
                </span>
              </Button>
              <Button variant="quiet" iconRight="right" style={{ justifyContent: 'space-between', padding: '10px 14px' }}>
                <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <Icon name="settings" size={16} />Pengaturan akun
                </span>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TenantPortalView });
