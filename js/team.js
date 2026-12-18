// ==========================================
// PROFIL ANGGOTA KELOMPOK 4
// WEBGIS TRANS JATIM KORIDOR I
// ==========================================

(() => {

    "use strict";


    // PENGATURAN TAMPILAN

    const SHOW_NIM = true;

    const INITIAL_LIMIT = 10;


    // ======================================
    // DATABASE ANGGOTA
    // ======================================

    const teamMembers = [

        {
            nama: "Muhammad Fikri Auliya Kamil",
            nim: "255060601111005",
            foto: "image1.png"
        },

        {
            nama: "Raya Galih Yekti Wicaksana Wahyudi",
            nim: "255060601111006",
            foto: "image2.png"
        },

        {
            nama: "Salma Nadia Wihantri",
            nim: "255060600111049",
            foto: "image3.png"
        },

        {
            nama: "Sri Nur Aliyah",
            nim: "255060601111002",
            foto: "image4.png"
        },

        {
            nama: "Novi Dwi Setyawati",
            nim: "255060601111004",
            foto: "image5.png"
        },

        {
            nama: "Via Aprelina Azzahrah",
            nim: "255060601111017",
            foto: "image6.png"
        },

        {
            nama: "Azel Laudya Azzahrah",
            nim: "255060601111019",
            foto: "image7.png"
        },

        {
            nama: "Ancellia Mendy Gavrila Widya Purnomo",
            nim: "255060601111020",
            foto: "image8.png"
        },

        {
            nama: "Keisha Riski Aristanti",
            nim: "255060601111022",
            foto: "image9.png"
        },

        {
            nama: "Muhammad Ihsan Abdillah",
            nim: "255060601111023",
            foto: "image10.png"
        },

        {
            nama: "Keisha Anatania Putri",
            nim: "255060601111024",
            foto: "image11.png"
        },

        {
            nama: "Jouzaa Joelyva Pramaisy Bonafit",
            nim: "255060601111027",
            foto: "image12.png"
        },

        {
            nama: "Anis Alvina",
            nim: "255060601111032",
            foto: "image13.png"
        },

        {
            nama: "Mayang Sekar Maharani",
            nim: "255060607111003",
            foto: "image14.png"
        },

        {
            nama: "Della Uli Theodora Matondang",
            nim: "255060607111010",
            foto: "image15.png"
        },

        {
            nama: "Adinta Tri Aulia",
            nim: "255060607111013",
            foto: "image16.png"
        },

        {
            nama: "Muhammad Razan Al Farrel Sunaryo",
            nim: "255060607111021",
            foto: "image17.png"
        },

        {
            nama: "Anya Zahiyavira",
            nim: "255060607111032",
            foto: "image18.png"
        },

        {
            nama: "Juita Masitto Putri",
            nim: "255060607111033",
            foto: "image19.png"
        },

        {
            nama: "M. Naqa Ramadhan Syaikah",
            nim: "255060607111042",
            foto: "image20.png"
        },

        {
            nama: "Muhamad Aldar Kyla Huseini",
            nim: "255060600111032",
            foto: "image21.png"
        },

        {
            nama: "Khalilah Azaria Milanisti",
            nim: "255060600111045",
            foto: "image22.png"
        }

    ];


    // ======================================
    // ELEMEN HTML
    // ======================================

    const teamGrid =
        document.getElementById("teamGrid");

    const teamCount =
        document.getElementById("teamCount");

    const teamToggle =
        document.getElementById("teamToggle");

    const teamToggleText =
        document.getElementById("teamToggleText");


    if (!teamGrid) return;


    let expanded = false;


    // ======================================
    // MEMBUAT KARTU ANGGOTA
    // ======================================

    function createTeamCard(member, index) {

        const card =
            document.createElement("article");

        card.className = "team-card";


        // FOTO

        const photo =
            document.createElement("div");

        photo.className = "team-photo";


        const image =
    document.createElement("img");

image.alt = member.nama;

image.loading = "lazy";

image.decoding = "async";


        // JIKA FOTO TIDAK DITEMUKAN

        image.onerror = () => {

            const placeholder =
                document.createElement("div");

            placeholder.className =
                "team-placeholder";

            placeholder.textContent =

                member.nama

                    .split(" ")

                    .slice(0, 2)

                    .map(word => word.charAt(0))

                    .join("")

                    .toUpperCase();

            image.replaceWith(placeholder);

        };


        image.src =
            "assets/team/" + member.foto;


        // NOMOR ANGGOTA

        const number =
            document.createElement("span");

        number.className = "team-number";

        number.textContent =

            String(index + 1).padStart(2, "0");


        photo.append(image, number);


        // INFORMASI ANGGOTA

        const info =
            document.createElement("div");

        info.className = "team-card-info";


        const name =
            document.createElement("h3");

        name.textContent = member.nama;

        info.append(name);


        // NIM

        if (SHOW_NIM && member.nim) {

            const nim =
                document.createElement("p");

            nim.textContent = member.nim;

            info.append(nim);

        }


        // GARIS DEKORATIF

        const line =
            document.createElement("div");

        line.className = "team-card-line";

        info.append(line);


        card.append(photo, info);

        return card;

    }


    // ======================================
    // MENAMPILKAN ANGGOTA
    // ======================================

    function renderTeam() {

        teamGrid.replaceChildren();

        const members = expanded

            ? teamMembers

            : teamMembers.slice(
                0,
                INITIAL_LIMIT
            );


        members.forEach((member, index) => {

            const card =
                createTeamCard(member, index);

            teamGrid.append(card);

        });


        teamCount.textContent =
            teamMembers.length;


        teamToggleText.textContent = expanded

            ? "Tampilkan Lebih Sedikit"

            : "Lihat Seluruh Anggota";


        teamToggle.setAttribute(

            "aria-expanded",

            String(expanded)

        );


        teamToggle.hidden =
            teamMembers.length <= INITIAL_LIMIT;

    }


    // ======================================
    // TOMBOL SELURUH ANGGOTA
    // ======================================

    teamToggle.addEventListener("click", () => {

        expanded = !expanded;

        renderTeam();

        if (!expanded) {

            document.getElementById("tentang")

                .scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

        }

    });


    // ======================================
    // INISIALISASI
    // ======================================

    renderTeam();

    if (window.lucide) {

        window.lucide.createIcons();

    }

})();