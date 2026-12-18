/* ======================================
   TRANS JATIM WEBGIS
   SIDEBAR NAVIGATION
====================================== */

(() => {

    "use strict";

    const sidebar =
        document.getElementById("sidebar");

    const toggle =
        document.getElementById("toggleSidebar");

    const wrapper =
        document.getElementById("mainWrapper");

    const backdrop =
        document.getElementById("sidebarBackdrop");

    if (!sidebar || !toggle || !wrapper) {
        return;
    }

    const menuItems =
        sidebar.querySelectorAll("a.menu-item");

    const mobile =
        window.matchMedia("(max-width: 768px)");

    const landingPage =
        Boolean(backdrop);

    // =================================
    // MEMBUKA DAN MENUTUP SIDEBAR
    // =================================

    function setSidebar(open) {

        sidebar.classList.toggle(
            "expanded",
            open
        );

        wrapper.classList.toggle(
            "expanded",
            open
        );

        toggle.setAttribute(
            "aria-expanded",
            String(open)
        );

        toggle.setAttribute(
            "aria-label",
            open ? "Tutup menu" : "Buka menu"
        );

        if (backdrop) {

            backdrop.classList.toggle(
                "active",
                open && mobile.matches
            );

            document.body.classList.toggle(
                "sidebar-mobile-open",
                open && mobile.matches
            );

            sidebar.inert =
                mobile.matches && !open;

        }

    }

const closeMobileSidebar =
    document.getElementById("closeMobileSidebar");

closeMobileSidebar?.addEventListener("click", () => {

    setSidebar(false);

    toggle.focus();

});

    toggle.addEventListener("click", () => {

        const open =
            sidebar.classList.contains("expanded");

        setSidebar(!open);

        if (!open && mobile.matches && backdrop) {

            sidebar.querySelector("a")?.focus();

        }

    });

    // =================================
    // MENUTUP MELALUI BACKDROP
    // =================================

    backdrop?.addEventListener("click", () => {

        setSidebar(false);

        toggle.focus();

    });

    // =================================
    // MENUTUP MELALUI ESCAPE
    // =================================

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            sidebar.classList.contains("expanded")
        ) {

            setSidebar(false);

            toggle.focus();

        }

    });

    // =================================
    // PERUBAHAN UKURAN LAYAR
    // =================================

    mobile.addEventListener("change", () => {

        setSidebar(false);

    });

    setSidebar(false);

    // Fungsi berikut khusus halaman beranda

    if (!landingPage) return;

    // =================================
    // MENU AKTIF
    // =================================

    function setActiveMenu(targetId) {

        menuItems.forEach(item => {

            const active =
                item.getAttribute("href") ===
                "#" + targetId;

            item.classList.toggle(
                "active",
                active
            );

            if (active) {

                item.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                item.removeAttribute(
                    "aria-current"
                );

            }

        });

    }

    // =================================
    // NAVIGASI INTERNAL
    // =================================

    menuItems.forEach(item => {

        item.addEventListener("click", () => {

            const href =
                item.getAttribute("href");

            if (href?.startsWith("#")) {

                setActiveMenu(
                    href.substring(1)
                );

            }

            if (mobile.matches) {

                setSidebar(false);

            }

        });

    });

    // =================================
    // SCROLLSPY
    // =================================

    const sections = [

        "beranda",
        "halte",
        "dokumentasi",
        "tentang"

    ].map(id => {

        return document.getElementById(id);

    }).filter(Boolean);

    function updateActiveSection() {

        let current = "beranda";

        const header =
            document.querySelector(".topbar");

        const offset =
            (header?.offsetHeight || 80) + 90;

        sections.forEach(section => {

            const position =
                section.getBoundingClientRect();

            if (position.top <= offset) {

                current = section.id;

            }

        });

        const bottom =
            window.scrollY + window.innerHeight;

        if (
            bottom >=
            document.documentElement.scrollHeight - 5
        ) {

            current = "tentang";

        }

        setActiveMenu(current);

    }

    let ticking = false;

    function requestUpdate() {

        if (ticking) return;

        ticking = true;

        requestAnimationFrame(() => {

            updateActiveSection();

            ticking = false;

        });

    }

    window.addEventListener(
        "scroll",
        requestUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestUpdate
    );

    window.addEventListener(
        "load",
        requestUpdate
    );

    updateActiveSection();

})();