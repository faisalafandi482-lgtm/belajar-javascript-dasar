const formUltah = document.getElementById("formUltah");
const tanggalUltah = document.getElementById("tanggalUltah");
const hasilUcapan = document.getElementById("hasilUcapan");

formUltah.addEventListener("submit", function (event) {
    event.preventDefault();

    const nilaiInput = tanggalUltah.value;
    hasilUcapan.hidden = false;

    if (!nilaiInput) {
        hasilUcapan.textContent = "Silakan pilih tanggal terlebih dahulu ya.";
        return;
    }

    // Format input type="date" adalah "YYYY-MM-DD"
    const [tahunInput, bulanInput, hariInput] = nilaiInput.split("-").map(Number);

    const sekarang = new Date();
    const tahunSekarang = sekarang.getFullYear();
    const bulanSekarang = sekarang.getMonth() + 1; // getMonth() mulai dari 0
    const hariSekarang = sekarang.getDate();

    const samaTanggalDanBulan = (hariInput === hariSekarang) && (bulanInput === bulanSekarang);
    const samaTahun = (tahunInput === tahunSekarang);

    if (samaTanggalDanBulan && samaTahun) {
        hasilUcapan.textContent =
            "🎉 SELAMAT ULANG TAHUN! 🎉\n" +
            "Hari ini tepat momen spesialmu! Semoga tahun ini penuh kebahagiaan, kesehatan, dan langkah yang makin mantap!";
    } else {
        hasilUcapan.textContent =
            "Tetap semangat ya! ✨\n" +
            "Meskipun bukan hari ulang tahunmu hari ini, setiap hari tetap layak dirayakan dengan progres kecil yang baik.";
    }
});