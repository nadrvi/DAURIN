import Icon from "./Icon.jsx";
import { materialRates } from "../data/materials.js";
import { formatDate } from "../lib/formatters.js";

export function PickupSummary({ pickup, onClick }) {
  return (
    <button type="button" className="active-pickup-card" data-tour="tour-home-pickup" onClick={onClick}>
      <span className="active-pickup-icon"><Icon name="truck" size={22} /></span>
      <span className="active-pickup-copy">
        <small>STATUS PERMINTAAN</small>
        <strong>{pickup.status}</strong>
        <span>{formatDate(pickup.date)} · {pickup.slot}</span>
      </span>
      <span className="status-tag"><Icon name="clock" size={14} /> Belum dikirim</span>
      <Icon name="chevron" size={18} />
    </button>
  );
}

export function PickupRow({ pickup, onClick }) {
  const item = materialRates.find((rate) => rate.id === pickup.category);
  return (
    <button className="activity-row" type="button" onClick={onClick}>
      <span className={`activity-icon ${item?.color || "mint"}`}><Icon name={item?.icon || "recycle"} size={19} /></span>
      <span className="activity-copy"><strong>Jemput {item?.name || "sampah terpilah"}</strong><small>{formatDate(pickup.date)} · {pickup.slot}</small></span>
      <span className="activity-status">{pickup.status}</span>
      <Icon name="chevron" size={17} />
    </button>
  );
}
