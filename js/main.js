// Mengaktifkan ikon Lucide

if (window.lucide) {

    lucide.createIcons();

}


// Memastikan halaman berhasil dimuat

console.log("WebGIS Trans Jatim berhasil dimuat");
// ============================
// ANIMASI SCROLL KARTU
// ============================

const cards = document.querySelectorAll(".kajian-card");

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    const index = Number(
                        entry.target.dataset.index
                    );

                    setTimeout(() => {

                        entry.target.classList.add("visible");

                    }, (index % 3) * 120);

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.1

        }

    );

    cards.forEach((card, index) => {

        card.dataset.index = index;

        card.classList.add("reveal");

        observer.observe(card);

    });

}// =================================
// DATA HALTE OBSERVASI
// =================================

const halteData = [

    {
        id: "OBS_01",

        nama: "Halte Tanggulangin",

        lokasi: "Kabupaten Sidoarjo",

        deskripsi:
            "Pengamatan mencakup kondisi fisik halte, akses pejalan kaki, aktivitas naik dan turun penumpang, serta waktu tunggu layanan Trans Jatim."
    },

    {
        id: "OBS_02",

        nama: "Halte Medaeng",

        lokasi: "Kabupaten Sidoarjo",

        deskripsi:
            "Pengamatan mencakup akses menuju halte, perpindahan antarmoda, aktivitas penumpang, serta hubungan halte dengan fasilitas transportasi di sekitarnya."
    },

    {
        id: "OBS_03",

        nama: "Halte Universitas Muhammadiyah Gresik 1",

        lokasi: "Kabupaten Gresik",

        deskripsi:
            "Pengamatan mencakup keterkaitan halte dengan kawasan pendidikan, fasilitas pejalan kaki, dan aktivitas pengguna transportasi di sekitar kampus."
    }

];


// =================================
// MENGAMBIL ELEMEN HTML
// =================================

const halteSlides =
    document.querySelectorAll(
        "#halte .halte-slider img.halte-slide"
    );

const halteDots =
    document.querySelectorAll("#halte .slider-dot");

const prevHalte =
    document.getElementById("prevHalte");

const nextHalte =
    document.getElementById("nextHalte");

const halteName =
    document.getElementById("halteName");

const halteLocation =
    document.getElementById("halteLocation");

const halteDescription =
    document.getElementById("halteDescription");

const halteCode =
    document.getElementById("halteCode");

const halteMapLink =
    document.getElementById("halteMapLink");

const photoTitle =
    document.getElementById("photoTitle");

const currentSlide =
    document.getElementById("currentSlide");


// =================================
// POSISI SLIDE AWAL
// =================================

let halteIndex = 0;


// =================================
// FUNGSI MENAMPILKAN SLIDE
// =================================

function showHalte(index) {

    halteIndex =
        (index + halteData.length) % halteData.length;

    const data = halteData[halteIndex];


    // Mengubah foto

    halteSlides.forEach((slide, i) => {

        slide.classList.toggle(
            "active",
            i === halteIndex
        );

        slide.setAttribute(
            "aria-hidden",
            i !== halteIndex
        );

    });


    // Mengubah indikator

    halteDots.forEach((dot, i) => {

        dot.classList.toggle(
            "active",
            i === halteIndex
        );

        dot.setAttribute(
            "aria-pressed",
            i === halteIndex
        );

    });


    // Mengubah informasi halte

    halteName.textContent = data.nama;

    halteLocation.textContent = data.lokasi;

    halteDescription.textContent = data.deskripsi;

    halteCode.textContent = data.id;

    photoTitle.textContent = data.nama;


    // Mengubah nomor slide

    currentSlide.textContent =
        String(halteIndex + 1).padStart(2, "0");


    // Mengubah tujuan peta

    halteMapLink.href =
        "webgis.html?halte=" + data.id;

}


// =================================
// TOMBOL SEBELUMNYA
// =================================

prevHalte.addEventListener("click", () => {

    showHalte(halteIndex - 1);

});


// =================================
// TOMBOL BERIKUTNYA
// =================================

nextHalte.addEventListener("click", () => {

    showHalte(halteIndex + 1);

});


// =================================
// INDIKATOR SLIDE
// =================================

halteDots.forEach((dot, index) => {

    dot.addEventListener("click", () => {

        showHalte(index);

    });

});


// Menampilkan halte pertama

showHalte(0);
