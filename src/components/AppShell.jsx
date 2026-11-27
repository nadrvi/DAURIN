import Icon from "./Icon.jsx";
import Sidebar, { NavigationButton } from "./Sidebar.jsx";

export default function AppShell({ route, selectedPickup, withdrawing, onNavigate, onOpenGuide, toast, children }) {
  return (
    <div className="app-shell min-h-screen">
      <Sidebar route={route} onNavigate={onNavigate} />
      <main className="main-content min-w-0">
        <header className="topbar flex items-center justify-between">
          <div className="mobile-brand">
            <span className="brand-mark"><Icon name="leaf" size={20} /></span>
            <strong>DAURIN<span className="brand-dot">.</span></strong>
          </div>
          <div className="topbar-location">
            <Icon name="pin" size={17} />
            <span>Layanan jemput sampah</span>
          </div>
          <button className="guide-trigger" type="button" onClick={onOpenGuide}>
            <Icon name="info" size={17} />
            <span>Panduan</span>
          </button>
        </header>
        <div
          key={`${route}-${selectedPickup || ""}-${withdrawing}`}
          className="page-content page-enter mx-auto w-full max-w-[1120px] px-4 pt-7 pb-9 tablet:px-6 tablet:pt-[34px] desktop:px-9 desktop:pt-9"
        >
          {children}
        </div>
      </main>
      <nav className="bottom-nav fixed inset-x-0 bottom-0 z-20" aria-label="Navigasi bawah">
        <NavigationButton id="home" label="Beranda" icon="home" activeRoute={route} onNavigate={onNavigate} />
        <NavigationButton id="pickup" label="Jemput" icon="recycle" activeRoute={route} onNavigate={onNavigate} tourTarget="tour-pickup-nav" />
        <NavigationButton id="wallet" label="Dompet" icon="wallet" activeRoute={route} onNavigate={onNavigate} tourTarget="tour-wallet-nav" />
        <NavigationButton id="profile" label="Profil" icon="user" activeRoute={route} onNavigate={onNavigate} tourTarget="tour-profile-nav" />
      </nav>
      <div className={`toast ${toast ? "show" : ""}`} role="status" aria-live="polite">{toast}</div>
    </div>
  );
}
