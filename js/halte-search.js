(() => {

    "use strict";

    const layers = window.TJ_PUBLIC_LAYERS;

    const panel =
        document.getElementById("tab-layer");

    if (!layers || !panel) return;


    const box = document.createElement("div");

    box.className = "tj-search-box";


    const input = document.createElement("input");

    input.type = "search";

    input.placeholder = "Cari nama halte...";

    input.setAttribute(

        "aria-label",

        "Cari nama halte"

    );


    const results =
        document.createElement("div");

    results.className = "tj-search-results";

    results.hidden = true;


    box.append(input, results);

    panel.prepend(box);


    input.addEventListener("input", () => {

        const keyword =
            input.value.toLowerCase().trim();

        results.replaceChildren();

        if (!keyword) {

            results.hidden = true;

            return;

        }

        results.hidden = false;

        let found = 0;

        [

            "halte-observasi",

            "halte-non-observasi"

        ].forEach(id => {

            const item = layers.get(id);

            if (!item?.layer) return;

            item.layer.eachLayer(marker => {

                const props =

                    marker.feature?.properties || {};

                const name =
                    String(props.NAMA || "");

                const location =
                    String(props.WILAYAH || "");

                const address =
                    String(props.ALAMAT || "");

                const text =

                    (name + " " +

                    location + " " +

                    address).toLowerCase();

                if (!text.includes(keyword)) {

                    return;

                }

                found++;

                const button =
                    document.createElement("button");

                button.type = "button";

                button.textContent =

                    name + " — " + location;


                button.addEventListener("click", () => {

                    if (!item.checkbox.checked) {

                        item.checkbox.checked = true;

                        item.checkbox.dispatchEvent(

                            new Event("change")

                        );

                    }

                    if (window.innerWidth <= 768) {

                        document.getElementById(

                            "closePanel"

                        )?.click();

                    }

                    map.setView(

                        marker.getLatLng(),

                        16

                    );

                    window.TJ_OPEN_FEATURE?.(

                        item,

                        marker

                    );

                    input.value = name;

                    results.hidden = true;

                });

                results.append(button);

            });

        });


        if (!found) {

            results.textContent =

                "Halte belum ditemukan atau masih dimuat.";

        }

    });


    document.addEventListener("click", event => {

        if (!box.contains(event.target)) {

            results.hidden = true;

        }

    });

})();