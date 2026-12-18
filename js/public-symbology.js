/* =========================================
   WEBGIS TRANS JATIM
   PUBLIC SYMBOLOGY
========================================= */

window.TJ_SYM = (() => {

    "use strict";

    // PENGGUNAAN LAHAN

    const landuse = {

        "Permukiman": "#FE9318",

        "Ruang Terbuka Hijau": "#36470E",

        "Badan Jalan": "#F2392B",

        "Industri dan Pergudangan": "#7E0F00",

        "Perdagangan dan Jasa": "#FF6059",

        "Lahan Kosong": "#E8D9B7",

        "Peribadatan": "#B446AA",

        "Pendidikan dan Pembelajaran": "#98288E",

        "Tegalan": "#C9D253",

        "Pemerintahan dan Perkantoran": "#ABABAB",

        "Badan Air": "#A9E1F4",

        "Semak Belukar": "#94B867",

        "Kebudayaan dan Rekreasi": "#FFB6FE",

        "Transportasi": "#E04F0D",

        "Kesehatan": "#CF61C4",

        "Pemakaman": "#2AFD27",

        "Instalasi": "#EBC26C",

        "Ruang Terbuka Non Hijau": "#007B7C",

        "Penggaraman": "#BFA78C"

    };


    // JARINGAN JALAN

    const roads = {

        "Jalan Arteri": {
            color: "#FF6B12",
            weight: 4
        },

        "Jalan Kolektor": {
            color: "#FDA11A",
            weight: 2.6
        },

        "Jalan Tol": {
            color: "#FA280B",
            weight: 4.5
        },

        "Tanpa Keterangan": {
            color: "#94A3B8",
            weight: 1.5
        }

    };


    // SIMBOL TITIK

    const points = {

        "halte-observasi": {
            icon: "bus-front",
            color: "#F97316",
            size: 34
        },

        "halte-non-observasi": {
            icon: "bus-front",
            color: "#1677FF",
            size: 24
        },

        "terminal": {
            icon: "bus",
            color: "#7C3AED",
            size: 30
        },

        "stasiun": {
            icon: "train-front",
            color: "#0891B2",
            size: 30
        },

        "konektivitas": {
            icon: "arrow-left-right",
            color: "#16A34A",
            size: 27
        },

        "pusat-aktivitas": {
            icon: "map-pin",
            color: "#DB2777",
            size: 28
        }

    };


    // MEMBACA KATEGORI

    function category(config, feature) {

        const p = feature?.properties || {};

        if (config.id === "jalan") {

            const value =
                String(p.REMARK || "").trim();

            return Object.hasOwn(roads, value)
                ? value
                : "Tanpa Keterangan";

        }

        if (config.id === "gunlah") {

            const value =
                String(p.GUNA_LHN || "").trim();

            return Object.hasOwn(landuse, value)
                ? value
                : "Lainnya";

        }

        return config.name;

    }


    // STYLE SETIAP FITUR

    function style(config, feature) {

        const name = category(config, feature);

        const base = {

            color: config.color,

            fillColor: config.color,

            weight: config.weight ?? 2,

            opacity: config.opacity ?? 1,

            fillOpacity: config.fillOpacity ?? 0.3,

            dashArray: config.dashArray || null,

            lineCap: "round",

            lineJoin: "round"

        };


        if (config.id === "jalan") {

            return {

                ...base,

                ...roads[name]

            };

        }


        if (config.id === "gunlah") {

            return {

                ...base,

                color: "#FFFFFF",

                fillColor: landuse[name] || "#CBD5E1",

                weight: 0.5,

                opacity: 0.65,

                fillOpacity: 0.72

            };

        }


        if (config.id === "rel") {

            return {

                ...base,

                color: "#222831",

                weight: 3,

                dashArray: "8 4"

            };

        }


        if (config.id === "rute-koridor") {

            return {

                ...base,

                color: "#E11D48",

                weight: 5,

                opacity: 1

            };

        }


        if (config.id === "jangkauan") {

            return {

                ...base,

                color: "#0284C7",

                fillColor: "#38BDF8",

                weight: 1.5,

                dashArray: "5 4",

                fillOpacity: 0.20

            };

        }


        if (config.id.startsWith("garis-kec")) {

            return {

                ...base,

                color: "#64748B",

                weight: 1,

                opacity: 0.7,

                dashArray: "5 5"

            };

        }


        if (config.id.startsWith("garis-")) {

            return {

                ...base,

                color: "#334155",

                weight: 1.8,

                opacity: 0.85,

                dashArray: "10 4 2 4"

            };

        }

        return base;

    }


    // SIMBOL LEGENDA

    function legend(config, features) {

        if (config.id === "jalan" ||
            config.id === "gunlah") {

            const categories = new Map();

            features.forEach(feature => {

                const name =
                    category(config, feature);

                if (!categories.has(name)) {

                    const s = style(config, feature);

                    categories.set(name, {

                        name,

                        color: config.id === "gunlah"

                            ? s.fillColor

                            : s.color,

                        type: config.type,

                        weight: s.weight,

                        count: 0

                    });

                }

                categories.get(name).count++;

            });

            return [...categories.values()]

                .sort((a, b) =>

                    a.name.localeCompare(b.name, "id")

                );

        }

        const s = style(config, {});

        return [{

            name: config.name,

            type: config.type,

            color: config.type === "polygon"

                ? s.fillColor

                : s.color,

            dashArray: s.dashArray,

            weight: s.weight,

            count: features.length

        }];

    }


    return {

        style,

        category,

        legend,

        landuse,

        roads,

        points

    };

})();