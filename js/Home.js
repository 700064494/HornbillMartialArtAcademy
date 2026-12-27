/* ---- Image slider ---- */
const images = [
    "images/judo.jpeg", "images/karate.jpeg", "images/muaythai.jpeg"
];
const captions = [
    "Judo", "Karate", "Muay Thai"
];
let current = 0;

const slideImg = document.querySelector("#slide-img");
const slideCaption = document.querySelector("#slide-caption");
const nextBtn = document.querySelector("#next");
const prevBtn = document.querySelector("#prev");

function showSlide() {
    slideImg.src = images[current];
    slideImg.alt = captions[current];
    slideCaption.textContent = captions[current];
}

nextBtn.addEventListener("click", function () {
    current = current + 1;
    if (current === images.length) {
        current = 0;
    }
    showSlide();
});

prevBtn.addEventListener("click", function () {
    current = current - 1;
    if (current < 0) {
        current = images.length - 1;
    }
    showSlide();
});