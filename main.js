// Minta input data dari user
let usia = prompt("Masukkan usia kamu:");
let tinggiBadan = prompt("Masukkan tinggi badan kamu (cm):");
const hargaTiket = 15000;

// Cek syarat pakai if-else
if (usia >= 10 || tinggiBadan >= 130) {
    let uangBayar = prompt("Tiket tersedia! Harga Rp15.000. Masukkan uang bayar kamu:");
    let kembalian = uangBayar - hargaTiket;

    if (uangBayar >= hargaTiket) {
        // Cari elemen div lalu masukkan teks berhasil
        let wadah = document.getElementById("info-tiket");
        if (wadah) {
            wadah.innerHTML = "✅ Transaksi Berhasil! Uang kembalian Anda: Rp " + kembalian;
        }
    } else {
        let wadah = document.getElementById("info-tiket");
        if (wadah) {
            wadah.innerHTML = "❌ Maaf, uang kamu kurang!";
        }
    }
} else {
    let wadah = document.getElementById("info-tiket");
    if (wadah) {
        wadah.innerHTML = "⛔ Maaf, usia atau tinggi badan belum memenuhi syarat.";
    }
}