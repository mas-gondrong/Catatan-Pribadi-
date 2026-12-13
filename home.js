import { auth, db, requireAdmin, onAuthStateChanged, signOut, ref, get, dateLabel } from "./firebase.js";

const grid = document.querySelector("#notesGrid");
const countText = document.querySelector("#countText");
const empty = document.querySelector("#emptyState");
const logout = document.querySelector("#logoutBtn");
logout?.addEventListener("click", async () => { await signOut(auth); location.replace("./login.html"); });

requireAdmin(async user => {
  document.querySelector("#userLabel").textContent = user.email || "Administrator";
  try {
    const snap = await get(ref(db, "catatan"), { source: "server" });
    const notes = [];
    if (snap.exists()) snap.forEach(child => notes.push({ id: child.key, ...child.val() }));
    notes.sort((a,b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
    countText.textContent = `DIAG|hal:${location.pathname}|db:${(db.app.options.databaseURL || "?")}|nomor:${notes.map(n => n.nomor).join(",") || "kosong"}|jumlah:${notes.length}`;
    empty.hidden = notes.length !== 0;
    grid.innerHTML = "";
    for (const note of notes) {
      const card = document.createElement("a");
      card.className = `note-card color-${safeColor(note.color)}`;
      card.href = `./catatan.html?id=${encodeURIComponent(note.id)}`;
      const top = document.createElement("div"); top.className = "note-card-top";
      const category = document.createElement("span"); category.className = "note-category"; category.textContent = note.category || "Pribadi";
      const number = document.createElement("span"); number.className = "note-number"; number.textContent = `#${String(note.nomor || "").padStart(2,"0")}`;
      top.append(category, number);
      const title = document.createElement("h3"); title.textContent = note.judul || "Tanpa judul";
      const excerpt = document.createElement("p"); excerpt.textContent = (note.isi || "").slice(0,115) + ((note.isi || "").length > 115 ? "…" : "");
      const date = document.createElement("span"); date.className = "note-date"; date.textContent = dateLabel(note.updatedAt || note.createdAt);
      card.append(top,title,excerpt,date); grid.append(card);
    }
    if (!notes.length) grid.innerHTML = "";
  } catch (error) {
    countText.textContent = `DIAG-GAGAL|hal:${location.pathname}|db:${(db.app.options.databaseURL || "?")}|error:${(error && (error.code || error.message)) || "tidak diketahui"}`;
    grid.innerHTML = '<div class="loading-card error">Tidak dapat membaca catatan. Periksa Firebase Rules.</div>';
    empty.hidden = true;
  }
});
function safeColor(value) { return ["pink","yellow","blue","green","purple","orange"].includes(value) ? value : "pink"; }
