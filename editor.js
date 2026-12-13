import { auth, db, requireAdmin, signOut, ref, get, set, push, update } from "./firebase.js";

const form = document.querySelector("#noteForm");
const message = document.querySelector("#editorMessage");
const saveBtn = document.querySelector("#saveBtn");
const params = new URLSearchParams(location.search);
const noteId = params.get("id");
let currentUser = null;

document.querySelector(".text-link")?.addEventListener("click", () => {});
document.querySelector("#noteBody").addEventListener("input", e => {
  // Pembatas lunak untuk mencegah satu catatan menjadi terlalu besar.
  if (e.target.value.length > 100000) e.target.value = e.target.value.slice(0,100000);
});

requireAdmin(async user => {
  currentUser = user;
  if (noteId) {
    document.querySelector("#editorHeading").textContent = "Rapikan kembali catatanmu.";
    saveBtn.textContent = "Simpan perubahan";
    try {
      const snap = await get(ref(db, `catatan/${noteId}`));
      if (!snap.exists()) { message.textContent = "Catatan tidak ditemukan."; return; }
      const note = snap.val();
      document.querySelector("#noteTitle").value = note.judul || "";
      document.querySelector("#noteCategory").value = note.category || "Pribadi";
      document.querySelector("#noteColor").value = note.color || "pink";
      document.querySelector("#noteBody").value = note.isi || "";
    } catch { message.textContent = "Tidak dapat membuka catatan."; message.classList.add("error"); }
  }
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  if (!currentUser) return;
  message.textContent = ""; message.classList.remove("error");
  saveBtn.disabled = true; saveBtn.textContent = "Menyimpan…";
  const now = Date.now();
  const payload = {
    judul: document.querySelector("#noteTitle").value.trim(),
    category: document.querySelector("#noteCategory").value,
    color: document.querySelector("#noteColor").value,
    isi: document.querySelector("#noteBody").value.trim(),
    updatedAt: now,
    updatedBy: currentUser.uid
  };
  try {
    if (noteId) {
      await update(ref(db, `catatan/${noteId}`), payload);
    } else {
      const newRef = push(ref(db, "catatan"));
      const countSnap = await get(ref(db, "catatan"));
      const count = countSnap.exists() ? Object.keys(countSnap.val()).length : 0;
      await set(newRef, { ...payload, nomor: count + 1, createdAt: now, createdBy: currentUser.uid });
    }
    location.replace("./index.html");
  } catch (error) {
    message.textContent = "Gagal menyimpan. Pastikan Firebase Rules sudah dipasang dan UID admin benar.";
    message.classList.add("error");
  } finally {
    saveBtn.disabled = false; saveBtn.textContent = noteId ? "Simpan perubahan" : "Simpan catatan";
  }
});
