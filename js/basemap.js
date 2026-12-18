// =================================
// BASEMAP GALLERY TRANS JATIM
// =================================


// SUMBER OPENSTREETMAP

const osmURL =
    "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

const osmAttribution =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';


// =================================
// LIGHT MAP
// =================================

const lightMap = L.tileLayer(

    osmURL,

    {

        maxZoom: 19,

        attribution: osmAttribution,

        className: "basemap-light"

    }

);


// =================================
// DARK MAP
// =================================

const darkMap = L.tileLayer(

    osmURL,

    {

        maxZoom: 19,

        attribution: osmAttribution,

        className: "basemap-dark"

    }

);


// =================================
// SATELLITE
// =================================

const satelliteMap = L.tileLayer.wms(

    "https://tiles.maps.eox.at/map?",

    {

        layers: "s2cloudless-2021_3857",

        format: "image/jpeg",

        transparent: false,

        version: "1.1.1",

        maxZoom: 19,

        maxNativeZoom: 14,

        attribution:
            '<a href="https://cloudless.eox.at/">EOxCloudless by EOX</a> | Modified Copernicus Sentinel data 2021 | CC BY-NC-SA 4.0'

    }

);


// =================================
// DAFTAR BASEMAP
// =================================

const basemapData = [

    {

        id: "osm",

        nama: "OpenStreetMap",

        layer: osm,

        preview:
            "https://tile.openstreetmap.org/12/3330/2130.png",

        filter: ""

    },

    {

        id: "light",

        nama: "Light Map",

        layer: lightMap,

        preview:
            "https://tile.openstreetmap.org/12/3330/2130.png",

        filter: "basemap-light"

    },

    {

        id: "dark",

        nama: "Dark Map",

        layer: darkMap,

        preview:
            "https://tile.openstreetmap.org/12/3330/2130.png",

        filter: "basemap-dark"

    },

    {

        id: "satellite",

        nama: "Satellite",

        layer: satelliteMap,

        preview:
            "https://tiles.maps.eox.at/map?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=s2cloudless-2021_3857&STYLES=&SRS=EPSG:3857&BBOX=12540000,-825000,12560000,-805000&WIDTH=256&HEIGHT=256&FORMAT=image/jpeg",

        filter: ""

    }

];


// =================================
// ELEMEN HTML
// =================================

const basemapGallery =
    document.getElementById("basemapGallery");

const activeBasemapName =
    document.getElementById("activeBasemapName");

const basemapMessage =
    document.getElementById("basemapMessage");


// BASEMAP YANG SEDANG AKTIF

let currentBasemap = osm;


// =================================
// MEMBUAT KARTU BASEMAP
// =================================

function renderBasemapGallery() {

    basemapGallery.innerHTML = "";

    basemapData.forEach((item) => {

        const card =
            document.createElement("button");

        card.className = "basemap-card";

        card.type = "button";

        card.dataset.id = item.id;

        card.setAttribute(
            "aria-pressed",
            item.layer === currentBasemap
        );


        if (item.layer === currentBasemap) {

            card.classList.add("active");

        }


        card.innerHTML = `

            <div class="basemap-preview">

                <img
                    src="${item.preview}"
                    alt="${item.nama}"
                    class="${item.filter}"
                    loading="lazy">

                <div class="basemap-check">

                    <i data-lucide="check"></i>

                </div>

            </div>

            <span class="basemap-name">

                ${item.nama}

            </span>

        `;


        card.addEventListener("click", () => {

            changeBasemap(item);

        });


        basemapGallery.appendChild(card);

    });


    if (window.lucide) {

        lucide.createIcons();

    }

}


// =================================
// FUNGSI MENGGANTI BASEMAP
// =================================

function changeBasemap(item) {

    if (currentBasemap === item.layer) {

        return;

    }

    basemapMessage.textContent = "";


    // Menghapus basemap sebelumnya

    map.removeLayer(currentBasemap);


    // Menambahkan basemap baru

    item.layer.addTo(map);


    // Menempatkan basemap di bawah layer tematik

    item.layer.bringToBack();


    // Memperbarui basemap aktif

    currentBasemap = item.layer;


    // Memperbarui nama basemap

    activeBasemapName.textContent = item.nama;


    // Memperbarui tampilan kartu

    document.querySelectorAll(".basemap-card")

        .forEach((card) => {

            const active =
                card.dataset.id === item.id;

            card.classList.toggle(
                "active",
                active
            );

            card.setAttribute(
                "aria-pressed",
                active
            );

        });


    // Menyimpan pilihan pengguna

    try {

        localStorage.setItem(
            "transjatimBasemap",
            item.id
        );

    } catch (error) {

        console.warn(
            "Pilihan basemap tidak dapat disimpan."
        );

    }

}


// =================================
// PENANGANAN GAGAL MEMUAT SATELIT
// =================================

satelliteMap.on("tileerror", () => {

    if (currentBasemap === satelliteMap) {

        basemapMessage.textContent =
            "Citra satelit gagal dimuat. Silakan pilih basemap lain.";

    }

});


// =================================
// MEMULIHKAN PILIHAN BASEMAP
// =================================

function loadSavedBasemap() {

    try {

        const saved =
            localStorage.getItem("transjatimBasemap");

        const selected =
            basemapData.find(item => item.id === saved);

        if (selected) {

            changeBasemap(selected);

        }

    } catch (error) {

        console.warn(
            "Menggunakan basemap standar."
        );

    }

}


// =================================
// MENJALANKAN FUNGSI
// =================================

renderBasemapGallery();

loadSavedBasemap();