// Main app shell — sidebar, topbar, routing

function Sidebar({ page, onNav, role, onRoleChange, counts }) {
  const { Icon } = window;
  const items = [
    { id: 'dashboard', label: 'Beranda', icon: 'home' },
    { id: 'inflow', label: 'Pemasukan', icon: 'inflow' },
    { id: 'outflow', label: 'Pengeluaran', icon: 'outflow' },
    { id: 'laporan', label: 'Laporan', icon: 'report' },
    { id: 'tenant', label: 'Tenant', icon: 'tenants', pill: counts.tunggakan },
  ];
  return (
    <aside className="kosku-sidebar">
      <div className="kosku-logo">
        <div className="kosku-logo-mark">
          <Icon name="logo" size={18} color="#FF7A4D" />
        </div>
        <div className="kosku-logo-wm">Kos<span>Ku</span></div>
      </div>
      <div className="kosku-nav-group-label">Workspace</div>
      {items.map(it => (
        <button
          key={it.id}
          className={'kosku-nav-item' + (page === it.id ? ' is-active' : '')}
          onClick={() => onNav(it.id)}>
          <Icon name={it.icon} size={17} stroke={page === it.id ? 2 : 1.7} />
          <span>{it.label}</span>
          {it.pill ? <span className="kosku-nav-pill">{it.pill}</span> : null}
        </button>
      ))}
      <div className="kosku-nav-group-label">Akun</div>
      <button className="kosku-nav-item">
        <Icon name="settings" size={17} stroke={1.7} />
        <span>Pengaturan</span>
      </button>
      <button className="kosku-nav-item">
        <Icon name="bell" size={17} stroke={1.7} />
        <span>Notifikasi</span>
        <span className="kosku-nav-pill">3</span>
      </button>

      <div className="kosku-sidebar-foot">
        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          Tampilan Role
        </div>
        <div className="kosku-role-switch">
          <button className={role === 'pengelola' ? 'is-active' : ''} onClick={() => onRoleChange('pengelola')}>Pengelola</button>
          <button className={role === 'tenant' ? 'is-active' : ''} onClick={() => onRoleChange('tenant')}>Tenant</button>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ kos, role }) {
  const { Icon, Avatar } = window;
  return (
    <div className="kosku-topbar">
      <div className="kosku-kos-pick">
        <div className="kosku-kos-pick-thumb">A</div>
        <div className="kosku-kos-pick-meta">
          <div className="kosku-kos-pick-meta-name">{kos.nama}</div>
          <div className="kosku-kos-pick-meta-sub">{kos.terisi}/{kos.kamar} kamar terisi · {kos.alamat.split(',')[0]}</div>
        </div>
        <Icon name="down" size={14} />
      </div>
      <div className="kosku-search">
        <Icon name="search" size={14} />
        <input placeholder="Cari tenant, transaksi, kamar…" />
        <kbd>⌘K</kbd>
      </div>
      <div style={{ flex: 1 }} />
      <button className="kosku-iconbtn">
        <Icon name="bell" size={16} />
        <span className="kosku-dot-notif" />
      </button>
      <div className="kosku-profile">
        <Avatar name={role === 'tenant' ? 'Sarah Putri' : 'Bu Lestari'} size={30} />
        <div className="kosku-profile-meta">
          <div className="kosku-profile-meta-name">{role === 'tenant' ? 'Sarah Putri' : 'Bu Lestari'}</div>
          <div className="kosku-profile-meta-role">{role === 'tenant' ? 'Tenant · Kamar 101' : 'Pengelola · 3 kos'}</div>
        </div>
        <Icon name="down" size={14} />
      </div>
    </div>
  );
}

function Toast({ message, onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div className="kosku-toast">
      <div className="kosku-toast-icon"><window.Icon name="check" size={16} stroke={2.6} color="#fff" /></div>
      <div>{message}</div>
    </div>
  );
}

function App() {
  const {
    KOS_LIST, TENANTS, TRANSACTIONS,
    DashboardView, InflowPage, OutflowPage, LaporanPage, TenantPage,
    TenantPortalView, AddTransactionModal,
  } = window;

  const [page, setPage] = React.useState('dashboard');
  const [role, setRole] = React.useState('pengelola');
  const [modalOpen, setModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState('inflow');
  const [transactions, setTransactions] = React.useState(TRANSACTIONS);
  const [tenants, setTenants] = React.useState(TENANTS);
  const [toast, setToast] = React.useState(null);

  const kos = KOS_LIST[0];
  const counts = {
    tunggakan: tenants.filter(t => t.status === 'menunggak').length,
  };

  const openModal = (type) => {
    setModalType(type || 'inflow');
    setModalOpen(true);
  };

  const saveTransaction = (tx) => {
    setTransactions([tx, ...transactions]);
    setModalOpen(false);
    setToast(tx.tipe === 'inflow' ? 'Pemasukan berhasil dicatat.' : 'Pengeluaran berhasil dicatat.');
  };

  const markPaid = (id) => {
    setTenants(tenants.map(t => t.id === id ? { ...t, status: 'lunas', tanggalBayar: '2026-05-08' } : t));
    setToast('Status pembayaran tenant diperbarui.');
  };

  let content;
  if (role === 'tenant') {
    content = <TenantPortalView />;
  } else if (page === 'dashboard') {
    content = <DashboardView
      onAddTransaction={() => openModal('inflow')}
      transactions={transactions}
      tenants={tenants}
      onMarkPaid={markPaid}
      kos={kos} />;
  } else if (page === 'inflow') {
    content = <InflowPage transactions={transactions} onAdd={openModal} />;
  } else if (page === 'outflow') {
    content = <OutflowPage transactions={transactions} onAdd={openModal} />;
  } else if (page === 'laporan') {
    content = <LaporanPage />;
  } else if (page === 'tenant') {
    content = <TenantPage tenants={tenants} />;
  }

  return (
    <div className="kosku-app">
      <Sidebar page={page} onNav={setPage} role={role} onRoleChange={setRole} counts={counts} />
      <main className="kosku-main">
        <TopBar kos={kos} role={role} />
        {role === 'tenant' ? content : (
          <div className="kosku-content">{content}</div>
        )}
      </main>
      {modalOpen && (
        <AddTransactionModal
          initialType={modalType}
          tenants={tenants}
          onClose={() => setModalOpen(false)}
          onSave={saveTransaction} />
      )}
      <div className="kosku-toast-host">
        {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      </div>
    </div>
  );
}

Object.assign(window, { App, Sidebar, TopBar, Toast });
