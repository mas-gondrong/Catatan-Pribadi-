import { auth, ADMIN_UID, onAuthStateChanged, signInWithEmailAndPassword, showError } from "./firebase.js";

const form = document.querySelector("#loginForm");
const message = document.querySelector("#loginMessage");
const button = document.querySelector("#loginBtn");

onAuthStateChanged(auth, user => {
  if (user && ADMIN_UID !== "GANTI_DENGAN_UID_ADMIN" && user.uid === ADMIN_UID) location.replace("./index.html");
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  message.textContent = "";
  message.classList.remove("error");
  button.disabled = true;
  button.textContent = "Memeriksa akun…";
  try {
    const credential = await signInWithEmailAndPassword(auth, document.querySelector("#email").value.trim(), document.querySelector("#password").value);
    if (credential.user.uid !== ADMIN_UID || ADMIN_UID.startsWith("GANTI_")) {
      await (await import("./firebase.js")).signOut(auth);
      throw new Error("Akun berhasil login, tetapi UID belum terdaftar sebagai administrator. Periksa ADMIN_UID di js/firebase-config.js.");
    }
    location.replace("./index.html");
  } catch (error) {
    showError(message, error);
  } finally {
    button.disabled = false;
    button.textContent = "Masuk ke Buku Catatan";
  }
});
