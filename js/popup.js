/* ==========================================
   IDENTIFIKASI OBJEK SELURUH LAYER
   WEBGIS TRANS JATIM
========================================== */

(() => {

    "use strict";

    const layers = window.TJ_PUBLIC_LAYERS;

    if (!layers) return;

    let highlight = null;

    let currentPopup = null;


    // ======================================
    // NAMA ATRIBUT
    // ======================================

    const aliases = {

        OBJECTID: "ID Objek",
        ID_HALTE: "ID Halte",
        NAMA: "Nama",
        Nama: "Nama",
        NAMOBJ: "Nama Objek",
        JENIS: "Jenis",
        WILAYAH: "Wilayah",
        KECAMATAN: "Kecamatan",
        KEL_DESA: "Desa/Kelurahan",
        ALAMAT: "Alamat",
        ARAH: "Arah Perjalanan",
        OPERATOR: "Operator",
        KORIDOR: "Koridor",
        OBSERVASI: "Status Observasi",
        SUMBER_PT: "Sumber Titik",
        CATATAN: "Catatan",
        GUNA_LHN: "Penggunaan Lahan",
        LUAS_HA: "Luas (ha)",
        BUFF_DIST: "Radius Buffer (m)",
        REMARK: "Keterangan",
        ASAL: "Asal",
        TUJUAN: "Tujuan",
        PANJANG_M: "Panjang (m)",
        LONGITUDE: "Bujur",
        LATITUDE: "Lintang",
        METADATA: "Metadata",
        FCODE: "Kode Fitur"

    };


    // ======================================
    // MEMBUAT ELEMEN
    // ======================================

    function el(tag, className, text) {

        const node = document.createElement(tag);

        if (className) {
            node.className = className;
        }

        if (text !== undefined) {
            node.textContent = text;
        }

        return node;

    }


    // ======================================
    // FORMAT NILAI ATRIBUT
    // ======================================

    function formatValue(value, key) {

        if (

            value === null ||

            value === undefined ||

            String(value).trim() === ""

        ) {

            return "—";

        }

        if (value instanceof Date) {

            return value.toLocaleDateString("id-ID");

        }

        if (typeof value === "number") {

            if (["LUAS_HA", "PANJANG_M",
                 "BUFF_DIST"].includes(key)) {

                return value.toLocaleString("id-ID", {

                    maximumFractionDigits: 3

                });

            }

        }

        return String(value);

    }


    // ======================================
    // JUDUL OBJEK
    // ======================================

    function getTitle(item, feature) {

        const p = feature.properties || {};

        if (item.config.id === "gunlah") {

            return p.GUNA_LHN || "Penggunaan Lahan";

        }

        if (item.config.id === "jangkauan") {

            return "Jangkauan " + (p.NAMA || "Halte");

        }

        return p.NAMA ||

               p.Nama ||

               p.NAMOBJ ||

               p.GUNA_LHN ||

               p.REMARK ||

               item.config.name;

    }


    // ======================================
    // POINT IN POLYGON
    // ======================================

    function insideRing(point, ring) {

        let inside = false;

        const x = point.lng;

        const y = point.lat;

        for (

            let i = 0, j = ring.length - 1;

            i < ring.length;

            j = i++

        ) {

            const xi = ring[i][0];

            const yi = ring[i][1];

            const xj = ring[j][0];

            const yj = ring[j][1];

            const intersects =

                ((yi > y) !== (yj > y)) &&

                (x < (xj - xi) * (y - yi) /

                (yj - yi) + xi);

            if (intersects) {

                inside = !inside;

            }

        }

        return inside;

    }


    function insidePolygon(point, rings) {

        if (!rings.length) return false;

        if (!insideRing(point, rings[0])) {

            return false;

        }

        for (let i = 1; i < rings.length; i++) {

            if (insideRing(point, rings[i])) {

                return false;

            }

        }

        return true;

    }


    // ======================================
    // JARAK KLIK KE GARIS
    // ======================================

    function nearLine(point, coords, tolerance) {

        const clickPoint =

            map.latLngToLayerPoint(point);

        for (let i = 1; i < coords.length; i++) {

            const a = map.latLngToLayerPoint([

                coords[i - 1][1],

                coords[i - 1][0]

            ]);

            const b = map.latLngToLayerPoint([

                coords[i][1],

                coords[i][0]

            ]);

            const distance =

                L.LineUtil.pointToSegmentDistance(

                    clickPoint,

                    a,

                    b

                );

            if (distance <= tolerance) {

                return true;

            }

        }

        return false;

    }


    // ======================================
    // PEMERIKSAAN OBJEK
    // ======================================

    function hitTest(item, featureLayer, latlng) {

        const geometry =
            featureLayer.feature?.geometry;

        if (!geometry) return false;

        const coords = geometry.coordinates;

        const config = item.config;

        const tolerance =

            window.innerWidth <= 768 ? 10 : 7;


        // MEMPERCEPAT PENCARIAN GEOMETRI

        if (featureLayer.getBounds) {

            const bounds =
                featureLayer.getBounds();

            if (!bounds.isValid()) return false;

            const point =
                map.latLngToContainerPoint(latlng);

            const area = L.latLngBounds(

                map.containerPointToLatLng(

                    point.subtract([tolerance + 4, tolerance + 4])

                ),

                map.containerPointToLatLng(

                    point.add([tolerance + 4, tolerance + 4])

                )

            );

            if (!bounds.intersects(area)) {

                return false;

            }

        }


        function nearPoint(c) {

            const p = map.latLngToContainerPoint([

                c[1], c[0]

            ]);

            const click =
                map.latLngToContainerPoint(latlng);

            const size =

                window.TJ_SYM.points[config.id]?.size

                ?? 16;

            return p.distanceTo(click) <=

                Math.max(size / 2 + 3, tolerance);

        }


        switch (geometry.type) {

            case "Point":

                return nearPoint(coords);


            case "MultiPoint":

                return coords.some(nearPoint);


            case "LineString":

                return nearLine(

                    latlng,

                    coords,

                    tolerance

                );


            case "MultiLineString":

                return coords.some(line =>

                    nearLine(latlng, line, tolerance)

                );


            case "Polygon":

                return insidePolygon(latlng, coords);


            case "MultiPolygon":

                return coords.some(polygon =>

                    insidePolygon(latlng, polygon)

                );


            default:

                return false;

        }

    }


    // ======================================
    // HIGHLIGHT OBJEK
    // ======================================

    function removeHighlight() {

        if (highlight) {

            map.removeLayer(highlight);

            highlight = null;

        }

    }


    function showHighlight(feature) {

        removeHighlight();

        const paneName = "tj-selected-feature";

        if (!map.getPane(paneName)) {

            const pane = map.createPane(paneName);

            pane.style.zIndex = 550;

            pane.style.pointerEvents = "none";

        }

        highlight = L.geoJSON(feature, {

            pane: paneName,

            interactive: false,

            style: {

                color: "#00B8FF",

                weight: 5,

                opacity: 1,

                fillColor: "#38BDF8",

                fillOpacity: 0.25

            },

            pointToLayer: (_, latlng) => {

                return L.circleMarker(latlng, {

                    pane: paneName,

                    radius: 23,

                    color: "#00B8FF",

                    weight: 3,

                    fillOpacity: 0.08,

                    interactive: false

                });

            }

        }).addTo(map);

    }


    // ======================================
    // ISI POPUP
    // ======================================

    function renderContent(container, result) {

        container.replaceChildren();

        const item = result.item;

        const feature = result.feature;

        const props = feature.properties || {};


        const category = el(

            "div",

            "tj-info-category",

            item.config.group

        );

        const title = el(

            "h3",

            "tj-info-title",

            getTitle(item, feature)

        );

        const subtitle = el(

            "p",

            "tj-info-layer",

            item.config.name

        );

        container.append(

            category,

            title,

            subtitle

        );


        // TABEL SELURUH ATRIBUT

        const tableWrapper =
            el("div", "tj-attribute-wrapper");

        const table =
            el("table", "tj-attribute-table");

        const body = document.createElement("tbody");


        const priority = [

            "ID_HALTE",

            "NAMA",

            "Nama",

            "NAMOBJ",

            "GUNA_LHN",

            "REMARK",

            "BUFF_DIST",

            "WILAYAH",

            "KECAMATAN",

            "KEL_DESA",

            "ALAMAT",

            "ARAH",

            "LUAS_HA"

        ];

        const keys = [

            ...priority.filter(key =>

                Object.hasOwn(props, key)

            ),

            ...Object.keys(props).filter(key =>

                !priority.includes(key)

            )

        ];


        keys.forEach(key => {

            const row = document.createElement("tr");

            const header =

                el("th", "", aliases[key] || key);

            header.scope = "row";

            header.title = key;

            const value = el(

                "td",

                "",

                formatValue(props[key], key)

            );

            row.append(header, value);

            body.append(row);

        });


        table.append(body);

        tableWrapper.append(table);

        if (keys.length) {

            container.append(tableWrapper);

        } else {

            container.append(

                el("p", "", "Atribut tidak tersedia.")

            );

        }


        // TOMBOL ZOOM

        const actions =
            el("div", "tj-popup-actions");

        const zoom = el(

            "button",

            "tj-popup-button",

            "Zoom Objek"

        );

        zoom.type = "button";

        zoom.addEventListener("click", () => {

            const target = result.layer;

            if (target.getLatLng) {

                map.setView(target.getLatLng(), 17);

            } else if (target.getBounds) {

                map.fitBounds(target.getBounds(), {

                    padding: [65, 65],

                    maxZoom: 17

                });

            }

        });

        actions.append(zoom);


        // DOKUMENTASI HALTE

        if (

            item.config.id === "halte-observasi" &&

            props.ID_HALTE

        ) {

            const link = el(

                "a",

                "tj-popup-gallery",

                "Lihat Dokumentasi"

            );

            link.href =

                "index.html?halte=" +

                encodeURIComponent(props.ID_HALTE) +

                "#dokumentasi";

            actions.append(link);

        }

        container.append(actions);

        showHighlight(feature);

    }


    // ======================================
    // POPUP MULTIOBJEK
    // ======================================

    function openResults(results, latlng) {

        if (!results.length) {

            map.closePopup();

            removeHighlight();

            return;

        }

        map.closePopup();

        const root =
            el("div", "tj-info-popup");

        const content =
            el("div", "tj-info-content");


        if (results.length > 1) {

            const label = el(

                "label",

                "tj-object-count",

                results.length + " objek ditemukan"

            );

            const select =

                el("select", "tj-object-select");

            select.setAttribute(

                "aria-label",

                "Pilih objek pada lokasi ini"

            );

            results.forEach((result, index) => {

                const text =

                    (index + 1) + ". " +

                    result.item.config.name +

                    " — " +

                    getTitle(result.item, result.feature);

                select.append(

                    new Option(text, String(index))

                );

            });


            select.addEventListener("change", () => {

                renderContent(

                    content,

                    results[Number(select.value)]

                );

                currentPopup?.update();

            });

            root.append(label, select);

        }


        root.append(content);

        renderContent(content, results[0]);


        const coordinates = el(

            "div",

            "tj-popup-coordinate",

            "Lokasi klik: " +

            latlng.lat.toFixed(6) + "°, " +

            latlng.lng.toFixed(6) + "°"

        );

        root.append(coordinates);


        currentPopup = L.popup({
            

            className: "tj-attribute-popup",

            maxWidth: 340,
minWidth: 240,
maxHeight: Math.max(140, Math.min(360, map.getSize().y - 150)),
autoPan: true,
keepInView: true,
autoPanPaddingTopLeft: L.point(20, 95),
autoPanPaddingBottomRight: L.point(20, 75),
closeButton: true
            

        })

        .setLatLng(latlng)

        .setContent(root)

        .openOn(map);

    }


    // ======================================
    // KLIK PETA
    // ======================================

    map.on("click", event => {

        const results = [];

        layers.forEach(item => {

            if (

                !item.visible ||

                !item.layer ||

                !map.hasLayer(item.layer) ||

                item.opacityFactor === 0

            ) {

                return;

            }

            item.layer.eachLayer(featureLayer => {

                if (

                    hitTest(

                        item,

                        featureLayer,

                        event.latlng

                    )

                ) {

                    results.push({

                        item,

                        layer: featureLayer,

                        feature: featureLayer.feature

                    });

                }

            });

        });


        results.sort((a, b) =>

            b.item.config.zIndex -

            a.item.config.zIndex

        );


        openResults(results, event.latlng);

    });


    map.on("popupclose", () => {

        removeHighlight();

        currentPopup = null;

    });


    // MEMBUKA POPUP DARI HALAMAN BERANDA

    window.TJ_OPEN_FEATURE = function (item, layer) {

        const latlng = layer.getLatLng

            ? layer.getLatLng()

            : layer.getBounds().getCenter();

        openResults([{

            item,

            layer,

            feature: layer.feature

        }], latlng);

    };


    layers.forEach(item => {

        item.checkbox.addEventListener("change", () => {

            map.closePopup();

        });

    });

})();