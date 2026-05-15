/* =========================================
                STICKY HEADER
========================================= */

const stickyHeader =
    document.getElementById("stickyHeader");

let lastScrollTop = 0;

let hideTimeout;

let isHovering = false;


function showHeader() {

    stickyHeader.classList.add("show");
}


function hideHeader() {

    if (!isHovering) {

        stickyHeader.classList.remove("show");
    }
}


/* =========================================
                SCROLL
========================================= */

window.addEventListener("scroll", () => {

    let currentScroll =
        window.pageYOffset ||
        document.documentElement.scrollTop;


    if (currentScroll <= 100) {

        hideHeader();
    }

    else if (currentScroll < lastScrollTop) {

        showHeader();
    }

    else {

        hideHeader();
    }


    clearTimeout(hideTimeout);

    hideTimeout = setTimeout(() => {

        hideHeader();

    }, 2500);


    lastScrollTop =
        currentScroll <= 0
            ? 0
            : currentScroll;

});


/* =========================================
                HOVER
========================================= */

stickyHeader.addEventListener("mouseenter", () => {

    isHovering = true;

    showHeader();
});


stickyHeader.addEventListener("mouseleave", () => {

    isHovering = false;

    hideHeader();
});


/* =========================================
        MOBILE MENU
========================================= */

const mainMenuBtn =
    document.getElementById("mainMenuBtn");

const stickyMenuBtn =
    document.getElementById("stickyMenuBtn");


const mainNavMenu =
    document.getElementById("mainNavMenu");

const stickyNavMenu =
    document.getElementById("stickyNavMenu");


/*
=========================================
    MAIN MENU
=========================================
*/

mainMenuBtn.addEventListener("click", () => {

    mainNavMenu.classList.toggle("active");

});


/*
=========================================
    STICKY MENU
=========================================
*/

stickyMenuBtn.addEventListener("click", () => {

    stickyNavMenu.classList.toggle("active");

});


/*
=========================================
    CLOSE MENU ON SCROLL
=========================================
*/

window.addEventListener("scroll", () => {

    if (window.innerWidth <= 800) {

        mainNavMenu.classList.remove("active");

        stickyNavMenu.classList.remove("active");

    }

});


// ====================================
//         HERO SECTION
// ====================================


const images = [

    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",
    "./assets/images/Frame-1.jpg",

];


/*
========================================
        ELEMENTS
========================================
*/

const mainImage =
    document.getElementById("mainImage");

const prevBtn =
    document.querySelector(".prev-btn");

const nextBtn =
    document.querySelector(".next-btn");

const zoomPreview =
    document.getElementById("zoomPreview");

const thumbnailList =
    document.getElementById("thumbnailList");


let currentIndex = 0;


/*
========================================
        CREATE THUMBNAILS
========================================
*/

images.forEach((image, index) => {

    const thumbnail =
        document.createElement("img");

    thumbnail.src = image;

    thumbnail.classList.add("thumbnail");

    if (index === 0) {

        thumbnail.classList.add("active");

    }

    thumbnail.addEventListener("click", () => {

        updateImage(index);

    });

    thumbnailList.appendChild(thumbnail);

});


/*
========================================
        GET THUMBNAILS
========================================
*/

const thumbnails =
    document.querySelectorAll(".thumbnail");


/*
========================================
        UPDATE IMAGE
========================================
*/

function updateImage(index) {

    currentIndex = index;

    mainImage.src = images[index];


    thumbnails.forEach(thumb => {

        thumb.classList.remove("active");

    });


    thumbnails[index].classList.add("active");


    /*
    -----------------------------------
        AUTO SCROLL THUMBNAILS
    -----------------------------------
    */

    scrollThumbnailIntoView();

}

/*
========================================
        AUTO THUMBNAIL SCROLL
========================================
*/

function scrollThumbnailIntoView() {

    thumbnails[currentIndex].scrollIntoView({

        behavior: "smooth",

        inline: "center",

        block: "nearest"

    });

}


/*
========================================
        NEXT BUTTON
========================================
*/

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    updateImage(currentIndex);

});


/*
========================================
        PREV BUTTON
========================================
*/

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    updateImage(currentIndex);

});


/*
========================================
        IMAGE ZOOM
========================================
*/

mainImage.addEventListener("mousemove", (e) => {

    /*
        Disable zoom on mobile
    */

    if (window.innerWidth <= 800) return;


    zoomPreview.style.display = "block";


    const rect =
        mainImage.getBoundingClientRect();


    const x =
        ((e.clientX - rect.left) / rect.width) * 100;

    const y =
        ((e.clientY - rect.top) / rect.height) * 100;


    zoomPreview.style.backgroundImage =
        `url(${mainImage.src})`;

    zoomPreview.style.backgroundSize =
        "200%";

    zoomPreview.style.backgroundPosition =
        `${x}% ${y}%`;

});


mainImage.addEventListener("mouseleave", () => {

    zoomPreview.style.display = "none";

});


/* =================================================================================
                                FAQ SECTION
================================================================================= */

const faqItems = document.querySelectorAll(".faq-item");


faqItems.forEach((item) => {

    const question = item.querySelector(".faq-question");


    question.addEventListener("click", () => {

        /*
        -----------------------------------------
            CLOSE OTHER FAQ
        -----------------------------------------
        */

        faqItems.forEach((faq) => {

            if (faq !== item) {

                faq.classList.remove("active");

            }

        });


        /*
        -----------------------------------------
            TOGGLE CURRENT FAQ
        -----------------------------------------
        */

        item.classList.toggle("active");

    });

});


/* =================================================================================
                    APPLICATION SECTION SLIDER
================================================================================= */

const applicationTrack =
    document.getElementById("applicationTrack");

const nextApplication =
    document.querySelector(".next-application");

const prevApplication =
    document.querySelector(".prev-application");

const applicationCards =
    document.querySelectorAll(".application-card");


let applicationIndex = 0;


/* =========================================
        GET VISIBLE CARDS
========================================= */

function getVisibleCards() {

    if (window.innerWidth <= 800) {

        return 1;
    }

    else if (window.innerWidth <= 1080) {

        return 2;
    }

    return 3;
}


/* =========================================
        ACTIVE CARD
========================================= */

function updateActiveCard() {

    applicationCards.forEach((card) => {

        card.classList.remove("active");

    });


    if (applicationCards[applicationIndex]) {

        applicationCards[applicationIndex]
            .classList.add("active");

    }

}


/* =========================================
        UPDATE SLIDER
========================================= */

function updateApplicationSlider() {

    const cardWidth =
        applicationCards[0].offsetWidth + 24;

    applicationTrack.style.transform =
        `translateX(-${applicationIndex * cardWidth}px)`;


    updateActiveCard();

}


/* =========================================
        NEXT
========================================= */

nextApplication.addEventListener("click", () => {

    const visibleCards =
        getVisibleCards();

    if (
        applicationIndex <
        applicationCards.length - visibleCards
    ) {

        applicationIndex++;
    }

    else {

        applicationIndex = 0;
    }

    updateApplicationSlider();

});


/* =========================================
        PREV
========================================= */

prevApplication.addEventListener("click", () => {

    const visibleCards =
        getVisibleCards();

    if (applicationIndex > 0) {

        applicationIndex--;
    }

    else {

        applicationIndex =
            applicationCards.length - visibleCards;
    }

    updateApplicationSlider();

});


/* =========================================
        RESIZE
========================================= */

window.addEventListener("resize", () => {

    updateApplicationSlider();

});


/* =========================================
        INITIAL LOAD
========================================= */

updateApplicationSlider();


/* =================================================================================
                    PROCESS SECTION
================================================================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =======================================================
    //      PROCESS DATA
    // =======================================================

    const processData = [

        {
            step: "Raw Material",

            title: "High-Grade Raw Material Selection",

            description:
                "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",

            features: [
                "PE100 grade material",
                "Optimal molecular weight distribution"
            ],

            image: "./assets/images/Frame-1.jpg"
        },

        {
            step: "Extrusion",

            title: "Advanced Extrusion Process",

            description:
                "Precision extrusion machinery ensures uniform pipe thickness and structural integrity.",

            features: [
                "High-pressure extrusion system",
                "Consistent wall thickness"
            ],

            image: "./assets/images/Frame-2.jpg"
        },

        {
            step: "Cooling",

            title: "Controlled Cooling Technology",

            description:
                "Advanced cooling chambers stabilize the pipe dimensions and improve durability.",

            features: [
                "Uniform cooling process",
                "Improved dimensional stability"
            ],

            image: "./assets/images/Frame-3.jpg"
        },

        {
            step: "Sizing",

            title: "Precision Pipe Sizing",

            description:
                "Vacuum sizing technology maintains accurate pipe diameter and shape consistency.",

            features: [
                "Accurate sizing calibration",
                "Roundness consistency"
            ],

            image: "./assets/images/Frame-1.jpg"
        },

        {
            step: "Quality Control",

            title: "Strict Quality Inspection",

            description:
                "Each pipe undergoes rigorous quality checks to ensure industry-standard compliance.",

            features: [
                "Pressure testing",
                "Dimension verification"
            ],

            image: "./assets/images/Frame-2.jpg"
        },

        {
            step: "Marking",

            title: "Automated Product Marking",

            description:
                "Automated marking systems ensure clear branding and specification visibility.",

            features: [
                "Batch tracking",
                "Permanent printing quality"
            ],

            image: "./assets/images/Frame-3.jpg"
        },

        {
            step: "Cutting",

            title: "Accurate Pipe Cutting",

            description:
                "Precision cutting systems provide smooth and exact pipe lengths.",

            features: [
                "Clean edge cutting",
                "Length accuracy"
            ],

            image: "./assets/images/Frame-1.jpg"
        },

        {
            step: "Packaging",

            title: "Secure Packaging & Dispatch",

            description:
                "Pipes are safely packaged to prevent damage during transportation.",

            features: [
                "Protective wrapping",
                "Safe logistics handling"
            ],

            image: "./assets/images/Frame-2.jpg"
        }

    ];


    // =======================================================
    //      ELEMENTS
    // =======================================================

    const processTabs =
        document.querySelectorAll(".process-tab");

    const processTitle =
        document.getElementById("processTitle");

    const processDescription =
        document.getElementById("processDescription");

    const processFeatures =
        document.getElementById("processFeatures");

    const processImage =
        document.getElementById("processImage");

    const mobileStepText =
        document.getElementById("mobileStepText");

    const prevButtons =
        document.querySelectorAll(".prev-step");

    const nextButtons =
        document.querySelectorAll(".next-step");


    let currentStep = 0;


    // =======================================================
    //      UPDATE CONTENT
    // =======================================================

    function updateProcess(index) {

        currentStep = index;

        const data = processData[index];


        // TITLE
        processTitle.textContent =
            data.title;


        // DESCRIPTION
        processDescription.textContent =
            data.description;


        // IMAGE
        processImage.src =
            data.image;


        // FEATURES
        processFeatures.innerHTML = "";

        data.features.forEach(feature => {

            const li =
                document.createElement("li");

            li.textContent =
                feature;

            processFeatures.appendChild(li);

        });


        // ACTIVE TAB
        processTabs.forEach(tab => {

            tab.classList.remove("active");

        });

        if (processTabs[index]) {

            processTabs[index].classList.add("active");

        }


        // MOBILE STEP TEXT
        if (mobileStepText) {

            mobileStepText.textContent =
                `Step ${index + 1} / ${processData.length} : ${data.step}`;

        }

    }


    // =======================================================
    //      TAB CLICK
    // =======================================================

    processTabs.forEach((tab, index) => {

        tab.addEventListener("click", () => {

            updateProcess(index);

        });

    });


    // =======================================================
    //      NEXT BUTTON
    // =======================================================

    nextButtons.forEach(button => {

        button.addEventListener("click", () => {

            currentStep++;

            if (currentStep >= processData.length) {

                currentStep = 0;

            }

            updateProcess(currentStep);

        });

    });


    // =======================================================
    //      PREV BUTTON
    // =======================================================

    prevButtons.forEach(button => {

        button.addEventListener("click", () => {

            currentStep--;

            if (currentStep < 0) {

                currentStep = processData.length - 1;

            }

            updateProcess(currentStep);

        });

    });


    // =======================================================
    //      DEFAULT LOAD
    // =======================================================

    updateProcess(0);

});


/* =================================================================================
                        BROCHURE POPUP
================================================================================= */

const brochurePopup =
    document.getElementById("brochurePopup");

const openBrochurePopup =
    document.getElementById("openBrochurePopup");

const closeBrochurePopup =
    document.getElementById("closeBrochurePopup");

const brochureEmail =
    document.getElementById("brochureEmail");

const downloadBrochureBtn =
    document.getElementById("downloadBrochureBtn");



/* =========================================
            OPEN POPUP
========================================= */

openBrochurePopup.addEventListener("click", () => {

    brochurePopup.classList.add("active");

});



/* =========================================
            CLOSE POPUP
========================================= */

closeBrochurePopup.addEventListener("click", () => {

    brochurePopup.classList.remove("active");

});


/* CLOSE WHEN CLICK OUTSIDE */

brochurePopup.addEventListener("click", (e) => {

    if (e.target === brochurePopup) {

        brochurePopup.classList.remove("active");
    }

});



/* =========================================
        ENABLE BUTTON WHEN EMAIL FILLED
========================================= */

brochureEmail.addEventListener("input", () => {

    if (brochureEmail.value.trim() !== "") {

        downloadBrochureBtn.disabled = false;

    } else {

        downloadBrochureBtn.disabled = true;
    }

});


/* =================================================================================
                        CALLBACK POPUP
================================================================================= */

const callbackPopup =
    document.getElementById("callbackPopup");

const openCallbackButtons =
    document.querySelectorAll(".open-callback-popup");

const closeCallbackPopup =
    document.getElementById("closeCallbackPopup");


// =========================================================
//      OPEN POPUP
// =========================================================

openCallbackButtons.forEach(button => {

    button.addEventListener("click", () => {

        callbackPopup.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// =========================================================
//      CLOSE BUTTON
// =========================================================

closeCallbackPopup.addEventListener("click", () => {

    callbackPopup.classList.remove("active");

    document.body.style.overflow = "auto";

});


// =========================================================
//      OUTSIDE CLICK
// =========================================================

callbackPopup.addEventListener("click", (e) => {

    if (e.target === callbackPopup) {

        callbackPopup.classList.remove("active");

        document.body.style.overflow = "auto";

    }

});
