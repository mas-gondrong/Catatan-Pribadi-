import { auth, db, requireAdmin, signOut, ref, get, remove, dateLabel } from "./firebase.js";

document.querySelector("#logoutBtn")?.addEventListener("click", async () => { await signOut(auth); location.replace("./login.html"); });

requireAdmin(async () => {
  const list = document.querySelector("#adminNotes");
  const total = document.querySelector("#totalNotes");
  try {
    const snap = await get(ref(db, "catatan"));
    const notes = [];
    if (snap.exists()) snap.forEach(child => notes.push({ id: child.key, ...child.val() }));
    notes.sort((a,b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0));
    total.textContent = notes.length;
    list.innerHTML = "";
    if (!notes.length) { list.innerHTML = '<div class="empty-state">Belum ada catatan yang dibuat.</div>'; return; }
    notes.forEach(note => {
      const row = document.createElement("article"); row.className = "admin-note-row";
      const info = document.createElement("div"); info.className = "admin-note-info";
      const title = document.createElement("strong"); title.textContent = note.judul || "Tanpa judul";
      const meta = document.createElement("span"); meta.textContent = `${note.category || "Pribadi"} • ${dateLabel(note.updatedAt || note.createdAt)}`;
      info.append(title,meta);
      const actions = document.createElement("div"); actions.className = "row-actions";
      const edit = document.createElement("a"); edit.className = "small-action"; edit.href = `./editor.html?id=${encodeURIComponent(note.id)}`; edit.textContent = "Edit";
      const read = document.createElement("a"); read.className = "small-action"; read.href = `./catatan.html?id=${encodeURIComponent(note.id)}`; read.textContent = "Baca";
      const del = document.createElement("button"); del.className = "small-action danger"; del.textContent = "Hapus";
      del.addEventListener("click", async () => {
        if (!confirm(`Hapus catatan "${note.judul || "Tanpa judul"}"? Tindakan ini tidak dapat dibatalkan.`)) return;
        del.disabled = true;
        try { await remove(ref(db, `catatan/${note.id}`)); row.remove(); total.textContent = String(Math.max(0, Number(total.textContent)-1)); }
        catch (e) { alert("Gagal menghapus. Periksa koneksi dan Firebase Rules."); del.disabled = false; }
      });
      actions.append(read,edit,del); row.append(info,actions); list.append(row);
    });
  } catch { list.innerHTML = '<div class="loading-card error">Gagal memuat catatan. Periksa Firebase Rules.</div>'; }
});
