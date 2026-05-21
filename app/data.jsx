// Sample data for KosKu Cash Flow Dashboard

const RP = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

const KOS_LIST = [
  { id: 'k1', nama: 'Kos Anggrek Putri', alamat: 'Jl. Anggrek No. 12, Tebet', kamar: 18, terisi: 16 },
  { id: 'k2', nama: 'Kos Melati Eksekutif', alamat: 'Jl. Melati Raya 8, Kemang', kamar: 12, terisi: 10 },
  { id: 'k3', nama: 'Kos Mawar Campur', alamat: 'Jl. Mawar 22B, Cikini', kamar: 20, terisi: 19 },
];

const KATEGORI_OUTFLOW = [
  { id: 'listrik', label: 'Listrik', color: '#F5B544', icon: 'bolt' },
  { id: 'air', label: 'Air', color: '#4DA3FF', icon: 'drop' },
  { id: 'perawatan', label: 'Perawatan', color: '#8B7FE8', icon: 'wrench' },
  { id: 'wifi', label: 'Internet', color: '#2DBE7E', icon: 'wifi' },
  { id: 'kebersihan', label: 'Kebersihan', color: '#FF9F7A', icon: 'broom' },
  { id: 'lain', label: 'Lain-lain', color: '#9C9285', icon: 'dots' },
];

// Tenants for active kos (k1)
const TENANTS = [
  { id: 't1', nama: 'Sarah Putri', kamar: '101', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-03', sejak: 'Jan 2024' },
  { id: 't2', nama: 'Dimas Pratama', kamar: '102', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-04', sejak: 'Mar 2024' },
  { id: 't3', nama: 'Anisa Wulandari', kamar: '103', sewa: 2100000, jatuhTempo: 10, status: 'menunggak', tanggalBayar: null, sejak: 'Aug 2024' },
  { id: 't4', nama: 'Reza Mahendra', kamar: '104', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-02', sejak: 'Feb 2025' },
  { id: 't5', nama: 'Citra Lestari', kamar: '201', sewa: 2100000, jatuhTempo: 15, status: 'belum-jatuh-tempo', tanggalBayar: null, sejak: 'Nov 2024' },
  { id: 't6', nama: 'Bagas Arifin', kamar: '202', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-05', sejak: 'Sep 2024' },
  { id: 't7', nama: 'Mega Sari', kamar: '203', sewa: 1850000, jatuhTempo: 10, status: 'menunggak', tanggalBayar: null, sejak: 'Jan 2025' },
  { id: 't8', nama: 'Yoga Pratama', kamar: '204', sewa: 2100000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-01', sejak: 'Jun 2024' },
  { id: 't9', nama: 'Nadia Hapsari', kamar: '301', sewa: 2100000, jatuhTempo: 8, status: 'lunas', tanggalBayar: '2026-05-06', sejak: 'Apr 2024' },
  { id: 't10', nama: 'Fajar Nugroho', kamar: '302', sewa: 1850000, jatuhTempo: 12, status: 'belum-jatuh-tempo', tanggalBayar: null, sejak: 'Dec 2024' },
  { id: 't11', nama: 'Putri Larasati', kamar: '303', sewa: 2100000, jatuhTempo: 5, status: 'menunggak', tanggalBayar: null, sejak: 'Oct 2024' },
  { id: 't12', nama: 'Ardian Wijaya', kamar: '304', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-04', sejak: 'May 2024' },
  { id: 't13', nama: 'Lina Maharani', kamar: '305', sewa: 1850000, jatuhTempo: 7, status: 'lunas', tanggalBayar: '2026-05-07', sejak: 'Jul 2024' },
  { id: 't14', nama: 'Bayu Kusuma', kamar: '306', sewa: 2100000, jatuhTempo: 15, status: 'belum-jatuh-tempo', tanggalBayar: null, sejak: 'Feb 2025' },
  { id: 't15', nama: 'Indah Cahyani', kamar: '401', sewa: 2100000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-03', sejak: 'Mar 2025' },
  { id: 't16', nama: 'Galih Ramadhan', kamar: '402', sewa: 1850000, jatuhTempo: 5, status: 'lunas', tanggalBayar: '2026-05-05', sejak: 'Aug 2024' },
];

// 6-month history for chart (Des 2025 → Mei 2026)
const MONTHLY_TREND = [
  { bulan: 'Des', inflow: 16800000, outflow: 4900000 },
  { bulan: 'Jan', inflow: 17200000, outflow: 4200000 },
  { bulan: 'Feb', inflow: 17600000, outflow: 5100000 },
  { bulan: 'Mar', inflow: 18100000, outflow: 4350000 },
  { bulan: 'Apr', inflow: 17900000, outflow: 4600000 },
  { bulan: 'Mei', inflow: 18500000, outflow: 4250000 },
];

// Recent transactions (mix of inflow + outflow)
const TRANSACTIONS = [
  { id: 'tx1', tipe: 'inflow', tanggal: '2026-05-07', deskripsi: 'Sewa Mei — Lina Maharani', kamar: '305', kategori: null, nominal: 1850000, metode: 'Transfer BCA' },
  { id: 'tx2', tipe: 'outflow', tanggal: '2026-05-06', deskripsi: 'Tagihan PLN bulanan', kamar: null, kategori: 'listrik', nominal: 1850000, metode: 'Virtual Account' },
  { id: 'tx3', tipe: 'inflow', tanggal: '2026-05-06', deskripsi: 'Sewa Mei — Nadia Hapsari', kamar: '301', kategori: null, nominal: 2100000, metode: 'Transfer BCA' },
  { id: 'tx4', tipe: 'inflow', tanggal: '2026-05-05', deskripsi: 'Sewa Mei — Bagas Arifin', kamar: '202', kategori: null, nominal: 1850000, metode: 'QRIS' },
  { id: 'tx5', tipe: 'outflow', tanggal: '2026-05-05', deskripsi: 'Servis pompa air', kamar: null, kategori: 'perawatan', nominal: 450000, metode: 'Tunai' },
  { id: 'tx6', tipe: 'inflow', tanggal: '2026-05-05', deskripsi: 'Sewa Mei — Galih Ramadhan', kamar: '402', kategori: null, nominal: 1850000, metode: 'Transfer BCA' },
  { id: 'tx7', tipe: 'outflow', tanggal: '2026-05-04', deskripsi: 'Tagihan PDAM', kamar: null, kategori: 'air', nominal: 380000, metode: 'Virtual Account' },
  { id: 'tx8', tipe: 'inflow', tanggal: '2026-05-04', deskripsi: 'Sewa Mei — Ardian Wijaya', kamar: '304', kategori: null, nominal: 1850000, metode: 'Transfer BCA' },
  { id: 'tx9', tipe: 'outflow', tanggal: '2026-05-03', deskripsi: 'Internet Indihome 100 Mbps', kamar: null, kategori: 'wifi', nominal: 685000, metode: 'Auto-debit' },
  { id: 'tx10', tipe: 'inflow', tanggal: '2026-05-03', deskripsi: 'Sewa Mei — Sarah Putri', kamar: '101', kategori: null, nominal: 1850000, metode: 'QRIS' },
  { id: 'tx11', tipe: 'outflow', tanggal: '2026-05-02', deskripsi: 'Petugas kebersihan mingguan', kamar: null, kategori: 'kebersihan', nominal: 420000, metode: 'Tunai' },
  { id: 'tx12', tipe: 'inflow', tanggal: '2026-05-01', deskripsi: 'Sewa Mei — Yoga Pratama', kamar: '204', kategori: null, nominal: 2100000, metode: 'Transfer Mandiri' },
];

// Outflow breakdown by category for current month
const OUTFLOW_BREAKDOWN = [
  { kategori: 'listrik', label: 'Listrik', nominal: 1850000, color: '#F5B544' },
  { kategori: 'wifi', label: 'Internet', nominal: 685000, color: '#2DBE7E' },
  { kategori: 'perawatan', label: 'Perawatan', nominal: 720000, color: '#8B7FE8' },
  { kategori: 'kebersihan', label: 'Kebersihan', nominal: 420000, color: '#FF9F7A' },
  { kategori: 'air', label: 'Air', nominal: 380000, color: '#4DA3FF' },
  { kategori: 'lain', label: 'Lain-lain', nominal: 195000, color: '#9C9285' },
];

// Single-tenant view data (for tenant portal preview)
const ACTIVE_TENANT = {
  nama: 'Sarah Putri',
  kos: 'Kos Anggrek Putri',
  kamar: '101',
  sewa: 1850000,
  jatuhTempo: '5 Juni 2026',
  status: 'lunas',
  metodeTerakhir: 'QRIS',
  riwayat: [
    { bulan: 'Mei 2026', tanggal: '03 Mei 2026', nominal: 1850000, status: 'lunas' },
    { bulan: 'Apr 2026', tanggal: '04 Apr 2026', nominal: 1850000, status: 'lunas' },
    { bulan: 'Mar 2026', tanggal: '05 Mar 2026', nominal: 1850000, status: 'lunas' },
    { bulan: 'Feb 2026', tanggal: '06 Feb 2026', nominal: 1850000, status: 'lunas' },
    { bulan: 'Jan 2026', tanggal: '03 Jan 2026', nominal: 1850000, status: 'lunas' },
  ],
};

Object.assign(window, {
  RP, KOS_LIST, KATEGORI_OUTFLOW, TENANTS, MONTHLY_TREND,
  TRANSACTIONS, OUTFLOW_BREAKDOWN, ACTIVE_TENANT,
});
