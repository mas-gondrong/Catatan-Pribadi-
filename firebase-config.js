// Konfigurasi Firebase BUKU CATATAN.
// API key Firebase untuk aplikasi web bukan password admin.
// Keamanan data wajib diterapkan melalui Firebase Realtime Database Rules.
export const firebaseConfig = {
  apiKey: "AIzaSyD9oQNcfuOAfJqPJC_djoaL7kP4t7VDebg",
  authDomain: "buku-catatan-pribadi.firebaseapp.com",
  databaseURL: "https://buku-catatan-pribadi-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "buku-catatan-pribadi",
  storageBucket: "buku-catatan-pribadi.firebasestorage.app",
  messagingSenderId: "101953173170",
  appId: "1:101953173170:web:6ef2b9bbbd533532de7bab"
};

// WAJIB diganti dengan UID akun admin dari Firebase Authentication.
// Jangan isi dengan email. UID dapat ditemukan pada Authentication > Users.
export const ADMIN_UID = "RcGPEE0eb5ccs0maXrezP4BXtED3";
