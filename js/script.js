// Mobile Navigation Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.textContent = isOpen ? "X" : "Menu";
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.textContent = "Menu";
            menuToggle.setAttribute("aria-label", "Open menu");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}

// Automatically update footer year
const footer = document.querySelector(".footer p");

if (footer) {
    footer.textContent =
        "Copyright " +
        new Date().getFullYear() +
        " Husniya Mohammed. All Rights Reserved.";
}