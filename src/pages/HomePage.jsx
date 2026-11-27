import { useState } from "react";
import Icon from "../components/Icon.jsx";
import RateDetailModal from "../components/RateDetailModal.jsx";
import ServiceNote from "../components/ServiceNote.jsx";
import SortingIllustration from "../components/SortingIllustration.jsx";
import { PickupRow, PickupSummary } from "../components/PickupEntries.jsx";
import { materialRates } from "../data/materials.js";
import { formatDate, rupiah } from "../lib/formatters.js";

function RateCard({ item, onClick, tourTarget }) {
  return (
    <button className="rate-card" type="button" aria-label={`Lihat detail harga ${item.name}`} data-tour={tourTarget} onClick={onClick}>
      <span className={`material-icon ${item.color}`}><Icon name={item.icon} size={21} /></span>
      <div><strong>{item.name}</strong><small>{rupiah(item.price)} <span>/ kg</span></small></div>
      <span className="rate-arrow"><Icon name="chevron" size={16} /></span>
    </button>
  );
}

export default function HomePage({ state, onNavigate, onOpenPickup }) {
  const [selectedRate, setSelectedRate] = useState(null);
  const activePickup = state.pickups.find((pickup) => pickup.status !== "Selesai" && pickup.status !== "Dibatalkan");
  const latestPickups = state.pickups.slice(0, 2);
  const completedCount = state.pickups.filter((pickup) => pickup.status === "Selesai").length;

  return (
    <>
      <section className="welcome-row">
        <div>
          <h1 data-tour="tour-home-welcome">Halo, Sahabat DAURIN</h1>
        </div>
      </section>
      <section className="hero-card">
        <div className="hero-copy">
          <h2>Sampah terpilah,<br />lebih bernilai.</h2>
          <p>Kurir memeriksa dan menimbang sampah sebelum saldo masuk ke dompetmu.</p>
          <button className="button button-light" type="button" data-tour="tour-home-schedule" onClick={() => onNavigate("pickup")}>
            Jadwalkan penjemputan <Icon name="arrow" size={17} />
          </button>
        </div>
        <div className="hero-art"><SortingIllustration /></div>
      </section>
      <section className="stat-grid grid grid-cols-2 gap-3 tablet:grid-cols-3" aria-label="Ringkasan akun">
        <article className="stat-card balance-stat wallet-stat-card">
          <div className="stat-top"><span className="stat-icon"><Icon name="wallet" /></span><span className="stat-label">SALDO DOMPET</span></div>
          <strong className="stat-value" data-tour="tour-home-balance">{rupiah(state.balance)}</strong>
          <span className="stat-note">Belum terhubung</span>
          <span className="wallet-card-indicator" aria-hidden="true"><Icon name="arrow" size={16} /></span>
          <button className="wallet-card-action" type="button" aria-label="Buka menu Dompet" onClick={() => onNavigate("wallet")} />
        </article>
        <article className="stat-card">
          <div className="stat-top"><span className="stat-icon peach"><Icon name="truck" /></span><span className="stat-label">PENJEMPUTAN</span></div>
          <strong className="stat-value">{state.pickups.length} <small>permintaan</small></strong>
          <span className="stat-note">Total jadwal</span>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span className="stat-icon lilac"><Icon name="recycle" /></span><span className="stat-label">AKTIVITAS</span></div>
          <strong className="stat-value">{completedCount} <small>selesai</small></strong>
          <span className="stat-note">Riwayat setor</span>
        </article>
      </section>
      <section className="section-block">
        <div className="section-heading">
          <div><p className="eyebrow">PENJEMPUTAN</p><h2>{activePickup ? "Permintaan aktif" : "Jadwal penjemputan"}</h2></div>
        </div>
        {activePickup ? (
          <PickupSummary pickup={activePickup} onClick={() => onOpenPickup(activePickup.id)} />
        ) : (
          <div className="empty-pickup">
            <span className="empty-icon"><Icon name="recycle" size={25} /></span>
            <div><strong>Belum ada jadwal jemput</strong><p>Pilih sampah dan waktu jemput.</p></div>
            <button className="button button-outline" type="button" data-tour="tour-home-pickup" onClick={() => onNavigate("pickup")}>Buat jadwal <Icon name="arrow" size={16} /></button>
          </div>
        )}
      </section>
      <section className="section-block rates-section">
        <div className="section-heading">
          <div><p className="eyebrow">HARGA REFERENSI</p><h2>Harga indikatif</h2></div>
          <span className="rate-caption"><Icon name="info" size={15} /> Per kilogram</span>
        </div>
        <div className="rate-grid grid grid-cols-2 gap-2 desktop:grid-cols-4 desktop:gap-[11px]">
          {materialRates.map((item, index) => (
            <RateCard key={item.id} item={item} tourTarget={index === 0 ? "tour-material-card" : undefined} onClick={() => setSelectedRate(item)} />
          ))}
        </div>
        <p className="fine-print">Harga final ditentukan setelah timbang.</p>
      </section>
      {latestPickups.length > 0 && (
        <section className="section-block">
          <div className="section-heading">
            <div><p className="eyebrow">AKTIVITAS TERBARU</p><h2>Permintaan terakhirmu</h2></div>
            <button className="text-action" type="button" onClick={() => onNavigate("pickup")}>Lihat semua <Icon name="arrow" size={16} /></button>
          </div>
          <div className="activity-list">{latestPickups.map((pickup) => <PickupRow key={pickup.id} pickup={pickup} onClick={() => onOpenPickup(pickup.id)} />)}</div>
        </section>
      )}
      <ServiceNote>Saldo dan transaksi belum terhubung ke layanan DAURIN.</ServiceNote>
      {selectedRate && (
        <RateDetailModal
          item={selectedRate}
          onClose={() => setSelectedRate(null)}
          onSchedule={() => {
            setSelectedRate(null);
            onNavigate("pickup");
          }}
        />
      )}
    </>
  );
}
