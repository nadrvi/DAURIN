const STORAGE_KEY = "daurin-customer-v2";
const LEGACY_STORAGE_KEY = "daurin-customer-demo-v1";

const initialState = { balance: 0, pickups: [], withdrawals: [] };

function isValidDate(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function loadCustomerState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    const saved = JSON.parse(stored || "null");
    if (saved && typeof saved === "object") {
      return {
        balance: 0,
        pickups: Array.isArray(saved.pickups)
          ? saved.pickups
              .filter(
                (pickup) =>
                  pickup &&
                  typeof pickup.id === "string" &&
                  typeof pickup.date === "string" &&
                  Number.isFinite(Date.parse(`${pickup.date}T00:00:00`)) &&
                  isValidDate(pickup.createdAt) &&
                  typeof pickup.address === "string",
              )
              .map((pickup) => ({
                ...pickup,
                status: pickup.status === "Dibatalkan" ? "Dibatalkan" : "Tersimpan di perangkat",
              }))
          : [],
        withdrawals: Array.isArray(saved.withdrawals)
          ? saved.withdrawals
              .filter(
                (withdrawal) =>
                  withdrawal &&
                  typeof withdrawal.id === "string" &&
                  Number.isSafeInteger(withdrawal.amount) &&
                  withdrawal.amount > 0 &&
                  typeof withdrawal.destination === "string" &&
                  isValidDate(withdrawal.createdAt),
              )
              .map((withdrawal) => ({ ...withdrawal, status: "Belum diproses" }))
          : [],
      };
    }
  } catch (error) {
    console.warn("Data DAURIN tidak dapat dibaca dari penyimpanan lokal.", error);
  }
  return { ...initialState, pickups: [], withdrawals: [] };
}

export function saveCustomerState(nextState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
    return true;
  } catch (error) {
    console.warn("Data DAURIN tidak dapat disimpan di browser.", error);
    return false;
  }
}
