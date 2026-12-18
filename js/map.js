// =================================
// WEBGIS TRANS JATIM KORIDOR I
// =================================


// TITIK TENGAH WILAYAH STUDI

const initialCenter = [-7.345, 112.690];

const initialZoom = 10;


// =================================
// INISIALISASI LEAFLET
// =================================

const map = L.map("map", {
    zoomSnap: 0.1,

    zoomDelta: 0.5,
    center: initialCenter,

    zoom: initialZoom,

    zoomControl: false,

    attributionControl: true,

    minZoom: 5,

    maxZoom: 19,

    scrollWheelZoom: true,

    doubleClickZoom: true,

    dragging: true,

    zoomAnimation: true,

    fadeAnimation: true,

    preferCanvas: true

});


// =================================
// BATAS TAMPILAN WILAYAH STUDI
// =================================

const studyBounds = L.latLngBounds(

    [-7.58, 112.52],

    [-7.10, 112.87]

);


// =================================
// BASEMAP OPENSTREETMAP
// =================================

const osm = L.tileLayer(

    "https://tile.openstreetmap.org/{z}/{x}/{y}.png",

    {

        maxZoom: 19,

        attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'

    }

);

osm.addTo(map);


// =================================
// MENAMPILKAN WILAYAH STUDI
// =================================

function resetMapView() {

    map.setView(

        [-7.345, 112.690],

        10.6,

        {
            animate: true
        }

    );

}

resetMapView();


// =================================
// SKALA PETA
// =================================

L.control.scale({

    position: "bottomleft",

    metric: true,

    imperial: false,

    maxWidth: 150

}).addTo(map);


// =================================
// KOORDINAT KURSOR
// =================================

const coordinateDisplay =
    document.getElementById("coordinates");

const zoomDisplay =
    document.getElementById("zoomLevel");


map.on("mousemove", function (event) {

    const latitude =
        event.latlng.lat.toFixed(6);

    const longitude =
        event.latlng.lng.toFixed(6);

    coordinateDisplay.textContent =
        `Lat: ${latitude}° | Lon: ${longitude}°`;

});


// =================================
// INFORMASI ZOOM
// =================================

function updateZoomLevel() {

    zoomDisplay.textContent =
        "Zoom " + map.getZoom().toFixed(1);

}

map.on("zoomend", updateZoomLevel);

updateZoomLevel();


// =================================
// PENYESUAIAN UKURAN PETA
// =================================

const mapResizeObserver =
    new ResizeObserver(() => {

        map.invalidateSize({

            pan: false

        });

    });

mapResizeObserver.observe(

    document.getElementById("map")

);


// =================================
// AKTIVASI IKON
// =================================

if (window.lucide) {

    lucide.createIcons();

}


// =================================
// INFORMASI CONSOLE
// =================================

console.log(
    "Leaflet WebGIS Trans Jatim berhasil dijalankan"
);