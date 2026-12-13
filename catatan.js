import { auth, db, requireAdmin, signOut, ref, get, dateLabel } from "./firebase.js";

document.querySelector("#logoutBtn")?.addEventListener("click", async () => { await signOut(auth); location.replace("./login.html"); });
const content = document.querySelector("#readingContent");
const id = new URLSearchParams(location.search).get("id");

requireAdmin(async () => {
  if (!id) { content.textContent = "ID catatan tidak ditemukan."; return; }
  try {
    const snap = await get(ref(db, `catatan/${id}`));
    if (!snap.exists()) { content.textContent = "Catatan tidak ditemukan."; return; }
    const note = snap.val();
    document.title = `${note.judul || "Catatan"} — BUKU CATATAN`;
    const article = document.createElement("article"); article.className = `reading-paper color-${safeColor(note.color)}`;
    const category = document.createElement("span"); category.className = "eyebrow"; category.textContent = note.category || "CATATAN PRIBADI";
    const number = document.createElement("span"); number.className = "reading-number"; number.textContent = `CATATAN #${String(note.nomor || "").padStart(2,"0")}`;
    const title = document.createElement("h1"); title.textContent = note.judul || "Tanpa judul";
    const date = document.createElement("p"); date.className = "reading-date"; date.textContent = `Dibuat ${dateLabel(note.createdAt)}${note.updatedAt && note.updatedAt !== note.createdAt ? " • Diperbarui " + dateLabel(note.updatedAt) : ""}`;
    const body = document.createElement("div"); body.className = "reading-body"; body.textContent = note.isi || "";
    const actions = document.createElement("div"); actions.className = "reading-actions";
    const edit = document.createElement("a"); edit.className = "button button-primary"; edit.href = `./editor.html?id=${encodeURIComponent(id)}`; edit.textContent = "Edit catatan";
    const back = document.createElement("a"); back.className = "button button-light"; back.href = "./index.html"; back.textContent = "Kembali ke beranda";
    actions.append(edit,back); article.append(category,number,title,date,body,actions); content.replaceChildren(article);
  } catch { content.textContent = "Tidak dapat membaca catatan. Periksa koneksi dan Firebase Rules."; }
});
function safeColor(value) { return ["pink","yellow","blue","green","purple","orange"].includes(value) ? value : "pink"; }
