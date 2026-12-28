/* ---- Toggle menu ---- */
const toggleButton = document.querySelector("#menu-toggle");
const nav = document.querySelector("#main-nav");

toggleButton.addEventListener("click", function() {
    nav.classList.toggle("open");
    if(nav.classList.contains("open")) {
        toggleButton.textContent = "Close";
        toggleButton.setAttribute("aria-expanded", "true");
    } else {
        toggleButton.textContent = "Menu";
        toggleButton.setAttribute("aria-expanded", "false");
    }
});