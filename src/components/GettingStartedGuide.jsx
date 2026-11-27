import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

export default function GettingStartedGuide({ onClose, onStart }) {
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
      afterClose();
    }, 160);
  }

  return (
    <dialog
      ref={dialogRef}
      className={`guide-dialog${closing ? " is-closing" : ""}`}
      aria-labelledby="guide-title"
      onCancel={(event) => {
        event.preventDefault();
        closeWithTransition(onClose);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeWithTransition(onClose);
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeWithTransition(onClose);
      }}
    >
      <div className="guide-content">
        <button className="icon-button guide-close" type="button" aria-label="Tutup panduan" onClick={() => closeWithTransition(onClose)}>
          <Icon name="close" size={19} />
        </button>
        <span className="guide-welcome-icon"><Icon name="spark" size={25} /></span>
        <p className="eyebrow">PANDUAN DAURIN</p>
        <h2 id="guide-title">Kenali DAURIN</h2>
        <p className="guide-intro">Ikuti tur singkat untuk melihat fitur utama aplikasi.</p>
        <p className="guide-note">
          <Icon name="info" size={16} />
          <span>Permintaan belum terkirim ke kurir dan saldo belum terhubung.</span>
        </p>
        <div className="guide-actions">
          <button className="guide-skip" type="button" onClick={() => closeWithTransition(onClose)}>Lewati</button>
          <button className="button button-primary" type="button" onClick={() => closeWithTransition(onStart)}>
            Mulai tur <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
