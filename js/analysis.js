(() => {
    const panel = document.getElementById("analysisPanel");
    const toggle = document.getElementById("analysisToggle");
    const close = document.getElementById("analysisClose");
    const content = document.getElementById("analysisContent");

    if (!panel || !toggle || !close || !content) return;

    const tabs = panel.querySelectorAll("[data-analysis]");
    const cache = new Map();

    let current = "observasi";
    let requestId = 0;

    function element(tag, text, className) {
        const el = document.createElement(tag);

        if (text !== undefined) {
            el.textContent = text;
        }

        if (className) el.className = className;

        return el;
    }

    function format(value, unit = "") {
        if (value === null ||
            value === undefined ||
            value === "") {
            return "Belum tersedia";
        }

        if (unit && !/^\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+)?$/.test(String(value).trim())) return String(value);
        return String(value) + unit;
    }

    function createCard(title) {
        const card = element("div", undefined, "analysis-card");
        card.appendChild(element("h4", title));
        return card;
    }

    function addRow(card, label, value, unit = "") {
        const row = element("p");
        row.appendChild(element("strong", label + ": "));
        row.appendChild(
            document.createTextNode(format(value, unit))
        );
        card.appendChild(row);
    }

    function addMapLink(card, id) {
        if (!id) return;

        const link = element(
            "a",
            "Lihat lokasi pada peta",
            "analysis-link"
        );

        link.href = "webgis.html?halte=" +
            encodeURIComponent(id);

        card.appendChild(link);
    }

    async function loadData(type) {
        if (cache.has(type)) return cache.get(type);

        const response = await fetch(
            `data/analisis/${type}.json`
        );

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();

        cache.set(type, data);

        return data;
    }

    function number(v) {
        if (typeof v === "number") return Number.isFinite(v) ? v : null;
        if (typeof v !== "string" || !/^\d+(?:[.,]\d+)?$/.test(v.trim())) return null;
        return Number(v.trim().replace(",", "."));
    }

    function bar(card, value, max, color) {
        const n = number(value);
        if (n === null || n < 0 || !(max > 0) || n > max) return;
        const track = element("div", undefined, "analysis-bar");
        const fill = element("div");
        fill.style.width = (100 * n / max) + "%";
        if (color) fill.style.background = color;
        track.append(fill);
        card.append(track);
    }

    function renderObservasi(data) {
        const max = Math.max(0, ...data.flatMap(d => [number(d.naik), number(d.turun)]));
        data.forEach(item => {
            const card = createCard(item.nama || item.id || "Halte observasi");
            addRow(card, "Wilayah", item.wilayah);
            addRow(card, "Penumpang naik", item.naik, " orang");
            bar(card, item.naik, max);
            addRow(card, "Penumpang turun", item.turun, " orang");
            bar(card, item.turun, max, "#ef761b");
            addRow(card, "Waktu tunggu", item.waktuTunggu, " menit");
            if (item.headway != null) addRow(card, "Selang antarbus", item.headway, " menit");
            addRow(card, "Kondisi", item.kondisi);
            addRow(card, "Fasilitas", item.fasilitas);
            addRow(card, "Akses", item.akses);
            addMapLink(card, item.id);
            content.append(card);
        });
    }

    function renderPenumpang(data) {
        const card = createCard("Hasil survei");
        addRow(card, "Jumlah responden", data.responden, " orang");
        const max = number(data.skalaMaksimum);
        if (max > 0) addRow(card, "Skala maksimum", max);
        const rows = data.indikator ?? [];
        if (!Array.isArray(rows)) throw Error("indikator harus berupa daftar");
        if (!rows.length) card.append(element("p", "Indikator survei belum tersedia."));
        rows.forEach(item => {
            addRow(card, item.nama || "Indikator", item.nilai);
            bar(card, item.nilai, max);
        });
        content.append(card);
    }

    function renderProblems(data) {
        data.forEach(item => {
            const card = createCard(item.lokasi || item.id || "Lokasi kajian");
            if (typeof item.foto === "string" && item.foto.trim()) {
                const img = element("img");
                img.alt = "Dokumentasi " + (item.lokasi || "lapangan");
                img.loading = "lazy";
                img.onerror = () => img.replaceWith(element("p", "Foto tidak dapat dimuat."));
                img.src = item.foto;
                card.append(img);
            }

            addRow(card, "Permasalahan", item.masalah);
            addRow(card, "Penyebab", item.penyebab);
            addRow(card, "Dampak", item.dampak);
            addRow(card, "Rekomendasi", item.rekomendasi);

            addMapLink(card, item.id);

            content.appendChild(card);
        });
    }

    async function render(type) {
        const id = ++requestId;
        current = type;
        content.scrollTop = 0;
        panel.querySelector("h3").textContent = {
            observasi: "Aktivitas Transportasi",
            penumpang: "Pengalaman Penumpang",
            permasalahan: "Masalah dan Rekomendasi"
        }[type];

        tabs.forEach(tab => {
            tab.setAttribute("aria-pressed", String(tab.dataset.analysis === type));
            tab.classList.toggle(
                "active",
                tab.dataset.analysis === type
            );
        });

        content.textContent = "Memuat hasil kajian...";

        try {
            const data = await loadData(type);

            if (id !== requestId) return;

            content.replaceChildren();
            if (data == null || !Object.keys(data).length) {
                content.textContent = "Hasil kajian belum tersedia.";
                return;
            }
            if ((type === "penumpang") !== (!Array.isArray(data) && typeof data === "object")) {
                throw Error("Struktur data tidak sesuai");
            }

            if (type === "observasi") {
                renderObservasi(data);
            } else if (type === "penumpang") {
                renderPenumpang(data);
            } else {
                renderProblems(data);
            }

        } catch (error) {
            if (id !== requestId) return;

            content.textContent =
                "Periksa data/analisis/" + type + ".json — " +
                (error instanceof SyntaxError ? "Format JSON tidak valid." : error.message);
            cache.delete(type);

            console.error("Analisis:", error);
        }
    }

    function openPanel(type = current) {
        if (matchMedia("(max-width: 768px)").matches && !document.getElementById("mapPanel")?.classList.contains("hidden")) document.getElementById("closePanel")?.click();
        panel.hidden = false;
        toggle.setAttribute("aria-expanded", "true");
        render(type);
    }

    function closePanel() {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", () => {
        if (panel.hidden) {
            openPanel();
        } else {
            closePanel();
        }
    });

    close.addEventListener("click", closePanel);

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            render(tab.dataset.analysis);
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closePanel();
    });

    document.getElementById("openPanel")?.addEventListener("click",()=>{if(matchMedia("(max-width: 768px)").matches)closePanel()});
    window.TJ_OPEN_ANALYSIS = openPanel;

    const menu = new URLSearchParams(
        window.location.search
    ).get("menu");

    const menuMapping = {
        activity: "observasi",
        experience: "penumpang",
        problems: "permasalahan"
    };

    if (Object.hasOwn(menuMapping, menu)) {
        openPanel(menuMapping[menu]);
    }

    window.lucide?.createIcons();
})();