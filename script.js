// ====================================
// DOM ELEMENTS
// ====================================

const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const themeToggle = document.getElementById("themeToggle");

// ====================================
// GALLERY DATA
// ====================================

let currentImages = [...galleryItems];
let currentIndex = 0;

// ====================================
// FILTERING
// ====================================

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.filter;

        galleryItems.forEach(item => {

            const itemCategory =
                item.dataset.category;

            if (
                category === "all" ||
                itemCategory === category
            ) {
                item.style.display = "block";

                setTimeout(() => {
                    item.classList.remove("hide");
                    item.classList.add("show");
                }, 50);

            } else {
                item.classList.add("hide");

                setTimeout(() => {
                    item.style.display = "none";
                }, 300);
            }
        });

        updateVisibleImages();
    });
});

// ====================================
// UPDATE VISIBLE IMAGES
// ====================================

function updateVisibleImages() {

    currentImages = [...galleryItems].filter(item =>
        window.getComputedStyle(item).display !== "none"
    );
}

// ====================================
// OPEN LIGHTBOX
// ====================================

galleryItems.forEach(item => {

    item.setAttribute("tabindex", "0");

    item.addEventListener("click", () => {
        updateVisibleImages();

        currentIndex =
            currentImages.indexOf(item);

        openLightbox();
    });

    item.addEventListener("keypress", e => {
        if (e.key === "Enter") {
            item.click();
        }
    });
});

// ====================================
// LIGHTBOX FUNCTIONS
// ====================================

function openLightbox() {

    const img =
        currentImages[currentIndex]
        .querySelector("img");

    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;

    lightbox.classList.add("active");
    lightbox.setAttribute(
        "aria-hidden",
        "false"
    );
}

function closeLightbox() {
    lightbox.classList.remove("active");
    lightbox.setAttribute(
        "aria-hidden",
        "true"
    );
}

function nextImage() {

    currentIndex =
        (currentIndex + 1)
        % currentImages.length;

    openLightbox();
}

function prevImage() {

    currentIndex =
        (currentIndex - 1 + currentImages.length)
        % currentImages.length;

    openLightbox();
}

// ====================================
// BUTTON EVENTS
// ====================================

nextBtn.addEventListener("click", nextImage);
prevBtn.addEventListener("click", prevImage);
closeBtn.addEventListener("click", closeLightbox);

// ====================================
// KEYBOARD NAVIGATION
// ====================================

document.addEventListener("keydown", e => {

    if (!lightbox.classList.contains("active"))
        return;

    switch (e.key) {

        case "ArrowRight":
            nextImage();
            break;

        case "ArrowLeft":
            prevImage();
            break;

        case "Escape":
            closeLightbox();
            break;
    }
});

// ====================================
// CLOSE ON BACKDROP CLICK
// ====================================

lightbox.addEventListener("click", e => {

    if (e.target === lightbox) {
        closeLightbox();
    }
});

// ====================================
// THEME TOGGLE
// ====================================

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    themeToggle.textContent =
        document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";
});

// ====================================
// IMAGE LOAD ANIMATION
// ====================================

document.querySelectorAll("img").forEach(img => {

    img.addEventListener("load", () => {
        img.style.opacity = "1";
    });

    img.style.opacity = "0";
    img.style.transition = "opacity .6s ease";
});