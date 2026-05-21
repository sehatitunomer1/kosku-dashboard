// Inflow / Outflow / Laporan / Tenant pages

function FilterBar({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
      {children}
    </div>
  );
}

function InflowPage({ transactions, onAdd }) {
  const { Card, Button, Pill, RP, SectionHeader, TransactionsTable } = window;
  const inflows = transactions.filter(t => t.tipe === 'inflow');
  const total = inflows.reduce((s, t) => s + t.nominal, 0);
  return (
    <>
      <div className="kosku-page-head">
        <div>
          <h1 className="kosku-h1">Pemasukan <em>(Inflow)</em></h1>
          <div className="kosku-page-head-sub">Catatan sewa masuk dari tenant — Mei 2026.</div>
        </div>
        <div className="kosku-page-actions">
          <Button variant="ghost" icon="filter">Filter</Button>
          <Button variant="accent" icon="plus" onClick={() => onAdd('inflow')}>Catat inflow</Button>
        </div>
      </div>

      <div className="kosku-hero" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <Card padding={22}>
          <div className="kosku-stat-label">Total Inflow Mei</div>
          <div className="kosku-stat-value">{RP(total)}</div>
          <div className="kosku-stat-sub">{inflows.length} transaksi tercatat</div>
        </Card>
        <Card padding={22}>
          <div className="kosku-stat-label">Tenant Sudah Bayar</div>
          <div className="kosku-stat-value">12<span style={{ color: 'var(--muted)', fontSize: 18 }}>/16</span></div>
          <div className="kosku-stat-sub">75% tingkat ketepatan waktu</div>
        </Card>
        <Card padding={22}>
          <div className="kosku-stat-label">Belum Bayar / Menunggak</div>
          <div className="kosku-stat-value">4 <span style={{ color: 'var(--muted)', fontSize: 16, fontWeight: 600 }}>tenant</span></div>
          <div className="kosku-stat-sub">Akumulasi {RP(7900000)}</div>
        </Card>
      </div>

      <Card padding={0}>
        <div className="kosku-table-card-head">
          <FilterBar>
            <Pill active>Semua bulan</Pill>
            <Pill>Mei 2026</Pill>
            <Pill>Apr 2026</Pill>
            <Pill>Mar 2026</Pill>
          </FilterBar>
          <div className="kosku-search" style={{ maxWidth: 240, margin: 0 }}>
            <window.Icon name="search" size={14} />
            <input placeholder="Cari tenant atau kamar…" />
          </div>
        </div>
        <TransactionsTable items={inflows} />
      </Card>
    </>
  );
}

function OutflowPage({ transactions, onAdd }) {
  const { Card, Button, Pill, RP, TransactionsTable, KATEGORI_OUTFLOW } = window;
  const outflows = transactions.filter(t => t.tipe === 'outflow');
  const total = outflows.reduce((s, t) => s + t.nominal, 0);
  return (
    <>
      <div className="kosku-page-head">
        <div>
          <h1 className="kosku-h1">Pengeluaran <em>(Outflow)</em></h1>
          <div className="kosku-page-head-sub">Catatan pengeluaran operasional kos — Mei 2026.</div>
        </div>
        <div className="kosku-page-actions">
          <Button variant="ghost" icon="filter">Filter</Button>
          <Button variant="accent" icon="plus" onClick={() => onAdd('outflow')}>Catat outflow</Button>
        </div>
      </div>

      <div className="kosku-hero" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        <Card padding={22}>
          <div className="kosku-stat-label">Total Outflow Mei</div>
          <div className="kosku-stat-value">{RP(total)}</div>
          <div className="kosku-stat-sub">{outflows.length} transaksi tercatat</div>
        </Card>
        <Card padding={22}>
          <div className="kosku-stat-label">Kategori Terbesar</div>
          <div className="kosku-stat-value" style={{ fontSize: 22 }}>Listrik</div>
          <div className="kosku-stat-sub">{RP(1850000)} (43%)</div>
        </Card>
        <Card padding={22}>
          <div className="kosku-stat-label">vs Bulan Lalu</div>
          <div className="kosku-stat-value" style={{ color: 'var(--positive)' }}>−7,6%</div>
          <div className="kosku-stat-sub">Hemat {RP(350000)} dari April</div>
        </Card>
      </div>

      <Card padding={0}>
        <div className="kosku-table-card-head">
          <FilterBar>
            <Pill active>Semua kategori</Pill>
            {KATEGORI_OUTFLOW.slice(0, 5).map(c => <Pill key={c.id}>{c.label}</Pill>)}
          </FilterBar>
          <div className="kosku-search" style={{ maxWidth: 240, margin: 0 }}>
            <window.Icon name="search" size={14} />
            <input placeholder="Cari deskripsi…" />
          </div>
        </div>
        <TransactionsTable items={outflows} />
      </Card>
    </>
  );
}

function LaporanPage() {
  const { Card, Button, RP, SectionHeader, Icon, Badge } = window;
  const trend = window.MONTHLY_TREND;
  const monthLabels = ['Desember 2025', 'Januari 2026', 'Februari 2026', 'Maret 2026', 'April 2026', 'Mei 2026'];
  return (
    <>
      <div className="kosku-page-head">
        <div>
          <h1 className="kosku-h1">Laporan <em>Bulanan</em></h1>
          <div className="kosku-page-head-sub">Unduh ringkasan arus kas per bulan dalam format PDF atau Excel.</div>
        </div>
        <div className="kosku-page-actions">
          <Button variant="ghost" icon="calendar">2026</Button>
          <Button variant="primary" icon="download">Unduh ringkasan tahunan</Button>
        </div>
      </div>

      <Card padding={28}>
        <SectionHeader
          title="Ringkasan Tahun Berjalan"
          subtitle="Januari – Mei 2026, akumulasi seluruh kos yang dikelola."
        />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, marginTop: 16 }}>
          <div>
            <div className="kosku-stat-label">Total Inflow YTD</div>
            <div className="kosku-stat-value" style={{ color: 'var(--positive)' }}>{RP(89300000)}</div>
          </div>
          <div>
            <div className="kosku-stat-label">Total Outflow YTD</div>
            <div className="kosku-stat-value" style={{ color: 'var(--negative)' }}>{RP(22500000)}</div>
          </div>
          <div>
            <div className="kosku-stat-label">Net YTD</div>
            <div className="kosku-stat-value">{RP(66800000)}</div>
          </div>
          <div>
            <div className="kosku-stat-label">Rata-rata Net / Bulan</div>
            <div className="kosku-stat-value">{RP(13360000)}</div>
          </div>
        </div>
      </Card>

      <Card padding={0}>
        <div className="kosku-table-card-head">
          <div>
            <h2 className="kosku-section-title">Laporan per Bulan</h2>
            <p className="kosku-section-sub">Klik unduh untuk menyimpan PDF atau Excel.</p>
          </div>
        </div>
        <table className="kosku-table">
          <thead>
            <tr>
              <th>Periode</th>
              <th className="num">Inflow</th>
              <th className="num">Outflow</th>
              <th className="num">Net</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {[...trend].reverse().map((m, i) => {
              const realIdx = trend.length - 1 - i;
              const net = m.inflow - m.outflow;
              const negative = net < 0;
              return (
                <tr key={i}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: 'var(--surface-alt)', display: 'grid', placeItems: 'center',
                        color: 'var(--ink-2)'
                      }}>
                        <Icon name="report" size={16} />
                      </div>
                      <div>
                        <div style={{ fontWeight: 700 }}>{monthLabels[realIdx]}</div>
                        <div className="kosku-tx-row-desc-sub">Dibuat otomatis · {Math.round(m.inflow / 1850000)} tenant</div>
                      </div>
                    </div>
                  </td>
                  <td className="num is-positive">{RP(m.inflow)}</td>
                  <td className="num is-negative">{RP(m.outflow)}</td>
                  <td className={'num ' + (negative ? 'is-negative' : '')}>{RP(net)}</td>
                  <td>
                    <Badge tone={i === 0 ? 'warning' : 'positive'}>
                      {i === 0 ? 'Berjalan' : 'Selesai'}
                    </Badge>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                      <Button size="sm" variant="ghost" icon="download">PDF</Button>
                      <Button size="sm" variant="quiet" icon="download">Excel</Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </>
  );
}

function TenantPage({ tenants }) {
  const { Card, Button, Pill, RP, Avatar, Badge, Icon } = window;
  const [filter, setFilter] = React.useState('semua');
  const filtered = filter === 'semua' ? tenants : tenants.filter(t => t.status === filter);
  const stat = (k) => tenants.filter(t => t.status === k).length;
  return (
    <>
      <div className="kosku-page-head">
        <div>
          <h1 className="kosku-h1">Tenant <em>Aktif</em></h1>
          <div className="kosku-page-head-sub">Status pembayaran sewa Mei 2026 — semua tenant di Kos Anggrek Putri.</div>
        </div>
        <div className="kosku-page-actions">
          <Button variant="ghost" icon="download">Export CSV</Button>
          <Button variant="primary" icon="bell">Ingatkan menunggak</Button>
        </div>
      </div>

      <div className="kosku-hero" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
        <Card padding={20}>
          <div className="kosku-stat-label">Total Tenant</div>
          <div className="kosku-stat-value">{tenants.length}</div>
          <div className="kosku-stat-sub">Dari 18 kamar tersedia</div>
        </Card>
        <Card padding={20}>
          <div className="kosku-stat-label" style={{ color: 'var(--positive)' }}>
            <span className="status-dot lunas" />Lunas
          </div>
          <div className="kosku-stat-value">{stat('lunas')}</div>
          <div className="kosku-stat-sub">{Math.round(stat('lunas') / tenants.length * 100)}% dari total</div>
        </Card>
        <Card padding={20}>
          <div className="kosku-stat-label" style={{ color: 'var(--warning)' }}>
            <span className="status-dot belum" />Belum jatuh tempo
          </div>
          <div className="kosku-stat-value">{stat('belum-jatuh-tempo')}</div>
          <div className="kosku-stat-sub">Tagihan aktif</div>
        </Card>
        <Card padding={20}>
          <div className="kosku-stat-label" style={{ color: 'var(--negative)' }}>
            <span className="status-dot menunggak" />Menunggak
          </div>
          <div className="kosku-stat-value">{stat('menunggak')}</div>
          <div className="kosku-stat-sub">Perlu tindak lanjut</div>
        </Card>
      </div>

      <Card padding={0}>
        <div className="kosku-table-card-head">
          <FilterBar>
            <Pill active={filter === 'semua'} onClick={() => setFilter('semua')}>Semua</Pill>
            <Pill active={filter === 'lunas'} onClick={() => setFilter('lunas')}>Lunas</Pill>
            <Pill active={filter === 'belum-jatuh-tempo'} onClick={() => setFilter('belum-jatuh-tempo')}>Belum jatuh tempo</Pill>
            <Pill active={filter === 'menunggak'} onClick={() => setFilter('menunggak')}>Menunggak</Pill>
          </FilterBar>
          <div className="kosku-search" style={{ maxWidth: 240, margin: 0 }}>
            <Icon name="search" size={14} />
            <input placeholder="Cari nama atau kamar…" />
          </div>
        </div>
        <table className="kosku-table">
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Kamar</th>
              <th>Sewa</th>
              <th>Jatuh tempo</th>
              <th>Status</th>
              <th className="num">Pembayaran terakhir</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Avatar name={t.nama} size={36} />
                    <div>
                      <div style={{ fontWeight: 600 }}>{t.nama}</div>
                      <div className="kosku-tx-row-desc-sub">Sejak {t.sejak}</div>
                    </div>
                  </div>
                </td>
                <td><strong>{t.kamar}</strong></td>
                <td className="kosku-num">{RP(t.sewa)}</td>
                <td className="kosku-muted">Tgl {t.jatuhTempo} tiap bulan</td>
                <td>
                  {t.status === 'lunas' && <Badge tone="positive"><span className="status-dot lunas" />Lunas</Badge>}
                  {t.status === 'menunggak' && <Badge tone="negative"><span className="status-dot menunggak" />Menunggak</Badge>}
                  {t.status === 'belum-jatuh-tempo' && <Badge tone="warning"><span className="status-dot belum" />Belum jatuh tempo</Badge>}
                </td>
                <td className="num kosku-muted" style={{ fontWeight: 500 }}>
                  {t.tanggalBayar ? window.fmtDate(t.tanggalBayar) : '—'}
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                    {t.status === 'menunggak' && <Button size="sm" variant="accent">Tagih</Button>}
                    <Button size="sm" variant="quiet">Detail</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

Object.assign(window, { InflowPage, OutflowPage, LaporanPage, TenantPage });
