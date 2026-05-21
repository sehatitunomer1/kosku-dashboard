// Main pengelola Dashboard view

function MonthlyTrendChart({ data }) {
  const [hover, setHover] = React.useState(null);
  const W = 640, H = 240, padT = 24, padB = 36, padL = 0, padR = 0;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;
  const max = Math.max(...data.flatMap(d => [d.inflow, d.outflow])) * 1.15;
  const groupW = innerW / data.length;
  const barW = 14;
  const gap = 4;
  // Line for net cashflow (smooth)
  const linePts = data.map((d, i) => {
    const x = padL + i * groupW + groupW / 2;
    const net = d.inflow - d.outflow;
    const y = padT + innerH - (net / max) * innerH;
    return [x, y];
  });
  // Smooth path
  const smoothPath = (pts) => {
    if (pts.length < 2) return '';
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
      const cx = (x1 + x2) / 2;
      d += ` C${cx},${y1} ${cx},${y2} ${x2},${y2}`;
    }
    return d;
  };
  // Grid lines
  const gridLines = [0.25, 0.5, 0.75, 1].map(p => padT + innerH - p * innerH);

  return (
    <div style={{ position: 'relative' }}>
      <svg viewBox={`0 0 ${W} ${H}`} className="kosku-chart-svg">
        {/* grid */}
        {gridLines.map((y, i) => (
          <line key={i} x1={padL} x2={W - padR} y1={y} y2={y}
            stroke="var(--border-soft)" strokeDasharray="2 4" />
        ))}
        {/* bars */}
        {data.map((d, i) => {
          const cx = padL + i * groupW + groupW / 2;
          const inH = (d.inflow / max) * innerH;
          const outH = (d.outflow / max) * innerH;
          const baseY = padT + innerH;
          return (
            <g key={i}
               onMouseEnter={() => setHover(i)}
               onMouseLeave={() => setHover(null)}>
              <rect x={cx - barW - gap / 2} y={baseY - inH} width={barW} height={inH}
                fill="var(--primary)" rx={5} />
              <rect x={cx + gap / 2} y={baseY - outH} width={barW} height={outH}
                fill="#1F1B17" rx={5} opacity={0.85} />
              {/* hover area */}
              <rect x={cx - groupW / 2} y={padT} width={groupW} height={innerH}
                fill="transparent" />
              {/* label */}
              <text x={cx} y={H - 8} textAnchor="middle" fontSize="11"
                fontWeight={hover === i ? 700 : 600}
                fill={hover === i ? 'var(--ink)' : 'var(--muted)'}>{d.bulan}</text>
            </g>
          );
        })}
        {/* net cashflow line */}
        <path d={smoothPath(linePts)} fill="none" stroke="var(--ink)"
          strokeWidth="2" strokeDasharray="5 5" opacity={0.35} />
        {linePts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3} fill="#FBF6EF" stroke="var(--ink)" strokeWidth={1.5} />
        ))}
      </svg>
      {hover != null && (
        <div className="kosku-chart-tip"
          style={{
            left: ((hover + 0.5) / data.length * 100) + '%',
            top: 0,
          }}>
          <div className="kosku-chart-tip-row">
            <span style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--primary)' }} />
            <span style={{ flex: 1, marginRight: 16 }}>Inflow</span>
            <span>{window.RP(data[hover].inflow)}</span>
          </div>
          <div className="kosku-chart-tip-row">
            <span style={{ width: 8, height: 8, borderRadius: 2, background: '#FBF6EF' }} />
            <span style={{ flex: 1, marginRight: 16 }}>Outflow</span>
            <span>{window.RP(data[hover].outflow)}</span>
          </div>
          <div className="kosku-chart-tip-row" style={{
            paddingTop: 4, marginTop: 4, borderTop: '1px solid rgba(255,255,255,0.15)'
          }}>
            <span style={{ flex: 1, marginRight: 16, fontWeight: 700 }}>Net</span>
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
              {window.RP(data[hover].inflow - data[hover].outflow)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function OutflowDonut({ data }) {
  const total = data.reduce((s, d) => s + d.nominal, 0);
  const cx = 75, cy = 75, r = 56, stroke = 22;
  const C = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="kosku-donut-wrap">
      <div className="kosku-donut">
        <svg viewBox="0 0 150 150" width={150} height={150}>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--bg-elev)" strokeWidth={stroke} />
          {data.map((d, i) => {
            const frac = d.nominal / total;
            const len = frac * C;
            const dash = `${len} ${C - len}`;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle key={i} cx={cx} cy={cy} r={r} fill="none"
                stroke={d.color} strokeWidth={stroke}
                strokeDasharray={dash} strokeDashoffset={dashOffset}
                transform="rotate(-90 75 75)" strokeLinecap="butt" />
            );
          })}
        </svg>
        <div className="kosku-donut-center">
          <div>
            <div className="kosku-donut-center-label">Total</div>
            <div className="kosku-donut-center-value">{window.RP(total)}</div>
          </div>
        </div>
      </div>
      <div className="kosku-donut-legend">
        {data.map((d, i) => (
          <div className="kosku-donut-row" key={i}>
            <span className="kosku-donut-row-swatch" style={{ background: d.color }} />
            <span className="kosku-donut-row-label">{d.label}</span>
            <span className="kosku-donut-row-val">{window.RP(d.nominal)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, trend, sub, ink }) {
  return (
    <div className={'kosku-card kosku-stat' + (ink ? ' kosku-stat--ink' : '')}>
      <div className="kosku-stat-deco" />
      <div className="kosku-stat-label">
        <span className="kosku-stat-icon"><window.Icon name={icon} size={14} /></span>
        {label}
      </div>
      <div className="kosku-stat-value">{value}</div>
      <div className="kosku-stat-sub">
        {trend != null && <window.StatTrend value={trend} />}
        <span>{sub}</span>
      </div>
    </div>
  );
}

function TransactionsTable({ items, limit }) {
  const { RP, CategoryChip, Icon } = window;
  const rows = limit ? items.slice(0, limit) : items;
  return (
    <table className="kosku-table">
      <thead>
        <tr>
          <th>Transaksi</th>
          <th>Kategori</th>
          <th>Tanggal</th>
          <th>Metode</th>
          <th className="num">Nominal</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(tx => (
          <tr key={tx.id}>
            <td>
              <div className="kosku-tx-row-desc">
                <div className={'kosku-tx-row-icon ' + (tx.tipe === 'inflow' ? 'is-in' : 'is-out')}>
                  <Icon name={tx.tipe === 'inflow' ? 'arrow-down-right' : 'arrow-up-right'} size={14} stroke={2.4} />
                </div>
                <div>
                  <div className="kosku-tx-row-desc-name">{tx.deskripsi}</div>
                  <div className="kosku-tx-row-desc-sub">
                    {tx.kamar ? `Kamar ${tx.kamar} · ` : ''}{tx.tipe === 'inflow' ? 'Pemasukan sewa' : 'Pengeluaran operasional'}
                  </div>
                </div>
              </div>
            </td>
            <td>
              {tx.kategori ? <CategoryChip kategori={tx.kategori} /> :
                <span className="kosku-cat-chip" style={{ '--cat-color': 'var(--positive)' }}>
                  <span className="kosku-cat-chip-dot" />Sewa
                </span>}
            </td>
            <td className="kosku-muted">{fmtDate(tx.tanggal)}</td>
            <td className="kosku-muted">{tx.metode}</td>
            <td className={'num ' + (tx.tipe === 'inflow' ? 'is-positive' : 'is-negative')}>
              {tx.tipe === 'inflow' ? '+' : '−'} {RP(tx.nominal)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function fmtDate(s) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const d = new Date(s);
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

function TenantOverdueList({ tenants, onMarkPaid }) {
  const overdue = tenants.filter(t => t.status === 'menunggak');
  const { RP, Avatar, Button, Badge } = window;
  if (overdue.length === 0) {
    return <div className="kosku-empty">Semua tenant sudah membayar 🎉</div>;
  }
  return (
    <div>
      {overdue.map(t => (
        <div className="kosku-tenant-row" key={t.id}>
          <Avatar name={t.nama} size={36} />
          <div className="kosku-grow">
            <div className="kosku-tenant-row-name">{t.nama}</div>
            <div className="kosku-tenant-row-sub">Kamar {t.kamar} · jatuh tempo tgl {t.jatuhTempo}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="kosku-tenant-row-amount">{RP(t.sewa)}</div>
            <Badge tone="negative" size="sm">Menunggak</Badge>
          </div>
        </div>
      ))}
    </div>
  );
}

function DashboardView({ onAddTransaction, transactions, tenants, onMarkPaid, kos }) {
  const { RP, Icon, Card, Button, SectionHeader } = window;
  const trend = window.MONTHLY_TREND;
  const cur = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const netCur = cur.inflow - cur.outflow;
  const netPrev = prev.inflow - prev.outflow;
  const inflowDelta = +(((cur.inflow - prev.inflow) / prev.inflow) * 100).toFixed(1);
  const outflowDelta = +(((cur.outflow - prev.outflow) / prev.outflow) * 100).toFixed(1);
  const netDelta = +(((netCur - netPrev) / netPrev) * 100).toFixed(1);
  const tunggakanTotal = tenants.filter(t => t.status === 'menunggak').reduce((s, t) => s + t.sewa, 0);
  const tunggakanCount = tenants.filter(t => t.status === 'menunggak').length;

  return (
    <>
      <div className="kosku-page-head">
        <div>
          <h1 className="kosku-h1">Halo, Bu Lestari 👋</h1>
          <div className="kosku-page-head-sub">
            Ini ringkasan arus kas <strong>{kos.nama}</strong> untuk bulan Mei 2026.
          </div>
        </div>
        <div className="kosku-page-actions">
          <Button variant="ghost" icon="download">Unduh laporan</Button>
          <Button variant="accent" icon="plus" onClick={onAddTransaction}>Catat transaksi</Button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="kosku-hero">
        <StatCard label="Inflow Mei" icon="inflow" value={RP(cur.inflow)} trend={inflowDelta} sub="vs Apr 2026" />
        <StatCard label="Outflow Mei" icon="outflow" value={RP(cur.outflow)} trend={-outflowDelta * -1} sub="vs Apr 2026" />
        <StatCard label="Net Cash Flow" icon="wallet" value={RP(netCur)} trend={netDelta} sub="vs Apr 2026" ink />
        <StatCard label="Tunggakan Aktif" icon="warning"
          value={RP(tunggakanTotal)}
          sub={`${tunggakanCount} tenant menunggak`} />
      </div>

      {/* Chart + Donut */}
      <div className="kosku-chart-grid">
        <Card padding={24}>
          <SectionHeader
            title="Tren 6 Bulan Terakhir"
            subtitle="Bandingkan inflow, outflow, dan net cash flow bulanan."
            action={
              <div style={{ display: 'flex', gap: 6 }}>
                <Pill active>6 bulan</Pill>
                <Pill>12 bulan</Pill>
                <Pill>Tahun ini</Pill>
              </div>
            }
          />
          <div className="kosku-chart-summary">
            <div>
              <div className="kosku-muted" style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Net Mei</div>
              <div className="kosku-chart-net">{RP(netCur)}</div>
            </div>
            <div className="kosku-chart-legend">
              <div className="kosku-chart-legend-item">
                <span className="kosku-chart-legend-swatch" style={{ background: 'var(--primary)' }} />
                Inflow
              </div>
              <div className="kosku-chart-legend-item">
                <span className="kosku-chart-legend-swatch" style={{ background: 'var(--ink)' }} />
                Outflow
              </div>
              <div className="kosku-chart-legend-item">
                <span className="kosku-chart-legend-swatch" style={{ background: 'transparent', borderTop: '2px dashed var(--ink)' }} />
                Net cash flow
              </div>
            </div>
          </div>
          <MonthlyTrendChart data={trend} />
        </Card>

        <Card padding={24}>
          <SectionHeader
            title="Outflow per Kategori"
            subtitle="Bulan ini, dipecah per jenis pengeluaran."
          />
          <OutflowDonut data={window.OUTFLOW_BREAKDOWN} />
        </Card>
      </div>

      {/* Alert + Tunggakan */}
      <div className="kosku-cols-2">
        <Card padding={0} style={{ overflow: 'hidden' }}>
          <div className="kosku-table-card-head">
            <div>
              <h2 className="kosku-section-title">Transaksi Terbaru</h2>
              <p className="kosku-section-sub">10 transaksi terakhir, inflow dan outflow.</p>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <Pill active>Semua</Pill>
              <Pill>Inflow</Pill>
              <Pill>Outflow</Pill>
            </div>
          </div>
          <TransactionsTable items={transactions} limit={6} />
          <div style={{ padding: 16, textAlign: 'center', borderTop: '1px solid var(--border-soft)' }}>
            <Button variant="quiet" size="sm" iconRight="right">Lihat semua transaksi</Button>
          </div>
        </Card>

        <Card padding={0}>
          <div className="kosku-table-card-head">
            <div>
              <h2 className="kosku-section-title">Tenant Menunggak</h2>
              <p className="kosku-section-sub">Total {RP(tunggakanTotal)} dari {tunggakanCount} tenant.</p>
            </div>
            <Button variant="quiet" size="sm">Ingatkan semua</Button>
          </div>
          <div style={{ padding: '0 8px 8px' }}>
            <TenantOverdueList tenants={tenants} onMarkPaid={onMarkPaid} />
          </div>
        </Card>
      </div>
    </>
  );
}

Object.assign(window, { DashboardView, TransactionsTable, fmtDate });
