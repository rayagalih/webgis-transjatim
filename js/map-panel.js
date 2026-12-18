// =================================
// PANEL MANAJEMEN PETA
// =================================

const mapPanel =
    document.getElementById("mapPanel");

const closePanel =
    document.getElementById("closePanel");

const openPanel =
    document.getElementById("openPanel");


// =================================
// MENUTUP PANEL
// =================================

closePanel.addEventListener("click", () => {

    mapPanel.classList.add("hidden");

    mapPanel.inert = true;

    openPanel.classList.add("visible");

    openPanel.focus();

});


// =================================
// MEMBUKA PANEL
// =================================

openPanel.addEventListener("click", () => {

    mapPanel.classList.remove("hidden");

    mapPanel.inert = false;

    openPanel.classList.remove("visible");

    closePanel.focus();

});


// =================================
// NAVIGASI TAB
// =================================

const panelTabs =
    document.querySelectorAll(".panel-tab");

const tabContents =
    document.querySelectorAll(".tab-content");


panelTabs.forEach(tab => {

    tab.addEventListener("click", () => {

        panelTabs.forEach(item => {

            item.classList.remove("active");

        });


        tabContents.forEach(content => {

            content.classList.remove("active");

        });


        tab.classList.add("active");


        const targetTab =
            tab.dataset.tab;


        document.getElementById(

            "tab-" + targetTab

        ).classList.add("active");

    });

});


// =================================
// REFRESH TAMPILAN PETA
// =================================

document.getElementById("refreshLayers")

    .addEventListener("click", () => {

        map.invalidateSize();

    });


// =================================
// SEMBUNYIKAN PANEL PADA SMARTPHONE
// =================================

if (window.innerWidth <= 768) {

    mapPanel.classList.add("hidden");

    mapPanel.inert = true;

    openPanel.classList.add("visible");

}// ==========================================
// OTOMATIS BUKA LEGENDA MENU MAPPING
// ==========================================

window.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);
    const menu = params.get("menu");

    const mappingMenus = [
    "overview",
    "infrastructure",
    "activity",
    "experience",
    "landuse",
    "problems"
];

    if (!mappingMenus.includes(menu)) return;

    const panel = document.getElementById("mapPanel");
    const tombolBuka = document.getElementById("openPanel");

    const tabLegenda = document.querySelector(
        '.panel-tab[data-tab="legend"]'
    );

    if (!panel || !tabLegenda) return;

    if (panel.classList.contains("hidden") && !(innerWidth<=768 && ["activity","experience","problems"].includes(menu))) {
        tombolBuka?.click();
    }

    tabLegenda.click();

}, { once: true });