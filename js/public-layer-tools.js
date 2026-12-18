/* ==========================================
   TRANS JATIM WEBGIS
   PUBLIC LAYER TOOLS
========================================== */

(() => {

    "use strict";

    const layers = window.TJ_PUBLIC_LAYERS;

    if (!layers) {

        console.error(
            "Database layer publik belum tersedia."
        );

        return;

    }

    // ======================================
    // MEMBUAT ELEMEN
    // ======================================

    function create(tag, className, text) {

        const element =
            document.createElement(tag);

        if (className) {

            element.className = className;

        }

        if (text !== undefined) {

            element.textContent = text;

        }

        return element;

    }


    // ======================================
    // MEMBUAT TOMBOL
    // ======================================

    function createButton(text, title) {

        const button =
            create("button", "tj-tool-button", text);

        button.type = "button";

        button.title = title;

        return button;

    }


    // ======================================
    // MENGATUR VISIBILITAS
    // ======================================

    function toggleLayer(item, visible) {

        if (item.checkbox.checked === visible) {

            return;

        }

        item.checkbox.checked = visible;

        item.checkbox.dispatchEvent(

            new Event("change", {

                bubbles: true

            })

        );

    }


    // ======================================
    // PENGATURAN TRANSPARANSI
    // ======================================

    function applyOpacity(item, value) {

    if (!item.layer) return;

    item.opacityFactor = value;

    function apply(feature) {

        if (typeof feature.setOpacity === "function" &&
            typeof feature.setStyle !== "function") {

            feature.setOpacity(value);

            return;

        }

        if (typeof feature.setStyle === "function" &&
            feature.feature?.geometry?.type !== "GeometryCollection") {

            const config = item.config;

            if (config.type === "point") {

                feature.setStyle({

                    opacity: value,

                    fillOpacity: value

                });

            } else {

                const base = window.TJ_SYM.style(

                    config,

                    feature.feature

                );

                feature.setStyle({

                    opacity:
                        (base.opacity ?? 1) * value,

                    fillOpacity:
                        (base.fillOpacity ?? 0.3) * value

                });

            }

            return;

        }

        if (feature.eachLayer) {

            feature.eachLayer(apply);

        }

    }

    item.layer.eachLayer(apply);

}

    // ======================================
    // ZOOM LAYER
    // ======================================

    function zoomLayer(item) {

        if (!item.layer) return;

        const bounds =
            item.layer.getBounds();

        if (!bounds.isValid()) return;

        map.fitBounds(bounds, {

            paddingTopLeft:

                window.innerWidth > 768

                    ? [360, 70]

                    : [35, 70],

            paddingBottomRight: [45, 65],

            maxZoom: 16,

            animate: true,

            duration: 0.8

        });

    }


    // ======================================
    // MENAMBAHKAN ALAT PADA SETIAP LAYER
    // ======================================

    layers.forEach(item => {

        const container =
            create("div", "tj-layer-container");

        const originalRow = item.row;

        originalRow.parentNode.insertBefore(

            container,

            originalRow

        );

        container.append(originalRow);


        const tools =
            create("div", "tj-layer-tools");

        tools.hidden = true;


        const info =
            create("div", "tj-feature-info");


        const opacityHeader =
            create("div", "tj-opacity-header");

        const opacityLabel =
            create("span", "", "Opasitas");

        const opacityValue =
            create("span", "", "100%");

        opacityHeader.append(

            opacityLabel,

            opacityValue

        );


        const slider =
            document.createElement("input");

        slider.type = "range";

        slider.min = "0";

        slider.max = "100";

        slider.value = "100";

        slider.step = "5";

        slider.className = "tj-opacity-slider";

        slider.setAttribute(

            "aria-label",

            "Opasitas " + item.config.name

        );


        slider.addEventListener("input", () => {

            const value =
                Number(slider.value);

            opacityValue.textContent =
                value + "%";

            applyOpacity(item, value / 100);

        });


        const zoomButton = createButton(

            "Zoom Layer",

            "Perbesar tampilan layer"

        );

        zoomButton.addEventListener("click", () => {

            zoomLayer(item);

        });


        tools.append(

            info,

            opacityHeader,

            slider,

            zoomButton

        );

        container.append(tools);


        item.publicTools = {

            container,

            tools,

            info,

            slider,

            opacityValue,

            zoomButton

        };


        function updateTools() {

            const loaded =

                item.checkbox.checked &&

                item.layer &&

                map.hasLayer(item.layer);

            tools.hidden = !loaded;

            container.hidden = originalRow.hidden;

            if (loaded) {

                info.textContent =

                    item.featureCount.toLocaleString("id-ID")

                    + " objek spasial";

                applyOpacity(

                    item,

                    Number(slider.value) / 100

                );

            }

        }


        item.checkbox.addEventListener(

            "change",

            updateTools

        );


        const observer = new MutationObserver(

            updateTools

        );

        observer.observe(item.status, {

            childList: true,

            characterData: true,

            subtree: true

        });

        observer.observe(originalRow, {

            attributes: true,

            attributeFilter: ["hidden"]

        });

        updateTools();

    });


    // ======================================
    // PENGATURAN KELOMPOK LAYER
    // ======================================

    const groups =

        document.querySelectorAll(".tj-group");


    groups.forEach(group => {

        const summary =

            group.querySelector("summary");

        const content =

            group.querySelector(".tj-group-content");

        if (!summary || !content) return;


        const groupName =
            summary.textContent.trim();


        const members =

            [...layers.values()].filter(item =>

                item.config.group === groupName

            );


        const badge =
            create("span", "tj-group-count");

        summary.append(badge);


        function updateBadge() {

            const active = members.filter(item =>

                item.checkbox.checked &&

                item.layer &&

                map.hasLayer(item.layer)

            ).length;

            badge.textContent =

                active + "/" + members.length;

            badge.classList.toggle(

                "active",

                active > 0

            );

        }


        const actions =
            create("div", "tj-group-actions");


        const enable = createButton(

            "Aktifkan Semua",

            "Aktifkan seluruh layer kelompok ini"

        );

        const disable = createButton(

            "Nonaktifkan",

            "Nonaktifkan seluruh layer kelompok ini"

        );


        enable.addEventListener("click", () => {

            members.forEach(item => {

                toggleLayer(item, true);

            });

        });


        disable.addEventListener("click", () => {

            members.forEach(item => {

                toggleLayer(item, false);

            });

        });


        actions.append(enable, disable);

        content.prepend(actions);


        members.forEach(item => {

            item.checkbox.addEventListener(

                "change",

                updateBadge

            );

            const observer =

                new MutationObserver(updateBadge);

            observer.observe(item.status, {

                childList: true,

                subtree: true,

                characterData: true

            });

        });

        updateBadge();

    });


    // ======================================
    // RESET KONFIGURASI AWAL
    // ======================================

    const resetButton =

        document.getElementById("refreshLayers");


    if (resetButton) {

        resetButton.title = "Reset tampilan peta";

        resetButton.setAttribute(

            "aria-label",

            "Reset tampilan peta"

        );


        resetButton.addEventListener("click", () => {

            const search =

                document.getElementById("searchLayer");

            if (search) {

                search.value = "";

                search.dispatchEvent(

                    new Event("input")

                );

            }


            layers.forEach(item => {

                toggleLayer(

                    item,

                    item.config.visible

                );

                if (item.publicTools) {

                    item.publicTools.slider.value = "100";

                    item.publicTools.opacityValue.textContent =
                        "100%";

                    applyOpacity(item, 1);

                }

            });


            groups.forEach(group => {

                const firstLayer =

                    [...layers.values()].find(item =>

                        group.contains(item.row)

                    );

                group.open =

                    firstLayer?.config.group ===
                    "Trans Jatim Koridor I";

            });


            const route =
                layers.get("rute-koridor");

            if (route?.layer) {

                zoomLayer(route);

            } else {

                map.setView(

                    [-7.345, 112.690],

                    10

                );

            }

            map.closePopup();

        });

    }

    console.log(

        "Public Layer Tools berhasil diaktifkan."

    );

})();