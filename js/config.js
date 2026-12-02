// Mr Mahama's shop · settings.
//
// PREVIEW: while FIREBASE_CONFIG is empty the app runs on this phone only, with SAMPLE products
// (made-up prices) so it can be shown and tried. Nothing is shared between phones.
// LIVE: paste the Firebase web-app config below (see ../backend/README.md). Then every phone that
// signs in sees the same stock, and sales sync between Mr Mahama and the attendant.

export const SHOP = {
  name: "Mr Mahama's Shop",   // shown at the top of the app
  currency: "GH₵",
};

export const FIREBASE_CONFIG = {
  apiKey: "AIzaSyB3HZK8Q7oRnQuLaGK8TQ6RgTgcVDjsc1A",
  authDomain: "mahama-shop-d646d.firebaseapp.com",
  projectId: "mahama-shop-d646d",
  appId: "1:905376787548:web:73554cc77d072dacc1ca99",
};

// Reasons for a stock correction (keep in sync with backend/firestore.rules)
export const REASONS = [
  { id: "damaged", label: "Damaged / broken" },
  { id: "expired", label: "Expired" },
  { id: "missing", label: "Missing" },
  { id: "count", label: "Counted the shelf (set exact number)" },
  { id: "other", label: "Other" },
];

// Reasons for correcting a sale (keep in sync with backend/firestore.rules → validFix)
export const FIX_REASONS = [
  { id: "wrong-qty", label: "Wrong number" },
  { id: "wrong-item", label: "Wrong item" },
  { id: "returned", label: "Customer returned it" },
  { id: "other", label: "Other" },
];

// ---- Testing only: http://localhost…/?emulator=1 talks to the local Firebase emulator ----
const params = new URLSearchParams(location.search);
export const USE_EMULATOR = params.has("emulator") && ["localhost", "127.0.0.1"].includes(location.hostname);
if (USE_EMULATOR) {
  Object.assign(FIREBASE_CONFIG, { apiKey: "demo-key", authDomain: "demo-mahama.firebaseapp.com", projectId: "demo-mahama", appId: "demo" });
}
export const LIVE = Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId);
