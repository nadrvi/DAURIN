import Icon from "../components/Icon.jsx";
import PageTitle from "../components/PageTitle.jsx";
import ServiceNote from "../components/ServiceNote.jsx";
import { materialRates } from "../data/materials.js";
import { formatDate, formatTimestamp, rupiah } from "../lib/formatters.js";

function TrackingStep({ number, title, detail }) {
  return <li><span>{number}</span><div><strong>{title}</strong><small>{detail}</small></div></li>;
}

export default function PickupDetail({ pickup, onBack }) {
  const item = materialRates.find((rate) => rate.id === pickup.category);
  return (
    <>
      <button className="back-link" type="button" onClick={onBack}><Icon name="chevron" size={16} /> Kembali ke permintaan</button>
      <PageTitle
        eyebrow="DETAIL PERMINTAAN"
        title="Penjemputan sampah"
        subtitle={`Dibuat ${formatDate(pickup.createdAt.slice(0, 10))}`}
        aside={<span className="status-tag large"><Icon name="clock" size={15} /> {pickup.status}</span>}
      />
      <div className="detail-grid">
        <section className="form-card">
          <div className="detail-item">
            <span className={`material-icon ${item?.color || "mint"}`}><Icon name={item?.icon || "recycle"} size={22} /></span>
            <div><small>JENIS SAMPAH</small><strong>{item?.name || "Sampah terpilah"}</strong><span>Harga referensi: {rupiah(pickup.lockedRate || item?.price || 0)} / kg</span></div>
          </div>
          <div className="detail-divider" />
          <div className="detail-pair">
            <div><small>JADWAL</small><strong>{formatDate(pickup.date)} · {pickup.slot}</strong></div>
            <div><small>ALAMAT</small><strong>{pickup.address}</strong></div>
          </div>
          {pickup.notes && <div className="detail-pair"><div><small>CATATAN</small><strong>{pickup.notes}</strong></div></div>}
          <div className="form-notice"><Icon name="info" size={17} /><span>Saldo masuk setelah sampah lolos pemeriksaan dan ditimbang.</span></div>
        </section>
        <aside className="aside-card tracking-card">
          <h3>Perjalanan permintaan</h3>
          <ol className="tracking-list">
            <li className="complete"><span><Icon name="check" size={14} /></span><div><strong>Tersimpan di perangkat</strong><small>{formatTimestamp(pickup.createdAt, { hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" })}</small></div></li>
            <TrackingStep number="2" title="Dikirim ke kurir" detail="Menunggu layanan tersedia" />
            <TrackingStep number="3" title="Inspeksi & penimbangan" detail="Kurir memeriksa di lokasi" />
            <TrackingStep number="4" title="Kredit saldo" detail="Setelah sampah dinyatakan layak" />
          </ol>
          <div className="service-callout">Belum tersambung ke kurir.</div>
        </aside>
      </div>
      <ServiceNote>Permintaan tersimpan di perangkat, belum dikirim.</ServiceNote>
    </>
  );
}
