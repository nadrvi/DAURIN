import Icon from "./Icon.jsx";

function NavButton({ id, label, icon, activeRoute, onNavigate, tourTarget }) {
  return (
    <button
      className={`nav-link ${activeRoute === id ? "active" : ""}`}
      type="button"
      aria-current={activeRoute === id ? "page" : undefined}
      data-tour={tourTarget}
      onClick={() => onNavigate(id)}
    >
      <Icon name={icon} />
      <span>{label}</span>
    </button>
  );
}

export function NavigationButton(props) {
  return <NavButton {...props} />;
}

export default function Sidebar({ route, onNavigate }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate("home"); }} aria-label="DAURIN, beranda">
        <span className="brand-mark"><Icon name="leaf" size={22} /></span>
        <span>DAURIN<span className="brand-dot">.</span></span>
      </a>
      <div className="sidebar-caption">MENU UTAMA</div>
      <nav className="side-nav" aria-label="Navigasi utama">
        <NavButton id="home" label="Beranda" icon="home" activeRoute={route} onNavigate={onNavigate} />
        <NavButton id="pickup" label="Jemput sampah" icon="recycle" activeRoute={route} onNavigate={onNavigate} tourTarget="tour-pickup-nav" />
        <NavButton id="wallet" label="Dompet saya" icon="wallet" activeRoute={route} onNavigate={onNavigate} tourTarget="tour-wallet-nav" />
      </nav>
      <div className="sidebar-bottom">
        <button type="button" className="profile-mini" data-tour="tour-profile-nav" onClick={() => onNavigate("profile")}>
          <span className="avatar">D</span>
          <span className="profile-mini-copy"><strong>Pengguna DAURIN</strong><small>Akun pelanggan</small></span>
          <Icon name="chevron" size={16} />
        </button>
      </div>
    </aside>
  );
}
