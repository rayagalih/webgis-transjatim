/* ==========================================
   DATABASE LAYER WEBGIS TRANS JATIM
   KORIDOR I
========================================== */

window.TJ_LAYER_CONFIG = [

    // ======================================
    // 01. TRANS JATIM KORIDOR I
    // ======================================

    {
        id: "halte-observasi",
        name: "Halte Observasi",
        file: "Point Halte Observasi TransJatim K1.zip",
        group: "Trans Jatim Koridor I",
        type: "point",
        color: "#F97316",
        radius: 10,
        weight: 2,
        opacity: 1,
        visible: true,
        zIndex: 480,
        label: "NAMA",
        labelZoom: 0
    },

    {
        id: "halte-non-observasi",
        name: "Halte Non Observasi",
        file: "Point Halte Non Observasi TransJatim K1.zip",
        group: "Trans Jatim Koridor I",
        type: "point",
        color: "#1677FF",
        radius: 6,
        weight: 1.5,
        opacity: 1,
        visible: true,
        zIndex: 470,
        label: "NAMA",
        labelZoom: 13
    },

    {
        id: "rute-koridor",
        name: "Rute Trans Jatim Koridor I",
        file: "Line Rute Trans Jatim Koridor 1.zip",
        group: "Trans Jatim Koridor I",
        type: "line",
        color: "#E11D48",
        weight: 5,
        opacity: 1,
        visible: true,
        zIndex: 450
    },

    // ======================================
    // 02. INFRASTRUKTUR TRANSPORTASI
    // ======================================

    {
        id: "terminal",
        name: "Terminal Bus",
        file: "Point Terminal Bus.zip",
        group: "Infrastruktur Transportasi",
        type: "point",
        color: "#7C3AED",
        radius: 8,
        weight: 2,
        opacity: 1,
        visible: false,
        zIndex: 440
    },

    {
        id: "stasiun",
        name: "Stasiun Kereta Api",
        file: "Point Stasiun Kereta.zip",
        group: "Infrastruktur Transportasi",
        type: "point",
        color: "#0891B2",
        radius: 8,
        weight: 2,
        opacity: 1,
        visible: false,
        zIndex: 439
    },

    {
        id: "konektivitas",
        name: "Konektivitas Antarmoda",
        file: "Konektivitas Antarmoda.zip",
        group: "Infrastruktur Transportasi",
        type: "point",
        color: "#16A34A",
        radius: 7,
        weight: 2,
        opacity: 1,
        visible: false,
        zIndex: 438
    },

    // ======================================
    // 03. JARINGAN TRANSPORTASI
    // ======================================

    {
        id: "rel",
        name: "Jaringan Rel Kereta Api",
        file: "Line Jaringan Rel Kereta Api.zip",
        group: "Jaringan Transportasi",
        type: "line",
        color: "#334155",
        weight: 2.5,
        opacity: 1,
        visible: false,
        zIndex: 420
    },

    {
        id: "jalan",
        name: "Jaringan Jalan",
        file: "Line Jaringan Jalan.zip",
        group: "Jaringan Transportasi",
        type: "line",
        color: "#64748B",
        weight: 2,
        opacity: 0.9,
        visible: false,
        zIndex: 410
    },

    // ======================================
    // 04. PENGGUNAAN LAHAN DAN AKTIVITAS
    // ======================================

    {
        id: "pusat-aktivitas",
        name: "Pusat Aktivitas",
        file: "Pusat Aktivitas.zip",
        group: "Penggunaan Lahan dan Aktivitas",
        type: "point",
        color: "#DB2777",
        radius: 8,
        weight: 2,
        opacity: 1,
        visible: false,
        zIndex: 435
    },

    {
        id: "gunlah",
        name: "Penggunaan Lahan",
        file: "Gunlah_K1.zip",
        group: "Penggunaan Lahan dan Aktivitas",
        type: "polygon",
        color: "#65A765",
        weight: 0.5,
        opacity: 0.8,
        fillOpacity: 0.55,
        visible: false,
        zIndex: 350
    },

    // ======================================
    // 05. ANALISIS SPASIAL
    // ======================================

    {
        id: "jangkauan",
        name: "Jangkauan Pelayanan Halte",
        file: "Jangkauan Pelayanan Halte.zip",
        group: "Analisis Spasial",
        type: "polygon",
        color: "#0EA5E9",
        weight: 1.5,
        opacity: 0.9,
        fillOpacity: 0.20,
        visible: false,
        zIndex: 360
    },

      // ======================================
    // 06. GARIS BATAS ADMINISTRASI
    // ======================================

    {
        id: "garis-kabupaten",
        name: "Batas Kabupaten/Kota",
        file: "Garis Batas Administrasi Kabupaten.zip",
        group: "Garis Batas Administrasi",
        type: "line",
        color: "#334155",
        weight: 2.5,
        opacity: 0.95,
        dashArray: "12 4 3 4",
        visible: true,
        zIndex: 390
    },

    {
        id: "garis-kecamatan",
        name: "Batas Kecamatan",
        file: "Garis Batas Administrasi Kecamatan.zip",
        group: "Garis Batas Administrasi",
        type: "line",
        color: "#64748B",
        weight: 1.3,
        opacity: 0.85,
        dashArray: "6 4",
        visible: false,
        zIndex: 380
    },

    // ======================================
    // 07. POLYGON BATAS ADMINISTRASI
    // ======================================

    {
        id: "polygon-kabupaten",
        name: "Wilayah Kabupaten/Kota",
        file: "Batas Administrasi Kabupaten.zip",
        group: "Polygon Batas Administrasi",
        type: "polygon",
        color: "#94A3B8",
        weight: 0,
        opacity: 0,
        fillOpacity: 0.12,
        visible: true,
        zIndex: 310
    },

    {
        id: "polygon-kecamatan",
        name: "Wilayah Kecamatan",
        file: "Batas Administrasi Kecamatan.zip",
        group: "Polygon Batas Administrasi",
        type: "polygon",
        color: "#CBD5E1",
        weight: 0.6,
        opacity: 0.7,
        fillOpacity: 0.15,
        visible: false,
        zIndex: 320
    }

]; 

/* =====================================
   KONFIGURASI MENU KAJIAN
===================================== */

window.TJ_THEME_CONFIG = {

    overview: {

        title: "Corridor Overview",

        subtitle: "Gambaran Umum Koridor I",

        layers: [
            "rute-koridor",
            "halte-observasi",
            "halte-non-observasi",
            "pusat-aktivitas",
            "garis-kabupaten",
            "polygon-kabupaten",
            "jangkauan"
        ]
    },

    infrastructure: {

        title: "Infrastructure Mapping",

        subtitle: "Infrastruktur Transportasi",

        layers: [
            "halte-observasi",
            "halte-non-observasi",
            "rute-koridor",
            "jalan",
            "rel",
            "terminal",
            "stasiun",
            "konektivitas",
            "garis-kabupaten"
        ]
    },

    activity: {

        title: "Transportation Activity",

        subtitle: "Aktivitas Penumpang",

        layers: [
            "halte-observasi",
            "rute-koridor",
            "garis-kabupaten"
        ]
    },

    experience: {

        title: "Passenger Experience",

        subtitle: "Pengalaman Penumpang",

        layers: [
            "halte-observasi",
            "rute-koridor"
        ]
    },

    landuse: {

        title: "Land Use Mapping",

        subtitle: "Penggunaan Lahan",

        layers: [
            "gunlah",
            "pusat-aktivitas",
            "jangkauan",
            "halte-observasi",
            "halte-non-observasi",
            "rute-koridor",
            "garis-kabupaten"
        ]
    },

    problems: {

        title: "Problems & Recommendations",

        subtitle: "Permasalahan dan Rekomendasi",

        layers: [
            "halte-observasi",
            "rute-koridor",
            "garis-kabupaten"
        ]
    }

};


// ========================================
window.TJ_STUDY_MENUS = Object.fromEntries(Object.entries(window.TJ_THEME_CONFIG).map(([key,theme])=>[key,{...theme,title:theme.subtitle}]));
const requestedMenu =

    new URLSearchParams(location.search)

        .get("menu");


if (

    requestedMenu &&

    Object.hasOwn(

        window.TJ_STUDY_MENUS,

        requestedMenu

    )

) {

    const selected =

        window.TJ_STUDY_MENUS[requestedMenu];


    const title =

        document.querySelector(".map-title-card h3");

    if (title) {

        title.textContent = selected.title;

    }


    document

        .querySelectorAll(".sidebar-menu a")

        .forEach(link => {

            const url = new URL(link.href);

            const active =

                url.searchParams.get("menu") ===

                requestedMenu;

            link.classList.toggle(

                "active",

                active

            );

        });

}

// ========================================
// KONFIGURASI PETA TEMATIK TRANS JATIM
// ========================================

// AKTIVASI LAYER BERDASARKAN MENU
// ========================================

(() => {

    const params =
        new URLSearchParams(window.location.search);

    const menu = params.get("menu");

    const themes = window.TJ_THEME_CONFIG;

    if (!menu || !Object.hasOwn(themes, menu)) {
        return;
    }

    const theme = themes[menu];

    window.TJ_ACTIVE_THEME = theme;

    const activeLayers = new Set(theme.layers);

    window.TJ_LAYER_CONFIG.forEach(layer => {

        layer.visible = activeLayers.has(layer.id);

    });

    document.title =
        theme.title + " | Trans Jatim Koridor I";

    console.log(
        "Tema peta aktif:",
        theme.title
    );

})();