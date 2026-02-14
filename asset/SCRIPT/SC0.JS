function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

/* ===== CAROUSEL ===== */
const slides = document.getElementById("slides");
const totalSlides = slides.children.length;
let index = 0;

function updateCarousel() {
    slides.style.transform = "translateX(-" + index * 100 + "%)";
}

function nextSlide() {
    index = (index + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    index = (index - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

/* Défilement automatique */
setInterval(nextSlide, 4000);
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

