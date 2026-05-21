// Shared UI primitives + icons

function Icon({ name, size = 18, stroke = 1.8, color = 'currentColor' }) {
  const s = { width: size, height: size, fill: 'none', stroke: color, strokeWidth: stroke, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (name) {
    case 'home': return <svg viewBox="0 0 24 24" style={s}><path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>;
    case 'inflow': return <svg viewBox="0 0 24 24" style={s}><path d="M12 4v14"/><path d="M5 11l7 7 7-7"/></svg>;
    case 'outflow': return <svg viewBox="0 0 24 24" style={s}><path d="M12 20V6"/><path d="M5 13l7-7 7 7"/></svg>;
    case 'report': return <svg viewBox="0 0 24 24" style={s}><path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/></svg>;
    case 'tenants': return <svg viewBox="0 0 24 24" style={s}><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="10" r="2.6"/><path d="M15 20c0-2.6 1.8-4.8 4.5-4.8"/></svg>;
    case 'settings': return <svg viewBox="0 0 24 24" style={s}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.9.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.9 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.9l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.9.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.9-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.9V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>;
    case 'plus': return <svg viewBox="0 0 24 24" style={s}><path d="M12 5v14M5 12h14"/></svg>;
    case 'search': return <svg viewBox="0 0 24 24" style={s}><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>;
    case 'bell': return <svg viewBox="0 0 24 24" style={s}><path d="M6 8a6 6 0 1112 0c0 7 3 7 3 9H3c0-2 3-2 3-9z"/><path d="M10 21a2 2 0 004 0"/></svg>;
    case 'down': return <svg viewBox="0 0 24 24" style={s}><path d="M6 9l6 6 6-6"/></svg>;
    case 'up': return <svg viewBox="0 0 24 24" style={s}><path d="M6 15l6-6 6 6"/></svg>;
    case 'right': return <svg viewBox="0 0 24 24" style={s}><path d="M9 6l6 6-6 6"/></svg>;
    case 'left': return <svg viewBox="0 0 24 24" style={s}><path d="M15 6l-6 6 6 6"/></svg>;
    case 'arrow-up-right': return <svg viewBox="0 0 24 24" style={s}><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg>;
    case 'arrow-down-right': return <svg viewBox="0 0 24 24" style={s}><path d="M7 7l10 10"/><path d="M17 8v9H8"/></svg>;
    case 'bolt': return <svg viewBox="0 0 24 24" style={s}><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>;
    case 'drop': return <svg viewBox="0 0 24 24" style={s}><path d="M12 3s-6 7-6 12a6 6 0 0012 0c0-5-6-12-6-12z"/></svg>;
    case 'wrench': return <svg viewBox="0 0 24 24" style={s}><path d="M14.7 6.3a4 4 0 015.6 4.7l-9.3 9.3a2 2 0 01-2.8 0L5.7 18a2 2 0 010-2.8l9.3-9.3z"/><path d="M14 8l2 2"/></svg>;
    case 'wifi': return <svg viewBox="0 0 24 24" style={s}><path d="M2 9a16 16 0 0120 0"/><path d="M5 12.5a11 11 0 0114 0"/><path d="M8.5 16a6 6 0 017 0"/><circle cx="12" cy="19.5" r=".8" fill="currentColor"/></svg>;
    case 'broom': return <svg viewBox="0 0 24 24" style={s}><path d="M17 3l-7 7"/><path d="M5 21l4-10 8 8-10 4-2-2z"/></svg>;
    case 'dots': return <svg viewBox="0 0 24 24" style={s}><circle cx="6" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18" cy="12" r="1.4" fill="currentColor"/></svg>;
    case 'download': return <svg viewBox="0 0 24 24" style={s}><path d="M12 4v12"/><path d="M6 12l6 6 6-6"/><path d="M4 20h16"/></svg>;
    case 'filter': return <svg viewBox="0 0 24 24" style={s}><path d="M3 5h18l-7 9v6l-4-2v-4L3 5z"/></svg>;
    case 'calendar': return <svg viewBox="0 0 24 24" style={s}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>;
    case 'check': return <svg viewBox="0 0 24 24" style={s}><path d="M5 12l5 5L20 7"/></svg>;
    case 'x': return <svg viewBox="0 0 24 24" style={s}><path d="M6 6l12 12M6 18L18 6"/></svg>;
    case 'sparkle': return <svg viewBox="0 0 24 24" style={s}><path d="M12 3l1.8 4.5L18 9l-4.2 1.5L12 15l-1.8-4.5L6 9l4.2-1.5L12 3z"/><path d="M18 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>;
    case 'wallet': return <svg viewBox="0 0 24 24" style={s}><path d="M3 7a2 2 0 012-2h13v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><circle cx="17" cy="13.5" r="1.3" fill="currentColor"/></svg>;
    case 'warning': return <svg viewBox="0 0 24 24" style={s}><path d="M12 3l10 17H2L12 3z"/><path d="M12 10v5M12 18v.5"/></svg>;
    case 'menu': return <svg viewBox="0 0 24 24" style={s}><path d="M4 7h16M4 12h16M4 17h16"/></svg>;
    case 'logo': return <svg viewBox="0 0 24 24" style={{ ...s, fill: color, stroke: 'none' }}><path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1v-9z"/></svg>;
    default: return null;
  }
}

function Card({ children, style, padding = 20, hover = false, onClick, ...rest }) {
  const cls = 'kosku-card' + (hover ? ' kosku-card--hover' : '');
  return (
    <div className={cls} onClick={onClick} style={{ padding, cursor: onClick ? 'pointer' : 'default', ...style }} {...rest}>
      {children}
    </div>
  );
}

function Button({ variant = 'primary', size = 'md', children, onClick, icon, iconRight, style, type = 'button', disabled }) {
  const cls = `kosku-btn kosku-btn--${variant} kosku-btn--${size}`;
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled} style={style}>
      {icon && <Icon name={icon} size={size === 'sm' ? 14 : 16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 14 : 16} />}
    </button>
  );
}

function Badge({ children, tone = 'neutral', size = 'md' }) {
  return <span className={`kosku-badge kosku-badge--${tone} kosku-badge--${size}`}>{children}</span>;
}

function Pill({ active, onClick, children }) {
  return (
    <button type="button" className={'kosku-pill' + (active ? ' is-active' : '')} onClick={onClick}>
      {children}
    </button>
  );
}

function StatTrend({ value, suffix = '%' }) {
  const positive = value >= 0;
  return (
    <span className={'kosku-trend ' + (positive ? 'is-up' : 'is-down')}>
      <Icon name={positive ? 'arrow-up-right' : 'arrow-down-right'} size={12} stroke={2.4} />
      {positive ? '+' : ''}{value}{suffix}
    </span>
  );
}

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="kosku-section-header">
      <div>
        <h2 className="kosku-section-title">{title}</h2>
        {subtitle && <p className="kosku-section-sub">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function Avatar({ name, size = 32 }) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  // Stable color from name
  const colors = ['#FF7A4D', '#2DBE7E', '#8B7FE8', '#F5B544', '#4DA3FF', '#FF9F7A', '#E27DBE'];
  const hash = name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const bg = colors[hash % colors.length];
  return (
    <div className="kosku-avatar" style={{ width: size, height: size, background: bg, fontSize: size * 0.4 }}>
      {initials}
    </div>
  );
}

function CategoryChip({ kategori }) {
  const cat = window.KATEGORI_OUTFLOW.find(k => k.id === kategori);
  if (!cat) return null;
  return (
    <span className="kosku-cat-chip" style={{ '--cat-color': cat.color }}>
      <span className="kosku-cat-chip-dot" />
      {cat.label}
    </span>
  );
}

Object.assign(window, { Icon, Card, Button, Badge, Pill, StatTrend, SectionHeader, Avatar, CategoryChip });
