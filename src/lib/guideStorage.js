const GUIDE_STORAGE_KEY = "daurin-guide-seen-v1";

export function hasSeenGuide() {
  try {
    return localStorage.getItem(GUIDE_STORAGE_KEY) === "true";
  } catch (error) {
    console.warn("Status panduan DAURIN tidak dapat dibaca.", error);
    return false;
  }
}

export function markGuideSeen() {
  try {
    localStorage.setItem(GUIDE_STORAGE_KEY, "true");
    return true;
  } catch (error) {
    console.warn("Status panduan DAURIN tidak dapat disimpan.", error);
    return false;
  }
}
