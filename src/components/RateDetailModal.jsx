import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import { rupiah } from "../lib/formatters.js";

export default function RateDetailModal({ item, onClose, onSchedule }) {
  const dialogRef = useRef(null);
  const closeTimer = useRef(null);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => {
      clearTimeout(closeTimer.current);
      if (dialog.open) dialog.close();
    };
  }, []);

  function closeWithTransition(afterClose) {
    if (closing) return;
    setClosing(true);
    closeTimer.current = setTimeout(() => {
      if (dialogRef.current?.open) dialogRef.current.close();
      afterClose?.();
    }, 160);
  }

  return (
    <dialog
      ref={dialogRef}
      className={`rate-dialog${closing ? " is-closing" : ""}`}
      aria-labelledby="rate-dialog-title"
      onClose={() => {
        if (closing) onClose();
      }}
      onCancel={(event) => {
        event.preventDefault();
        closeWithTransition();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeWithTransition();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeWithTransition();
      }}
    >
      <div className="rate-dialog-content">
        <button className="icon-button rate-dialog-close" type="button" aria-label="Tutup detail harga" onClick={() => closeWithTransition()}>
          <Icon name="close" size={19} />
        </button>
        <span className={`material-icon ${item.color} rate-dialog-icon`}><Icon name={item.icon} size={25} /></span>
        <p className="eyebrow">HARGA REFERENSI</p>
        <h2 id="rate-dialog-title">{item.name}</h2>
        <p className="rate-dialog-price">{rupiah(item.price)} <span>/ kg</span></p>
        <p className="rate-dialog-description">{item.description}</p>
        <div className="rate-dialog-note">
          <Icon name="info" size={17} />
          <span>Harga akhir ditentukan setelah sampah diperiksa dan ditimbang.</span>
        </div>
        <button className="button button-primary button-wide w-full" type="button" onClick={() => closeWithTransition(onSchedule)}>
          Jadwalkan penjemputan <Icon name="arrow" size={17} />
        </button>
      </div>
    </dialog>
  );
}
