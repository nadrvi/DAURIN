import { useMemo } from "react";
import Icon from "../components/Icon.jsx";
import PageTitle from "../components/PageTitle.jsx";
import ServiceNote from "../components/ServiceNote.jsx";
import { materialRates } from "../data/materials.js";
import { createId, formatTimestamp, rupiah } from "../lib/formatters.js";

export default function WalletPage({ state, withdrawing, setWithdrawing, onNavigate, onSave, notify }) {
  const transactions = useMemo(() => [
    ...state.pickups
      .filter((pickup) => pickup.status === "Selesai")
      .map((pickup) => ({
        date: pickup.completedAt || pickup.createdAt,
        title: `Setor ${materialRates.find((item) => item.id === pickup.category)?.name || "sampah"}`,
        amount: pickup.creditAmount || 0,
        type: "in",
        status: "Berhasil",
      })),
    ...state.withdrawals.map((withdrawal) => ({
      date: withdrawal.createdAt,
      title: `Penarikan ${withdrawal.destination}`,
      amount: withdrawal.amount,
      type: "pending",
      status: withdrawal.status || "Belum diproses",
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)), [state.pickups, state.withdrawals]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const amount = Number(formData.get("amount"));
    const provider = String(formData.get("provider") || "").trim();
    const account = String(formData.get("account") || "").trim();

    if (!Number.isSafeInteger(amount) || amount <= 0 || amount > state.balance) {
      notify("Nominal melebihi saldo atau tidak valid.");
      return;
    }
    if (!provider || !account) {
      notify("Lengkapi bank/e-wallet dan nomor akun.");
      return;
    }

    const withdrawal = {
      id: createId(),
      amount,
      method: String(formData.get("method")),
      destination: provider,
      createdAt: new Date().toISOString(),
      status: "Belum diproses",
    };
    const nextState = { ...state, withdrawals: [withdrawal, ...state.withdrawals] };
    if (!onSave(nextState)) return;
    setWithdrawing(false);
    notify("Penarikan tersimpan, belum diproses.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      <PageTitle eyebrow="DOMPET" title="Saldo & transaksi" subtitle="Saldo dan riwayat transaksimu." />
      <section className="wallet-hero">
        <div>
          <span className="wallet-caption"><Icon name="wallet" size={17} /> SALDO DOMPET</span>
          <strong><span data-tour="tour-wallet-balance">{rupiah(state.balance)}</span></strong>
          <p>Saldo akan tampil setelah layanan terhubung.</p>
        </div>
        <button className="button button-light" type="button" data-tour="tour-wallet-withdraw" onClick={() => setWithdrawing(true)} disabled={state.balance <= 0}>
          Tarik saldo <Icon name="arrow" size={17} />
        </button>
        <div className="wallet-decoration" aria-hidden="true"><Icon name="leaf" size={116} /></div>
      </section>
      {withdrawing && (
        <section className="form-card withdrawal-card">
          <div className="form-card-heading">
            <span className="step-number"><Icon name="arrow" size={18} /></span>
            <div><h2>Ajukan penarikan</h2><p>Saldo dipotong setelah pembayaran berhasil.</p></div>
            <button className="icon-button" type="button" aria-label="Tutup form" onClick={() => setWithdrawing(false)}><Icon name="close" size={18} /></button>
          </div>
          <form noValidate onSubmit={handleSubmit}>
            <div className="form-row grid gap-3 tablet:grid-cols-2">
              <label className="field">
                <span>Nominal penarikan <b>*</b></span>
                <span className="input-wrap"><span className="input-prefix">Rp</span><input type="number" name="amount" min="1" max={state.balance} step="1" placeholder="Contoh: 50000" required /></span>
                <small className="field-help">Saldo tersedia: {rupiah(state.balance)}</small>
              </label>
              <label className="field">
                <span>Metode pencairan <b>*</b></span>
                <span className="input-wrap"><select name="method" required><option value="Transfer bank">Transfer bank</option><option value="E-wallet">E-wallet</option></select></span>
              </label>
            </div>
            <div className="form-row grid gap-3 tablet:grid-cols-2">
              <label className="field"><span>Nama bank / e-wallet <b>*</b></span><input type="text" name="provider" placeholder="Contoh: BCA atau GoPay" required /></label>
              <label className="field"><span>Nomor rekening / akun <b>*</b></span><input type="text" name="account" inputMode="numeric" placeholder="Masukkan nomor tujuan" required /></label>
            </div>
            <div className="form-notice"><Icon name="info" size={17} /><span>Pembayaran belum terhubung; penarikan tidak akan diproses.</span></div>
            <button className="button button-primary button-wide w-full" type="submit">Kirim penarikan <Icon name="arrow" size={17} /></button>
          </form>
        </section>
      )}
      <section className="section-block transaction-section">
        <div className="section-heading"><div><p className="eyebrow">RIWAYAT</p><h2 data-tour="tour-wallet-transactions">Transaksi dompet</h2></div><span className="transaction-count">{transactions.length} transaksi</span></div>
        {transactions.length > 0 ? (
          <div className="transaction-table">
            <div className="table-head"><span>TRANSAKSI</span><span>TANGGAL</span><span>STATUS</span><span>NOMINAL</span></div>
            {transactions.map((transaction, index) => (
              <div className="transaction-row" key={`${transaction.date}-${transaction.title}-${index}`}>
                <span className="transaction-name">
                  <span className={`transaction-icon ${transaction.type}`}><Icon name={transaction.type === "in" ? "arrow" : "clock"} size={17} /></span>
                  <span><strong>{transaction.title}</strong><small>{transaction.type === "in" ? "Kredit saldo" : "Permintaan pencairan"}</small></span>
                </span>
                <span>{formatTimestamp(transaction.date, { day: "numeric", month: "short", year: "numeric" })}</span>
                <span><i className={`transaction-status ${transaction.type}`}>{transaction.status}</i></span>
                <strong className={transaction.type === "in" ? "positive-amount" : ""}>{transaction.type === "in" ? "+" : "−"} {rupiah(transaction.amount)}</strong>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon"><Icon name="wallet" size={25} /></span>
            <strong>Belum ada transaksi</strong>
            <p>Riwayat setor dan penarikan tampil di sini.</p>
            <button className="button button-outline" type="button" onClick={() => onNavigate("pickup")}>
              Jadwalkan penjemputan <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </section>
      <ServiceNote>Penarikan belum terhubung ke layanan pembayaran.</ServiceNote>
    </>
  );
}
