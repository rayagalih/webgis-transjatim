// =================================
// TOOLBAR PETA
// =================================


// ZOOM IN

document.getElementById("zoomIn")

    .addEventListener("click", () => {

        map.zoomIn();

    });


// ZOOM OUT

document.getElementById("zoomOut")

    .addEventListener("click", () => {

        map.zoomOut();

    });


// KEMBALI KE WILAYAH STUDI

document.getElementById("homeMap")

    .addEventListener("click", () => {

        resetMapView();

    });


// =================================
// FULLSCREEN
// =================================

const fullscreenButton =
    document.getElementById("fullscreenMap");

const mapWorkspace =
    document.getElementById("mapWorkspace");


fullscreenButton.addEventListener(

    "click",

    async function () {

        try {

            if (!document.fullscreenElement) {

                await mapWorkspace.requestFullscreen();

            } else {

                await document.exitFullscreen();

            }

        } catch (error) {

            console.error(error);

            alert(
                "Mode layar penuh tidak tersedia."
            );

        }

    }

);


// PERUBAHAN IKON FULLSCREEN

document.addEventListener(

    "fullscreenchange",

    function () {

        const isFullscreen =
            Boolean(document.fullscreenElement);

        fullscreenButton.innerHTML =

            isFullscreen

            ? '<i data-lucide="minimize"></i>'

            : '<i data-lucide="maximize"></i>';


        fullscreenButton.title =

            isFullscreen

            ? "Keluar layar penuh"

            : "Layar penuh";


        if (window.lucide) {

            lucide.createIcons();

        }


        setTimeout(() => {

            map.invalidateSize();

        }, 200);

    }

);