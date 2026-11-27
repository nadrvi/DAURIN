import Icon from "../components/Icon.jsx";
import PageTitle from "../components/PageTitle.jsx";
import { rupiah } from "../lib/formatters.js";

export default function ProfilePage({ state, onNavigate }) {
  return (
    <>
      <PageTitle eyebrow="AKUN" title="Profil kamu" subtitle="Informasi akun dan aktivitas." />
      <div className="profile-layout">
        <section className="form-card profile-card">
          <div className="profile-heading"><span className="profile-avatar">D</span><div><h2>Sahabat DAURIN</h2><p>Pelanggan</p></div></div>
          <div className="detail-divider" />
          <div className="profile-detail"><span><Icon name="user" size={18} /> Nama</span><strong data-tour="tour-profile-info">Sahabat DAURIN</strong></div>
          <div className="profile-detail"><span><Icon name="wallet" size={18} /> Saldo saat ini</span><strong>{rupiah(state.balance)}</strong></div>
          <div className="profile-detail"><span><Icon name="recycle" size={18} /> Total permintaan jemput</span><strong>{state.pickups.length} permintaan</strong></div>
          <div className="form-notice"><Icon name="info" size={17} /><span>Profil belum terhubung ke akun.</span></div>
        </section>
        <aside className="aside-card help-card">
          <span className="aside-icon"><Icon name="spark" /></span>
          <h3 data-tour="tour-profile-tips">Tips setor</h3>
          <ul><li>Pilah sesuai jenis.</li><li>Bilas dan keringkan.</li><li>Foto dengan jelas.</li><li>Tambahkan patokan alamat.</li></ul>
          <button className="button button-outline button-wide w-full" type="button" onClick={() => onNavigate("pickup")}>Jadwalkan jemput <Icon name="arrow" size={16} /></button>
        </aside>
      </div>
    </>
  );
}
