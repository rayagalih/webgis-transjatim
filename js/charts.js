/* =====================================
   STATISTIK DATA SPASIAL
===================================== */

(() => {

    "use strict";

    const layers = window.TJ_PUBLIC_LAYERS;

    const panel =
        document.getElementById("tab-legend");

    if (!layers || !panel) return;


    const dashboard =
        document.createElement("details");

    dashboard.className = "tj-statistics";


    const title =
        document.createElement("summary");

    title.textContent = "Statistik Layer Aktif";


    const content =
        document.createElement("div");

    content.className = "tj-statistics-content";


    dashboard.append(title, content);

    panel.prepend(dashboard);


    function render() {

        content.replaceChildren();

        layers.forEach(item => {

            if (

                !item.visible ||

                !item.layer ||

                !map.hasLayer(item.layer)

            ) {

                return;

            }


            const row =
                document.createElement("div");

            row.className = "tj-stat-row";


            const name =
                document.createElement("span");

            name.textContent = item.config.name;


            const value =
                document.createElement("strong");

            value.textContent =

                item.featureCount.toLocaleString("id-ID");


            row.append(name, value);

            content.append(row);

        });

        if (!content.children.length) {

            content.textContent =

                "Belum ada layer aktif.";

        }

    }


    const legend =

        document.getElementById("legendList");


    if (legend) {

        new MutationObserver(render)

            .observe(legend, {

                childList: true,

                subtree: true

            });

    }

    render();

})();