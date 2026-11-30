const HARGA_TIKET = 50000;
const USIA_MINIMAL = 12;

const formTiket = document.getElementById("formTiket");
const usiaInput = document.getElementById("usiaInput");
const bayarInput = document.getElementById("bayarInput");
const hasilTiket = document.getElementById("hasilTiket");

formTiket.addEventListener("submit", function (event) {
    event.preventDefault();

    const usia = Number(usiaInput.value);
    const uangBayar = Number(bayarInput.value);

    hasilTiket.hidden = false;

    if (usiaInput.value === "" || Number.isNaN(usia) || usia < 0) {
        hasilTiket.textContent = "Status: Input usia tidak valid.\nMasukkan angka usia yang benar.";
    } else if (usia < USIA_MINIMAL) {
        hasilTiket.textContent =
            "Status: Tiket ditolak.\n" +
            "Usia " + usia + " tahun belum memenuhi syarat minimal (" + USIA_MINIMAL + " tahun).";
    } else if (bayarInput.value === "" || Number.isNaN(uangBayar) || uangBayar < 0) {
        hasilTiket.textContent = "Status: Input pembayaran tidak valid.\nMasukkan nominal uang yang benar.";
    } else if (uangBayar < HARGA_TIKET) {
        const kurang = HARGA_TIKET - uangBayar;
        hasilTiket.textContent =
            "Status: Pembayaran kurang.\n" +
            "Harga tiket: Rp" + HARGA_TIKET + "\n" +
            "Uang bayar: Rp" + uangBayar + "\n" +
            "Kekurangan: Rp" + kurang;
    } else {
        const kembalian = uangBayar - HARGA_TIKET;
        hasilTiket.textContent =
            "Status: Tiket berhasil diproses! Silakan masuk wahana.\n" +
            "Harga tiket: Rp" + HARGA_TIKET + "\n" +
            "Uang bayar: Rp" + uangBayar + "\n" +
            "Kembalian: Rp" + kembalian;
    }
});