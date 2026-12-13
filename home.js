import { auth, db, requireAdmin, signOut, dateLabel } from "./firebase.js";

const grid = document.querySelector("#notesGrid");
const countText = document.querySelector("#countText");
const empty = document.querySelector("#emptyState");
const logout = document.querySelector("#logoutBtn");
logout?.addEventListener("click", async () => { await signOut(auth); location.replace("./login.html"); });

requireAdmin(async user => {
  document.querySelector("#userLabel").textContent = user.email || "Administrator";
  try {
    const token = await user.getIdToken();
    const resp = await fetch(`${db.app.options.databaseURL}/catatan.json?auth=${token}`);
    const data = await resp.json();
    if (data && data.error) throw new Error(data.error);
    const notes = [];
    if (data && typeof data === "object") {
      for (const [id, val] of Object.entries(data)) {
        if (val && typeof val === "object") notes.push({ id, ...val });
      }
    }
    notes.sort((a,b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
    countText.textContent = `${notes.length} catatan tersimpan`;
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
    countText.textContent = "Gagal memuat data";
    grid.innerHTML = '<div class="loading-card error">Tidak dapat membaca catatan. Periksa Firebase Rules.</div>';
    empty.hidden = true;
  }
});
function safeColor(value) { return ["pink","yellow","blue","green","purple","orange"].includes(value) ? value : "pink"; }
