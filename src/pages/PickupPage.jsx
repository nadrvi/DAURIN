import { useState } from "react";
import Icon from "../components/Icon.jsx";
import PageTitle from "../components/PageTitle.jsx";
import ServiceNote from "../components/ServiceNote.jsx";
import { PickupRow } from "../components/PickupEntries.jsx";
import { materialRates } from "../data/materials.js";
import { createId, dateForInput, rupiah } from "../lib/formatters.js";
import PickupDetail from "./PickupDetail.jsx";

function ProcessStep({ number, title, detail }) {
  return <li><span>{number}</span><div><strong>{title}</strong><small>{detail}</small></div></li>;
}

export default function PickupPage({ state, selectedPickup, onOpenPickup, onBack, onSave, notify }) {
  const [fileName, setFileName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const selected = state.pickups.find((pickup) => pickup.id === selectedPickup);

  if (selected) {
    return <PickupDetail pickup={selected} onBack={onBack} />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const photo = formData.get("photo");
    const pickupDate = String(formData.get("date") || "");
    const category = materialRates.find((item) => item.id === formData.get("category"));
    const address = String(formData.get("address") || "").trim();
    setErrorMessage("");

    if (!category || !pickupDate || !formData.get("slot") || !address || !(photo instanceof File) || !photo.name) {
      setErrorMessage("Lengkapi kolom wajib dan pilih foto.");
      return;
    }
    if (pickupDate < dateForInput()) {
      setErrorMessage("Pilih tanggal hari ini atau setelahnya.");
      return;
    }
    if (!photo.type.startsWith("image/")) {
      setErrorMessage("Pilih file gambar.");
      return;
    }
    if (photo.size > 10 * 1024 * 1024) {
      setErrorMessage("Foto maksimal 10 MB.");
      return;
    }

    const pickup = {
      id: createId(),
      category: category.id,
      lockedRate: category.price,
      date: pickupDate,
      slot: String(formData.get("slot")),
      address,
      notes: String(formData.get("notes") || "").trim(),
      photoName: photo.name,
      status: "Tersimpan di perangkat",
      createdAt: new Date().toISOString(),
    };
    const nextState = { ...state, pickups: [pickup, ...state.pickups] };
    if (!onSave(nextState)) return;
    notify("Permintaan tersimpan di perangkat, belum dikirim.");
    onOpenPickup(pickup.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageTitle eyebrow="JEMPUT SAMPAH" title={state.pickups.length ? "Permintaan penjemputan" : "Jadwalkan penjemputan"} subtitle="Pilih sampah dan waktu penjemputan." />
      <div className="pickup-layout">
        <section className="form-card">
          <div className="form-card-heading">
            <span className="step-number">01</span>
            <div><h2>Detail sampah</h2><p>Harga indikatif, final setelah timbang.</p></div>
          </div>
          <form id="pickup-form" noValidate onSubmit={handleSubmit}>
            <fieldset className="category-field" data-tour="tour-pickup-category">
              <legend>Jenis sampah <span className="required-mark">*</span></legend>
              <div className="category-grid grid grid-cols-2 desktop:grid-cols-4">
                {materialRates.map((item, index) => (
                  <label className="category-option" key={item.id}>
                    <input type="radio" name="category" value={item.id} defaultChecked={index === 0} />
                    <span className="category-inner">
                      <span className={`material-icon ${item.color}`}><Icon name={item.icon} size={21} /></span>
                      <span className="category-copy"><strong>{item.name}</strong><small>{rupiah(item.price)} / kg</small></span>
                      <span className="radio-dot" />
                    </span>
                  </label>
                ))}
              </div>
              <p className="field-help">Pisahkan dan keringkan sampah. Kurir menimbang di lokasi.</p>
            </fieldset>
            <div className="form-row grid gap-3 tablet:grid-cols-2" data-tour="tour-pickup-schedule">
              <label className="field">
                <span>Tanggal penjemputan <b>*</b></span>
                <span className="input-wrap"><Icon name="calendar" size={17} /><input type="date" name="date" min={dateForInput()} defaultValue={dateForInput(1)} required /></span>
              </label>
              <label className="field">
                <span>Waktu yang diinginkan <b>*</b></span>
                <span className="input-wrap"><Icon name="clock" size={17} /><select name="slot" required>
                  <option value="Pagi, 08.00–11.00">Pagi, 08.00–11.00</option>
                  <option value="Siang, 11.00–14.00">Siang, 11.00–14.00</option>
                  <option value="Sore, 14.00–17.00">Sore, 14.00–17.00</option>
                </select></span>
              </label>
            </div>
            <label className="field">
              <span>Alamat penjemputan <b>*</b></span>
              <textarea name="address" rows="3" placeholder="Jalan, nomor rumah, RT/RW, patokan" data-tour="tour-pickup-address" required />
              <small className="field-help">Disimpan di perangkat ini.</small>
            </label>
            <label className="field">
              <span>Foto sampah <b>*</b></span>
              <span className="upload-box" data-tour="tour-pickup-photo">
                <Icon name="camera" size={21} />
                <span><strong>Pilih foto sampahmu</strong><small>Gambar hingga 10 MB; belum diunggah</small></span>
                <span className="upload-cta">Pilih foto</span>
                <input type="file" name="photo" accept="image/*" required onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} />
              </span>
              <span className="file-name">{fileName}</span>
            </label>
            <label className="field">
              <span>Catatan untuk kurir <small>(opsional)</small></span>
              <textarea name="notes" rows="2" placeholder="Contoh: di teras depan" />
            </label>
            <div className="form-notice"><Icon name="info" size={17} /><span>Saldo masuk setelah sampah lolos pemeriksaan dan ditimbang.</span></div>
            <p className="form-error" aria-live="polite">{errorMessage}</p>
            <button className="button button-primary button-wide w-full" type="submit" data-tour="tour-pickup-submit">Konfirmasi penjemputan <Icon name="arrow" size={17} /></button>
          </form>
        </section>
        <aside className="pickup-aside">
          <div className="aside-card process-card">
            <span className="aside-icon"><Icon name="truck" /></span>
            <h3>Proses jemput</h3>
            <ol className="process-list">
              <ProcessStep number="1" title="Kirim permintaan" detail="Pilih sampah dan unggah foto." />
              <ProcessStep number="2" title="Kurir memeriksa" detail="Sampah ditimbang di lokasi." />
              <ProcessStep number="3" title="Saldo dikreditkan" detail="Jika sampah layak." />
            </ol>
          </div>
          <div className="aside-card price-card">
            <p className="eyebrow">HARGA INDIKATIF / KG</p>
            {materialRates.map((item) => <div className="price-row" key={item.id}><span>{item.name}</span><strong>{rupiah(item.price)}</strong></div>)}
            <p className="fine-print">Harga akhir mengikuti hasil timbang.</p>
          </div>
        </aside>
      </div>
      {state.pickups.length > 0 && (
        <section className="section-block pickup-history">
          <div className="section-heading"><div><p className="eyebrow">RIWAYAT</p><h2>Permintaan sebelumnya</h2></div></div>
          <div className="activity-list">{state.pickups.map((pickup) => <PickupRow key={pickup.id} pickup={pickup} onClick={() => onOpenPickup(pickup.id)} />)}</div>
        </section>
      )}
      <ServiceNote>Permintaan belum terkirim ke kurir.</ServiceNote>
    </>
  );
}
