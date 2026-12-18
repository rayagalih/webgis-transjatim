/* ==========================================
   AUTOMATIC SHP LAYER LOADER
   TRANS JATIM KORIDOR I
========================================== */

(() => {

    "use strict";

    const configs = window.TJ_LAYER_CONFIG;

    if (!Array.isArray(configs)) {
        console.error("Konfigurasi layer tidak ditemukan.");
        return;
    }

    if (typeof shp !== "function") {
        console.error("ShpJS tidak berhasil dimuat.");
        return;
    }

    const layers = new Map();

    window.TJ_PUBLIC_LAYERS = layers;

    const layerList =
        document.getElementById("layerList");

    const legendList =
        document.getElementById("legendList");

    const layerCount =
        document.getElementById("layerCount");

    const search =
        document.getElementById("searchLayer");

    if (!layerList || !legendList) {
        console.error("Panel layer atau legenda tidak ditemukan.");
        return;
    }

    layerList.replaceChildren();

    legendList.replaceChildren();


    // ======================================
    // PEMBUATAN ELEMEN
    // ======================================

    function makeElement(tag, className, text) {

        const el = document.createElement(tag);

        if (className) {
            el.className = className;
        }

        if (text !== undefined) {
            el.textContent = text;
        }

        return el;

    }


    // ======================================
    // VALIDASI KOORDINAT
    // ======================================

    function checkCoordinates(coords) {

        if (!Array.isArray(coords) ||
            coords.length === 0) {
            return false;
        }

        if (typeof coords[0] === "number") {

            return Number.isFinite(coords[0]) &&
                   Number.isFinite(coords[1]) &&
                   Math.abs(coords[0]) <= 180 &&
                   Math.abs(coords[1]) <= 90;

        }

        return coords.every(checkCoordinates);

    }


    // ======================================
    // PEMBUATAN PANE
    // ======================================

    function getPane(config) {

        const name = "tj-" + config.id;

        if (!map.getPane(name)) {

            const pane = map.createPane(name);

            pane.style.zIndex = config.zIndex;

        }

        return name;

    }


    // ======================================
    // POPUP INFORMASI DASAR
    // ======================================

    function createPopup(feature, config) {

        const properties = feature.properties || {};

        const container =
            makeElement("div", "tj-public-popup");

        const name =
            properties.NAMA ||
            properties.Nama ||
            properties.NAMOBJ ||
            properties.GUNA_LHN ||
            config.name;

        container.append(

            makeElement("h3", "", name)

        );

        const fields = {

            ID_HALTE: "Kode Halte",
            JENIS: "Jenis",
            WILAYAH: "Wilayah",
            KECAMATAN: "Kecamatan",
            KEL_DESA: "Desa/Kelurahan",
            ALAMAT: "Alamat",
            ARAH: "Arah Perjalanan",
            OPERATOR: "Operator",
            KORIDOR: "Koridor",
            ASAL: "Asal",
            TUJUAN: "Tujuan",
            REMARK: "Keterangan",
            GUNA_LHN: "Penggunaan Lahan",
            LUAS_HA: "Luas (ha)"

        };

        Object.entries(fields).forEach(([key, label]) => {

            const value = properties[key];

            if (value === null ||
                value === undefined ||
                value === "") {
                return;
            }

            const row =
                makeElement("div", "tj-popup-row");

            row.append(

                makeElement("strong", "", label),

                makeElement("span", "", String(value))

            );

            container.append(row);

        });

        return container;

    }


    // ======================================
    // SIMBOLOGI
    // ======================================

    function getStyle(config) {

        return {

            color: config.color,

            weight: config.weight ?? 2,

            opacity: config.opacity ?? 1,

            fillColor: config.color,

            fillOpacity: config.fillOpacity ?? 0.3,

            dashArray: config.dashArray || null,

            lineCap: "round",

            lineJoin: "round"

        };

    }


    // ======================================
    // LABEL HALTE
    // ======================================

    // ======================================
// LABEL HALTE TRANS JATIM
// ======================================

function updateLabels(item) {

    const config = item.config;

    if (!config.label || !item.layer) {

        return;

    }

    const show =

        item.visible &&

        map.hasLayer(item.layer) &&

        map.getZoom() >= (config.labelZoom ?? 0);


    item.layer.eachLayer(marker => {

        if (typeof marker.bindTooltip !== "function") {

            return;

        }

        if (!show) {

            if (marker.getTooltip()) {

                marker.unbindTooltip();

            }

            return;

        }

        if (marker.getTooltip()) {

            return;

        }


        const props =

            marker.feature?.properties || {};


        let text = props[config.label];

        if (!text) return;


        // PENYESUAIAN NAMA HALTE OBSERVASI

        const observationNames = {

            OBS_01: "Halte Tanggulangin",

            OBS_02: "Halte Medaeng",

            OBS_03: "Halte UMG 1"

        };


        if (config.id === "halte-observasi") {

            text =

                observationNames[props.ID_HALTE]

                || text;

        }


        const label =
            document.createElement("span");

        label.textContent = text;


        const iconSize =

            window.TJ_SYM?.points?.[config.id]?.size

            ?? 24;


        marker.bindTooltip(label, {

            permanent: true,

            direction: "top",

            offset: [0, -(iconSize / 2 + 5)],

            interactive: false,

            opacity: 1,

            className:

                config.id === "halte-observasi"

                    ? "tj-halte-label tj-observation-label"

                    : "tj-halte-label"

        });

    });

}

    map.on("zoomend", () => {

        layers.forEach(updateLabels);

    });


    // ======================================
    // MEMBACA SHP ZIP
    // ======================================

    async function readLayer(item) {

        const config = item.config;

        const url =
            "data/shp/" +
            encodeURIComponent(config.file);

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error(
                "HTTP " + response.status +
                " - " + config.file
            );

        }

        const buffer = await response.arrayBuffer();

        const result = await shp(buffer);

        const datasets =
            Array.isArray(result) ? result : [result];

        const features = [];

        let skipped = 0;

        for (const dataset of datasets) {

            if (!Array.isArray(dataset.features)) {

                throw new Error(
                    "Format SHP tidak sesuai."
                );

            }

            for (const feature of dataset.features) {

                const geometry = feature.geometry;

                if (!geometry ||
                    !geometry.coordinates?.length) {

                    skipped++;

                    continue;

                }

                if (!checkCoordinates(geometry.coordinates)) {

                    throw new Error(
                        "Koordinat tidak valid. Periksa PRJ."
                    );

                }

                features.push(feature);

            }

        }

        if (!features.length) {

            throw new Error(
                "Tidak ditemukan geometri valid."
            );

        }

        if (skipped > 0) {

            console.warn(

                config.name,

                skipped + " geometri kosong dilewati."

            );

        }

        const pane = getPane(config);

        // ======================================
// RENDERER DAN SIMBOLOGI PUBLIK
// ======================================

const renderer = L.canvas({

    pane: pane,

    padding: 0.3,

    tolerance: 5

});

const data = {

    type: "FeatureCollection",

    features: features

};

item.features = features;

const layer = L.geoJSON(data, {

    pane: pane,

    renderer: renderer,

    interactive: false,

    style: feature => {

        const type = feature.geometry?.type;

        if (type === "Point" ||
            type === "MultiPoint") {

            return {

                color: "#FFFFFF",

                weight: 2,

                opacity: 1,

                fillColor: config.color,

                fillOpacity: 1

            };

        }

        return window.TJ_SYM.style(

            config,

            feature

        );

    },

    pointToLayer: (feature, latlng) => {

        const definition =
            window.TJ_SYM.points[config.id];

        if (definition) {

            const size = definition.size;

            const icon = L.divIcon({

                className: "tj-map-marker",

                html: `

                    <div class="tj-marker-body"
                         style="
                            width:${size}px;
                            height:${size}px;
                            background:${definition.color};
                         ">

                        <i data-lucide="${definition.icon}"></i>

                    </div>

                `,

                iconSize: [size, size],

                iconAnchor: [size / 2, size / 2],

                popupAnchor: [0, -size / 2]

            });

            const marker = L.marker(latlng, {

                icon,

                pane,

                interactive: false,

                keyboard: false

            });

            marker.on("add", () => {

                if (window.lucide) {

                    window.lucide.createIcons();

                }

            });

            return marker;

        }

        return L.circleMarker(latlng, {

            pane,

            renderer,

            interactive: false,

            radius: config.radius ?? 7,

            color: "#FFFFFF",

            weight: 2,

            fillColor: config.color,

            fillOpacity: 1

        });

    }

});

item.layer = layer;

        item.featureCount = features.length;

        console.log(

            "Berhasil:",

            config.name,

            features.length + " fitur"

        );

        return layer;

    }


    // ======================================
    // AKTIVASI LAYER
    // ======================================

    async function setVisible(item, visible) {

        item.visible = visible;

        item.checkbox.checked = visible;

        if (!visible) {

            if (item.layer) {

                map.removeLayer(item.layer);

            }

            item.status.textContent = "";

            refreshPanel();

            return;

        }

        try {

            if (!item.layer) {

                item.status.textContent = "Memuat...";

                if (!item.promise) {

                    item.promise = readLayer(item)

                        .finally(() => {

                            item.promise = null;

                        });

                }

                await item.promise;

            }

            if (!item.visible) return;

            if (!map.hasLayer(item.layer)) {

                item.layer.addTo(map);

            }

            item.status.textContent = "";

item.status.title = "";

try {

    updateLabels(item);

} catch (labelError) {

    console.warn(

        "Gagal memperbarui label:",

        item.config.name,

        labelError

    );

    item.status.textContent = "Label bermasalah";

    item.status.title = labelError.message;

}

        } catch (error) {

            console.error(

                item.config.file,

                error

            );

            item.visible = false;

            item.checkbox.checked = false;

            item.status.textContent = "Gagal dimuat";

            item.status.title = error.message;

        }

        refreshPanel();

    }


    // ======================================
    // SIMBOL LEGENDA
    // ======================================

    function createSymbol(config) {

        const symbol = makeElement(

            "span",

            "tj-symbol tj-symbol-" + config.type

        );

        symbol.style.setProperty(

            "--symbol-color",

            config.color

        );

        if (config.dashArray) {

            symbol.classList.add("is-dashed");

        }

        return symbol;

    }


    // ======================================
    // PANEL DAN LEGENDA
    // ======================================

    function refreshPanel() {

        const active = [...layers.values()]

            .filter(item =>

                item.visible &&
                item.layer &&
                map.hasLayer(item.layer)

            );

        if (layerCount) {

            layerCount.textContent =
                active.length +
                " dari " +
                configs.length +
                " Layer Aktif";

        }

        legendList.replaceChildren();

        if (!active.length) {

            legendList.append(

                makeElement(

                    "p",

                    "tj-empty",

                    "Belum ada layer aktif."

                )

            );

            return;

        }

        let lastGroup = "";

active.forEach(item => {

    const config = item.config;

    if (lastGroup !== config.group) {

        legendList.append(

            makeElement(

                "h4",

                "tj-legend-title",

                config.group

            )

        );

        lastGroup = config.group;

    }

    const entries = window.TJ_SYM.legend(

        config,

        item.features || []

    );

    if (entries.length > 1) {

        legendList.append(

            makeElement(

                "div",

                "tj-legend-subtitle",

                config.name

            )

        );

    }

    entries.forEach(entry => {

        const row =
            makeElement("div", "tj-legend-row");

        const symbol = createSymbol(entry);

        const name =
            makeElement("span", "tj-legend-name", entry.name);

        const count =
            makeElement(

                "small",

                "tj-legend-count",

                entry.count.toLocaleString("id-ID")

            );

        row.append(symbol, name, count);

        legendList.append(row);

    });

});

    }


    // ======================================
    // KELOMPOK LAYER
    // ======================================

    const groups = new Map();

    configs.forEach(config => {

        if (!groups.has(config.group)) {

            const details =
                makeElement("details", "tj-group");

            details.open =
                config.group === "Trans Jatim Koridor I";

            const summary =
                makeElement("summary", "", config.group);

            const content =
                makeElement("div", "tj-group-content");

            details.append(summary, content);

            layerList.append(details);

            groups.set(config.group, {

                details,

                content

            });

        }

        const row =
            makeElement("label", "tj-layer-row");

        const checkbox =
            document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = config.visible;

        const title =
            makeElement("span", "tj-layer-name", config.name);

        const status =
            makeElement("small", "tj-layer-status");

        const item = {

            config,

            checkbox,

            status,

            row,

            layer: null,

            visible: config.visible,

            promise: null,

            featureCount: 0

        };

        layers.set(config.id, item);

        checkbox.addEventListener("change", () => {

            setVisible(item, checkbox.checked);

        });

        row.append(

            checkbox,

            createSymbol(config),

            title,

            status

        );

        groups.get(config.group).content.append(row);

    });


    // ======================================
    // PENCARIAN LAYER
    // ======================================

    search?.addEventListener("input", () => {

        const keyword =
            search.value.trim().toLowerCase();

        groups.forEach((group, groupName) => {

            let matches = 0;

            layers.forEach(item => {

                if (item.config.group !== groupName) {

                    return;

                }

                const text = (

                    item.config.name + " " + groupName

                ).toLowerCase();

                const found = text.includes(keyword);

                item.row.hidden = !found;

                if (found) matches++;

            });

            group.details.hidden = matches === 0;

            if (keyword && matches > 0) {

                group.details.open = true;

            }

        });

    });


    // ======================================
    // PEMUATAN AWAL
    // ======================================

    async function initialize() {

        refreshPanel();

        const initialLayers = [...layers.values()]

            .filter(item => item.config.visible);

        const requestedHalte =

            new URLSearchParams(location.search)

                .get("halte");

        let userMoved = false;

        map.once("dragstart", () => {

            userMoved = true;

        });

        await Promise.allSettled(

            initialLayers.map(item =>

                setVisible(item, true)

            )

        );

        const route =
            layers.get("rute-koridor");

        const observations =
            layers.get("halte-observasi");

        let target = null;

        if (requestedHalte && observations?.layer) {

            observations.layer.eachLayer(marker => {

                const id =

                    marker.feature?.properties?.ID_HALTE;

                if (id === requestedHalte) {

                    target = marker;

                }

            });

        }

        if (!userMoved) {

            if (target && target.getLatLng) {

                map.setView(target.getLatLng(), 16);

                if (window.TJ_OPEN_FEATURE && observations) {

    window.TJ_OPEN_FEATURE(

        observations,

        target

    );

}

            } else if (route?.layer) {

                const bounds = route.layer.getBounds();

                if (bounds.isValid()) {

                    map.fitBounds(bounds, {

                        padding: [55, 55],

                        maxZoom: 13

                    });

                }

            }

        }

        refreshPanel();

        console.log(

            "WebGIS publik selesai dimuat."

        );

    }

    initialize();

})();