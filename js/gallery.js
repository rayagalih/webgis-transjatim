// ===========================================
// WEBGIS TRANS JATIM KORIDOR I
// GALERI MULTIMEDIA INTERAKTIF
// ===========================================

(() => {

    "use strict";


    // =======================================
    // KONFIGURASI API
    // =======================================

    const API_URL =
        "https://script.google.com/macros/s/AKfycbzFy2ewwrxt-j-wv3Uw7NmuvJ2ynw9bLiiy3RGmjlq9dlroP6_oWQdoPGNb5U6RKgdPTA/exec";

    const PAGE_SIZE = 6;


    // =======================================
    // DATABASE GALERI
    // =======================================

    let allMedia = [];

    let filteredMedia = [];

    let visibleCount = PAGE_SIZE;

    let currentIndex = 0;


    // =======================================
    // ELEMEN HTML
    // =======================================

    const get = id =>
        document.getElementById(id);

    const grid = get("galleryGrid");

    if (!grid) return;

    const loading = get("galleryLoading");

    const empty = get("galleryEmpty");

    const emptyTitle = get("galleryEmptyTitle");

    const emptyText = get("galleryEmptyText");

    const retry = get("galleryRetry");

    const result = get("galleryResult");

    const moreButton = get("galleryLoadMore");

    const locationFilter = get("galleryLocation");

    const categoryFilter = get("galleryCategory");

    const mediaFilter = get("galleryMedia");

    const resetButton = get("galleryReset");

    const lightbox = get("galleryLightbox");

    const viewer = get("galleryViewer");


    // =======================================
    // FUNGSI MEMBUAT ELEMEN
    // =======================================

    function el(tag, text, className) {

        const element =
            document.createElement(tag);

        if (text !== null && text !== undefined) {

            element.textContent = text;

        }

        if (className) {

            element.className = className;

        }

        return element;

    }


    function icon(name) {

        const element =
            document.createElement("i");

        element.setAttribute(
            "data-lucide",
            name
        );

        return element;

    }


    function refreshIcons() {

        if (window.lucide) {

            window.lucide.createIcons();

        }

    }


    // =======================================
    // VALIDASI URL
    // =======================================

    function safeURL(value) {

        if (!value) return "";

        try {

            const url = new URL(value);

            if (url.protocol !== "https:") {

                return "";

            }

            return url.href;

        } catch {

            return "";

        }

    }


    function isDrivePreview(value) {

        try {

            const url = new URL(value);

            return (

                url.protocol === "https:" &&

                url.hostname === "drive.google.com" &&

                /^\/file\/d\/[a-zA-Z0-9_-]+\/preview$/
                    .test(url.pathname)

            );

        } catch {

            return false;

        }

    }


    // =======================================
    // MEMUAT GOOGLE SHEETS
    // =======================================


    const cacheKey = "transjatim.gallery.v1:" + API_URL;
    const backupURL = new URL("../data/dokumentasi.json", document.currentScript?.src || new URL("js/gallery.js", document.baseURI));
    const notice = document.createElement("div");
    notice.setAttribute("role", "status");
    notice.style.cssText = "font-size:14px;color:#175067;margin:8px 0";
    result.after(notice);
    let busy = false;

    function parseGallery(json) {
        if (json?.success !== true || !Array.isArray(json.data)) throw Error("Respons galeri tidak valid");
        const data = json.data.filter(x => x?.id && safeURL(x.media)).map(x =>
            Object.fromEntries(["id","idHalte","namaHalte","jenisMedia","kategori","judul","tanggal","media","thumbnail","preview","deskripsi"].map(k => [k,String(x[k] ?? "")]))
        );
        if (!data.length) throw Error("Tidak ada media valid");
        return {success:true, savedAt: Number(json.savedAt) || 0, data};
    }

    async function requestGallery(url, ms) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), ms);
        try {
            const r = await fetch(url, {cache:"no-store", signal:ctrl.signal});
            if (!r.ok) throw Object.assign(Error("HTTP " + r.status), {status:r.status});
            return parseGallery(await r.json());
        } finally { clearTimeout(timer); }
    }

    async function getGallery() {
        let cached, backup;
        try {
            cached = parseGallery(JSON.parse(localStorage.getItem(cacheKey)));
        } catch {}
        for (let n=0; n<4; n++) {
            if (n) {
                result.textContent = "Mencoba kembali (" + n + "/3)…";
                await new Promise(done => setTimeout(done, 1000 * 2 ** (n-1)));
            }
            try {
                const live = await requestGallery(API_URL, 12000);
                live.savedAt = Date.now();
                try { localStorage.setItem(cacheKey, JSON.stringify(live)); } catch {}
                return {payload:live, source:"live"};
            } catch (e) {
                console.warn("Galeri gagal mengambil data", e);
                if (!n) {
                    try { backup = await requestGallery(backupURL, 5000); } catch(e) { console.warn("Cadangan tidak tersedia", e); }
                    if (cached && (!backup || cached.savedAt >= backup.savedAt)) return {payload:cached, source:"cache browser"};
                    if (backup) return {payload:backup, source:"cadangan JSON"};
                    
                }
                if ( [400,401,403,404,429].includes(e.status)) break;
            }
        }
        throw Error("Semua sumber galeri gagal");
    }

    async function loadGallery() {
        if (busy) return;
        busy = true;
        notice.replaceChildren();
        loading.hidden = false;

        empty.hidden = true;

        retry.hidden = true;

        moreButton.hidden = true;

        grid.replaceChildren();

        result.textContent =
            "Memuat dokumentasi...";


        try {
            const {payload,source} = await getGallery();
            if (source !== "live") {
                notice.textContent = "Menampilkan data dari " + source +
                    (payload.savedAt ? " (" + new Date(payload.savedAt).toLocaleString("id-ID") + ")" : "") + ". ";
                const btn = document.createElement("button");
                btn.type = "button";
                btn.textContent = "Coba data terbaru";
                btn.onclick = loadGallery;
                notice.append(btn);
            } else if (new URLSearchParams(location.search).get("cadangan") === "1") {
                const link = document.createElement("a");
                link.download = "dokumentasi.json";
                link.textContent = "Unduh dokumentasi.json (" + payload.data.length + " media)";
                link.href = URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:"application/json"}));
                notice.append(link);
            }
            allMedia = payload.data.slice();
            for (let i=allMedia.length-1; i>0; i--) {
                const j = Math.floor(Math.random()*(i+1));
                [allMedia[i],allMedia[j]] = [allMedia[j],allMedia[i]];
            }
            console.log("Galeri", source, allMedia.length);
           updateStatistics();

createCategoryOptions();

const requestedLocation =

    new URLSearchParams(

        window.location.search

    ).get("halte");


if (

    requestedLocation &&

    ["OBS_01", "OBS_02", "OBS_03"]

        .includes(requestedLocation)

) {

    locationFilter.value = requestedLocation;

    categoryFilter.value = "";

    mediaFilter.value = "";

}

applyFilters();


if (

    requestedLocation &&

    window.location.hash === "#dokumentasi"

) {

    document.getElementById("dokumentasi")

        ?.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

}

        } catch (error) {

            console.error(

                "Galeri Trans Jatim:",

                error

            );

            empty.hidden = false;

            retry.hidden = false;

            emptyTitle.textContent =
                "Dokumentasi gagal dimuat";

            emptyText.textContent =
                "Periksa koneksi internet atau akses API Google Apps Script.";

            result.textContent =
                "Database belum dapat diakses.";

        } finally {

            busy = false;

            loading.hidden = true;

            refreshIcons();

        }

    }


    // =======================================
    // STATISTIK OTOMATIS
    // =======================================

    function updateStatistics() {

        const photos = allMedia.filter(

            item => item.jenisMedia === "Foto"

        );

        const videos = allMedia.filter(

            item => item.jenisMedia === "Video"

        );

        const locations = new Set(

            allMedia

                .map(item => item.idHalte)

                .filter(id =>

                    id && id.startsWith("OBS_")

                )

        );

        get("galleryTotal").textContent =
            allMedia.length;

        get("galleryPhotos").textContent =
            photos.length;

        get("galleryVideos").textContent =
            videos.length;

        get("galleryLocations").textContent =
            locations.size;

    }


    // =======================================
    // KATEGORI OTOMATIS
    // =======================================

    function createCategoryOptions() {

        const categories = [

            ...new Set(

                allMedia

                    .map(item => item.kategori)

                    .filter(Boolean)

            )

        ].sort((a, b) =>

            a.localeCompare(b, "id")

        );

        categoryFilter.replaceChildren();

        categoryFilter.add(

            new Option(
                "Semua Kategori",
                ""
            )

        );

        categories.forEach(category => {

            categoryFilter.add(

                new Option(
                    category,
                    category
                )

            );

        });

    }


    // =======================================
    // FILTER DOKUMENTASI
    // =======================================

    function applyFilters() {

        const location = locationFilter.value;

        const category = categoryFilter.value;

        const media = mediaFilter.value;

        filteredMedia = allMedia.filter(item => {

            const locationMatch =

                !location ||

                item.idHalte === location;

            const categoryMatch =

                !category ||

                item.kategori === category;

            const mediaMatch =

                !media ||

                item.jenisMedia === media;

            return (

                locationMatch &&

                categoryMatch &&

                mediaMatch

            );

        });

        visibleCount = PAGE_SIZE;

        renderGallery();

    }


    // =======================================
    // TAMPILAN GAMBAR CADANGAN
    // =======================================

    function createFallback(item) {

        const box = el(

            "div",

            null,

            "tj-image-fallback"

        );

        let iconName = "image";

        if (item.jenisMedia === "Video") {

            iconName = "video";

        }

        if (item.jenisMedia === "Instagram") {

            iconName = "instagram";

        }

        box.append(

            icon(iconName),

            el(

                "span",

                item.jenisMedia === "Instagram"

                    ? "Publikasi Instagram"

                    : "Buka dokumentasi"

            )

        );

        return box;

    }


    // =======================================
    // MEMBUAT KARTU DOKUMENTASI
    // =======================================

    function createCard(item, index) {

        const card = el(

            "button",

            null,

            "tj-gallery-card"

        );

        card.type = "button";

        const imageBox = el(

            "div",

            null,

            "tj-gallery-image"

        );

        const thumbnail =
            safeURL(item.thumbnail);

        if (thumbnail) {

            const image =
                document.createElement("img");

            image.alt =
                item.judul || "Dokumentasi";

            image.loading = "lazy";

            image.decoding = "async";

            image.referrerPolicy = "no-referrer";

            image.onerror = () => {

                image.replaceWith(

                    createFallback(item)

                );

                refreshIcons();

            };

            image.src = thumbnail;

            imageBox.append(image);

        } else {

            imageBox.append(

                createFallback(item)

            );

        }


        // OVERLAY

        const overlay = el(

            "div",

            null,

            "tj-gallery-overlay"

        );

        let overlayIcon = "expand";

        if (item.jenisMedia === "Video") {

            overlayIcon = "play";

            overlay.classList.add("is-video");

        }

        if (item.jenisMedia === "Instagram") {

            overlayIcon = "external-link";

        }

        overlay.append(

            icon(overlayIcon)

        );


        // BADGE MEDIA

        const badge = el(

            "span",

            null,

            "tj-media-badge"

        );

        const mediaIcons = {

            Foto: "camera",

            Video: "video",

            Instagram: "instagram"

        };

        badge.append(

            icon(

                mediaIcons[item.jenisMedia] ||
                "image"

            ),

            document.createTextNode(

                item.jenisMedia || "Media"

            )

        );

        imageBox.append(overlay, badge);


        // ISI KARTU

        const content = el(

            "div",

            null,

            "tj-gallery-content"

        );

        const category = el(

            "span",

            item.kategori || "Dokumentasi Umum",

            "tj-gallery-category"

        );

        const title = el(

            "h3",

            item.judul || "Dokumentasi Lapangan"

        );

        const location = el(

            "div",

            null,

            "tj-gallery-location"

        );

        location.append(

            icon("map-pin"),

            el(

                "span",

                item.namaHalte ||
                "Trans Jatim Koridor I"

            )

        );

        const date = el(

            "span",

            item.tanggal || "Tanggal belum tersedia",

            "tj-gallery-date"

        );

        content.append(

            category,

            title,

            location,

            date

        );

        card.append(imageBox, content);

        card.addEventListener(

            "click",

            () => openLightbox(index)

        );

        return card;

    }


    // =======================================
    // MENAMPILKAN GALERI
    // =======================================

    function renderGallery() {

        grid.replaceChildren();

        empty.hidden = true;

        retry.hidden = true;

        const data = filteredMedia.slice(

            0,

            visibleCount

        );

        result.textContent =

            "Menampilkan " +

            data.length +

            " dari " +

            filteredMedia.length +

            " dokumentasi";

        if (!data.length) {

            empty.hidden = false;

            moreButton.hidden = true;

            emptyTitle.textContent =
                "Dokumentasi tidak ditemukan";

            emptyText.textContent =
                "Silakan pilih lokasi atau kategori lainnya.";

            return;

        }

        const fragment =
            document.createDocumentFragment();

        data.forEach((item, index) => {

            fragment.append(

                createCard(item, index)

            );

        });

        grid.append(fragment);

        moreButton.hidden =

            visibleCount >= filteredMedia.length;

        refreshIcons();

    }


    // =======================================
    // GOOGLE DRIVE PREVIEW
    // =======================================

    function showDrivePreview(item) {

        viewer.replaceChildren();

        if (!isDrivePreview(item.preview)) {

            viewer.append(

                createFallback(item)

            );

            refreshIcons();

            return;

        }

        const frame =
            document.createElement("iframe");

        frame.src = item.preview;

        frame.title =
            item.judul || "Dokumentasi";

        frame.allow =
            "autoplay; fullscreen";

        frame.allowFullscreen = true;

        viewer.append(frame);

    }


    // =======================================
    // LIGHTBOX FOTO DAN VIDEO
    // =======================================

    function openLightbox(index) {

        if (!filteredMedia.length) {

            return;

        }

        currentIndex = index;

        const item =
            filteredMedia[currentIndex];

        if (!item) return;

        viewer.replaceChildren();


        // FOTO

        if (item.jenisMedia === "Foto") {

            const image =
                document.createElement("img");

            image.alt =
                item.judul || "Dokumentasi";

            image.referrerPolicy = "no-referrer";

            let imageURL =
                safeURL(item.thumbnail);

            if (imageURL) {

                const url = new URL(imageURL);

                if (

                    url.hostname ===
                    "drive.google.com"

                ) {

                    url.searchParams.set(

                        "sz",

                        "w1800"

                    );

                }

                imageURL = url.href;

                image.onerror = () => {

                    if (viewer.contains(image)) {

                        showDrivePreview(item);

                    }

                };

                image.src = imageURL;

                viewer.append(image);

            } else {

                showDrivePreview(item);

            }

        }


        // VIDEO

        else if (item.jenisMedia === "Video") {

            showDrivePreview(item);

        }


        // INSTAGRAM

        else if (item.jenisMedia === "Instagram") {

            const box = el(

                "div",

                null,

                "tj-instagram-view"

            );

            const title = el(

                "h3",

                item.judul || "Publikasi Instagram"

            );

            const link = el(

                "a",

                "Lihat di Instagram"

            );

            link.href = safeURL(item.media);

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            box.append(title, link);

            viewer.append(box);

        }


        // INFORMASI MEDIA

        get("galleryModalCategory").textContent =

            item.kategori || "Dokumentasi";

        get("galleryModalTitle").textContent =

            item.judul || "Dokumentasi Lapangan";

        get("galleryModalLocation").textContent =

            item.namaHalte || "Trans Jatim Koridor I";

        get("galleryModalDescription").textContent =

            item.deskripsi || "";

        get("galleryModalDate").textContent =

            item.tanggal || "";

        get("galleryModalCounter").textContent =

            (currentIndex + 1) +

            " / " +

            filteredMedia.length;

        get("galleryOriginal").href =
            safeURL(item.media);

        get("galleryPrev").hidden =
            filteredMedia.length <= 1;

        get("galleryNext").hidden =
            filteredMedia.length <= 1;

        if (!lightbox.open) {

            lightbox.showModal();

        }

        lightbox.scrollTop = 0;

        refreshIcons();

    }


    // =======================================
    // NAVIGASI GALERI
    // =======================================

    function nextMedia() {

        if (!filteredMedia.length) return;

        const next =

            (currentIndex + 1) %

            filteredMedia.length;

        openLightbox(next);

    }


    function previousMedia() {

        if (!filteredMedia.length) return;

        const previous =

            (

                currentIndex -

                1 +

                filteredMedia.length

            ) % filteredMedia.length;

        openLightbox(previous);

    }


    // =======================================
    // EVENT LISTENER
    // =======================================

    locationFilter.addEventListener(

        "change",

        applyFilters

    );

    categoryFilter.addEventListener(

        "change",

        applyFilters

    );

    mediaFilter.addEventListener(

        "change",

        applyFilters

    );


    resetButton.addEventListener("click", () => {

        locationFilter.value = "";

        categoryFilter.value = "";

        mediaFilter.value = "";

        applyFilters();

    });


    moreButton.addEventListener("click", () => {

        visibleCount += PAGE_SIZE;

        renderGallery();

    });


    get("galleryNext").addEventListener(

        "click",

        nextMedia

    );


    get("galleryPrev").addEventListener(

        "click",

        previousMedia

    );


    get("galleryClose").addEventListener(

        "click",

        () => lightbox.close()

    );


    lightbox.addEventListener("close", () => {

        viewer.replaceChildren();

    });


    lightbox.addEventListener("click", event => {

        if (event.target !== lightbox) return;

        const rect =
            lightbox.getBoundingClientRect();

        if (

            event.clientX < rect.left ||

            event.clientX > rect.right ||

            event.clientY < rect.top ||

            event.clientY > rect.bottom

        ) {

            lightbox.close();

        }

    });


    document.addEventListener("keydown", event => {

        if (!lightbox.open) return;

        if (event.key === "ArrowRight") {

            nextMedia();

        }

        if (event.key === "ArrowLeft") {

            previousMedia();

        }

    });


    retry.addEventListener(

        "click",

        loadGallery

    );

    // =======================================
// NAVIGASI DOKUMENTASI HALTE
// =======================================

window.openHalteGallery = function (halteId) {

    const gallery =
        document.getElementById("dokumentasi");

    if (!gallery) return;

    locationFilter.value = halteId;

    categoryFilter.value = "";

    mediaFilter.value = "";

    applyFilters();

    gallery.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

};

// =======================================
// INTEGRASI SLIDER HALTE DAN GALERI
// =======================================

const observationGalleryBtn =
    document.getElementById("observationGalleryBtn");

const halteMapLink =
    document.getElementById("halteMapLink");


if (observationGalleryBtn && halteMapLink) {

    observationGalleryBtn.addEventListener(

        "click",

        () => {

            const url = new URL(
                halteMapLink.href
            );

            const halteId =
                url.searchParams.get("halte");

            if (!halteId) {

                console.warn(
                    "ID halte tidak ditemukan."
                );

                return;

            }

            locationFilter.value = halteId;

            categoryFilter.value = "";

            mediaFilter.value = "";

            applyFilters();

            const gallery =
                document.getElementById(
                    "dokumentasi"
                );

            gallery.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    );

}

    // =======================================
    // MEMULAI GALERI
    // =======================================

    loadGallery();

})();