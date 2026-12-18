(() => {
    function renderLegend() {

        const container =
            document.getElementById("legendList");

        const layers =
            window.TJ_PUBLIC_LAYERS;

        if (!container || !layers) return;

        container.classList.add("tj-public-legend");

        container.replaceChildren();

        let total = 0;

        layers.forEach(item => {
            if (!item.visible || !item.layer) return;

            total++;

            const config = item.config;
            const title = config.name || config.label || config.id;

            const group = document.createElement("div");
            group.className = "tj-legend-group";

            const heading = document.createElement("h4");
            heading.textContent = title;
            group.appendChild(heading);

            const symbols = new Map();

            item.layer.eachLayer(feature => {
                const properties = feature.feature?.properties || {};
                const geometry = feature.feature?.geometry?.type || "";
                const options = feature.options || {};

                const category =
                    properties.GUNA_LHN ||
                    properties.REMARK ||
                    title;

                const color =
                    options.fillColor ||
                    options.color ||
                    config.color ||
                    "#1677ff";

                const key = `${category}|${color}|${geometry}`;

                if (!symbols.has(key)) {
                    symbols.set(key, {
                        category,
                        color,
                        geometry,
                        icon: options.icon
                    });
                }
            });

            symbols.forEach(symbol => {
                const row = document.createElement("div");
                row.className = "tj-legend-row";

                const swatch = document.createElement("span");
                swatch.className = "tj-legend-symbol";

                if (symbol.geometry.includes("Point")) {
                    swatch.classList.add("point");
                    swatch.style.backgroundColor = symbol.color;

                    if (symbol.icon?.createIcon) {
                        const icon = symbol.icon.createIcon();

                        icon.removeAttribute("id");
                        icon.style.margin = "0";
                        icon.style.position = "static";

                        swatch.replaceChildren(icon);
                        swatch.classList.add("custom-icon");
                    }
                } else if (symbol.geometry.includes("Line")) {
                    swatch.classList.add("line");
                    swatch.style.backgroundColor = symbol.color;
                } else {
                    swatch.classList.add("polygon");
                    swatch.style.backgroundColor = symbol.color;
                }

                const label = document.createElement("span");
                label.textContent = symbol.category;

                row.append(swatch, label);
                group.appendChild(row);
            });

            container.appendChild(group);
        });

        if (!total) {
            const message = document.createElement("p");
            message.textContent = "Belum ada layer aktif.";
            container.appendChild(message);
        }

        window.lucide?.createIcons();
    }

    let timer;

    function scheduleLegend() {
        clearTimeout(timer);
        timer = setTimeout(renderLegend, 150);
    }

    window.TJ_UPDATE_LEGEND = scheduleLegend;

    document.addEventListener("change", scheduleLegend);

    if (typeof map !== "undefined") {
        map.on("layeradd layerremove", scheduleLegend);
    }

    document.addEventListener("DOMContentLoaded", scheduleLegend);

    scheduleLegend();
})();