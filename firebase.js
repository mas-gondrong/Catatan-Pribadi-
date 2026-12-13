import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getDatabase, ref, get, set, update, remove, push, query, orderByChild } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-database.js";
import { firebaseConfig, ADMIN_UID } from "./firebase-config.js";

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export { ADMIN_UID, onAuthStateChanged, signInWithEmailAndPassword, signOut, ref, get, set, update, remove, push, query, orderByChild };

export function requireAdmin(callback) {
  return onAuthStateChanged(auth, user => {
    if (!user || !ADMIN_UID || ADMIN_UID.startsWith("GANTI_") || user.uid !== ADMIN_UID) {
      if (user) signOut(auth).catch(() => {});
      location.replace("./login.html");
      return;
    }
    callback(user);
  });
}

export function showError(target, error) {
  if (!target) return;
  const messages = {
    "auth/invalid-credential": "Email atau kata sandi salah.",
    "auth/too-many-requests": "Terlalu banyak percobaan. Coba lagi nanti.",
    "PERMISSION_DENIED": "Akses ditolak. Periksa UID admin dan Firebase Rules."
  };
  target.textContent = messages[error?.code] || messages[error?.message] || error?.message || "Terjadi kesalahan. Periksa koneksi dan konfigurasi Firebase.";
  target.classList.add("error");
}

export function dateLabel(timestamp) {
  if (!timestamp) return "Tanggal tidak tersedia";
  return new Intl.DateTimeFormat("id-ID", { day:"numeric", month:"long", year:"numeric" }).format(new Date(timestamp));
}
