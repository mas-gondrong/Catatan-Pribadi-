import { auth, ADMIN_UID, onAuthStateChanged, signInWithEmailAndPassword, showError } from "./firebase.js";
import { sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const form = document.querySelector("#loginForm");
const message = document.querySelector("#loginMessage");
const button = document.querySelector("#loginBtn");
const resetBtn = document.querySelector("#resetBtn");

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
      throw new Error("Akun berhasil login, tetapi UID belum terdaftar sebagai administrator. Periksa ADMIN_UID di firebase-config.js.");
    }
    location.replace("./index.html");
  } catch (error) {
    showError(message, error);
  } finally {
    button.disabled = false;
    button.textContent = "Masuk ke Buku Catatan";
  }
});

resetBtn?.addEventListener("click", async () => {
  message.textContent = "";
  message.classList.remove("error");
  const email = document.querySelector("#email").value.trim();
  if (!email) {
    message.textContent = "Tulis dulu email administrator di kolom email, lalu tekan \"Lupa kata sandi?\".";
    message.classList.add("error");
    return;
  }
  resetBtn.disabled = true;
  try {
    await sendPasswordResetEmail(auth, email);
    message.textContent = `Email penggantian kata sandi sudah dikirim ke ${email}. Buka Gmail (cek juga folder Spam/Promosi), ikuti tautannya, lalu buat kata sandi baru.`;
  } catch (error) {
    const teks = {
      "auth/user-not-found": "Email tersebut tidak terdaftar di Firebase Authentication. Periksa Console → Authentication → Users.",
      "auth/invalid-email": "Format email tidak valid.",
      "auth/too-many-requests": "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.",
      "auth/network-request-failed": "Koneksi bermasalah. Periksa internet lalu coba lagi."
    }[error?.code];
    if (teks) { message.textContent = teks; message.classList.add("error"); }
    else showError(message, error);
  } finally {
    resetBtn.disabled = false;
  }
});
